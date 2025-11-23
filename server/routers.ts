import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import { 
  createSubmission, 
  getSubmissionById, 
  getSubmissionsByUserId,
  getAllSubmissions,
  updateSubmissionStatus,
  createEvaluation,
  getEvaluationBySubmissionId
} from "./db";
import { invokeLLM } from "./_core/llm";
import { storagePut } from "./storage";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  submissions: router({
    create: protectedProcedure
      .input(z.object({
        title: z.string().min(1),
        description: z.string().min(1),
        category: z.enum(["human_rights", "animal_rights", "environmental", "economic", "social", "other"]),
        files: z.array(z.object({
          data: z.string(), // base64
          filename: z.string(),
          mimeType: z.string(),
        })).optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        const fileUrls: string[] = [];
        const fileKeys: string[] = [];

        // Upload files to S3
        if (input.files && input.files.length > 0) {
          for (const file of input.files) {
            const buffer = Buffer.from(file.data, 'base64');
            const randomSuffix = Math.random().toString(36).substring(7);
            const fileKey = `submissions/${ctx.user.id}/${Date.now()}-${randomSuffix}-${file.filename}`;
            
            const { url } = await storagePut(fileKey, buffer, file.mimeType);
            fileUrls.push(url);
            fileKeys.push(fileKey);
          }
        }

        const result = await createSubmission({
          userId: ctx.user.id,
          title: input.title,
          description: input.description,
          category: input.category,
          fileUrls: JSON.stringify(fileUrls),
          fileKeys: JSON.stringify(fileKeys),
          status: "pending",
        });

        return { 
          success: true, 
          submissionId: result[0]?.insertId ? Number(result[0].insertId) : 0
        };
      }),

    evaluate: protectedProcedure
      .input(z.object({
        submissionId: z.number(),
      }))
      .mutation(async ({ input }) => {
        const submission = await getSubmissionById(input.submissionId);
        if (!submission) {
          throw new Error("Submission not found");
        }

        // Update status to processing
        await updateSubmissionStatus(input.submissionId, "processing");

        try {
          // Prepare AI prompt for justice evaluation
          const systemPrompt = `You are an impartial justice evaluator based on universal ethical and moral principles. Your role is to assess situations objectively without bias toward any person, species, class, socioeconomic status, or belief system.

Evaluate the following case based on these universal justice criteria:
1. Human Rights & Dignity (0-20 points)
2. Animal Rights & Welfare (0-20 points)
3. Environmental Justice (0-20 points)
4. Economic Fairness (0-20 points)
5. Social Equity (0-20 points)

Provide a comprehensive analysis and calculate a total justice score (0-100).`;

          const userPrompt = `Title: ${submission.title}
Category: ${submission.category}
Description: ${submission.description}

Please evaluate this case and provide:
1. Individual scores for each criterion
2. Total justice score (0-100)
3. Detailed analysis in Turkish
4. Recommendations for improvement`;

          const response = await invokeLLM({
            messages: [
              { role: "system", content: systemPrompt },
              { role: "user", content: userPrompt }
            ],
            response_format: {
              type: "json_schema",
              json_schema: {
                name: "justice_evaluation",
                strict: true,
                schema: {
                  type: "object",
                  properties: {
                    criteria: {
                      type: "object",
                      properties: {
                        humanRights: { type: "integer", description: "Score for human rights (0-20)" },
                        animalRights: { type: "integer", description: "Score for animal rights (0-20)" },
                        environmental: { type: "integer", description: "Score for environmental justice (0-20)" },
                        economicFairness: { type: "integer", description: "Score for economic fairness (0-20)" },
                        socialEquity: { type: "integer", description: "Score for social equity (0-20)" }
                      },
                      required: ["humanRights", "animalRights", "environmental", "economicFairness", "socialEquity"],
                      additionalProperties: false
                    },
                    totalScore: { type: "integer", description: "Total justice score (0-100)" },
                    analysis: { type: "string", description: "Detailed analysis in Turkish" },
                    recommendation: { type: "string", description: "Recommendations in Turkish" }
                  },
                  required: ["criteria", "totalScore", "analysis", "recommendation"],
                  additionalProperties: false
                }
              }
            }
          });

          const content = response.choices[0].message.content;
          const evaluationData = JSON.parse(typeof content === 'string' ? content : '');

          // Save evaluation to database
          await createEvaluation({
            submissionId: input.submissionId,
            justiceScore: evaluationData.totalScore,
            analysis: evaluationData.analysis,
            criteria: JSON.stringify(evaluationData.criteria),
            recommendation: evaluationData.recommendation,
          });

          // Update submission status to completed
          await updateSubmissionStatus(input.submissionId, "completed");

          return {
            success: true,
            evaluation: evaluationData,
          };
        } catch (error) {
          await updateSubmissionStatus(input.submissionId, "failed");
          throw error;
        }
      }),

    getById: protectedProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ input }) => {
        const submission = await getSubmissionById(input.id);
        if (!submission) return null;

        const evaluation = await getEvaluationBySubmissionId(input.id);

        return {
          submission,
          evaluation: evaluation ? {
            ...evaluation,
            criteria: JSON.parse(evaluation.criteria),
          } : null,
        };
      }),

    getMySubmissions: protectedProcedure
      .query(async ({ ctx }) => {
        return getSubmissionsByUserId(ctx.user.id);
      }),

    getAll: publicProcedure
      .query(async () => {
        return getAllSubmissions();
      }),
  }),
});

export type AppRouter = typeof appRouter;
