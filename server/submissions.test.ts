import { describe, expect, it, beforeAll } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";
import { upsertUser } from "./db";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createAuthContext(): { ctx: TrpcContext } {
  const user: AuthenticatedUser = {
    id: 1,
    openId: "test-user",
    email: "test@example.com",
    name: "Test User",
    loginMethod: "manus",
    role: "user",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  const ctx: TrpcContext = {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: () => {},
    } as TrpcContext["res"],
  };

  return { ctx };
}

describe("submissions router", () => {
  beforeAll(async () => {
    // Ensure test user exists in database
    await upsertUser({
      openId: "test-user",
      email: "test@example.com",
      name: "Test User",
      loginMethod: "manus",
      role: "user",
    });
  });

  it("should allow authenticated users to create submissions", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.submissions.create({
      title: "Test Submission",
      description: "This is a test submission for justice evaluation",
      category: "human_rights",
    });

    expect(result).toHaveProperty("success", true);
    expect(result).toHaveProperty("submissionId");
    expect(typeof result.submissionId).toBe("number");
  });

  it("should retrieve user submissions", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const submissions = await caller.submissions.getMySubmissions();
    
    expect(Array.isArray(submissions)).toBe(true);
  });

  it("should retrieve all submissions publicly", async () => {
    const publicCtx: TrpcContext = {
      user: null,
      req: {
        protocol: "https",
        headers: {},
      } as TrpcContext["req"],
      res: {
        clearCookie: () => {},
      } as TrpcContext["res"],
    };

    const caller = appRouter.createCaller(publicCtx);
    const submissions = await caller.submissions.getAll();
    
    expect(Array.isArray(submissions)).toBe(true);
  });
});
