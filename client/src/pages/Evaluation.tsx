import { useEffect, useState } from "react";
import { useRoute, Link } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Scale, Loader2, AlertCircle, Users, Heart, Leaf, DollarSign, CheckCircle } from "lucide-react";
import { toast } from "sonner";
import { Streamdown } from "streamdown";

export default function Evaluation() {
  const [, params] = useRoute("/evaluation/:id");
  const submissionId = params?.id ? parseInt(params.id) : 0;
  const [isEvaluating, setIsEvaluating] = useState(false);

  const { data, isLoading, refetch } = trpc.submissions.getById.useQuery(
    { id: submissionId },
    { enabled: submissionId > 0 }
  );

  const evaluateMutation = trpc.submissions.evaluate.useMutation({
    onSuccess: () => {
      toast.success("Değerlendirme tamamlandı!");
      setIsEvaluating(false);
      refetch();
    },
    onError: (error) => {
      toast.error("Değerlendirme hatası: " + error.message);
      setIsEvaluating(false);
    },
  });

  useEffect(() => {
    if (data?.submission && data.submission.status === "pending" && !isEvaluating) {
      setIsEvaluating(true);
      evaluateMutation.mutate({ submissionId });
    }
  }, [data?.submission?.status]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
      </div>
    );
  }

  if (!data?.submission) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-red-500" />
              Değerlendirme Bulunamadı
            </CardTitle>
            <CardDescription>
              Bu değerlendirme bulunamadı veya erişim yetkiniz yok.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/">
              <Button className="w-full">Ana Sayfaya Dön</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const { submission, evaluation } = data;
  const isProcessing = submission.status === "processing" || isEvaluating;
  const isCompleted = submission.status === "completed" && evaluation;

  const getCriteriaIcon = (key: string) => {
    switch (key) {
      case "humanRights": return Users;
      case "animalRights": return Heart;
      case "environmental": return Leaf;
      case "economicFairness": return DollarSign;
      case "socialEquity": return Scale;
      default: return CheckCircle;
    }
  };

  const getCriteriaLabel = (key: string) => {
    switch (key) {
      case "humanRights": return "İnsan Hakları";
      case "animalRights": return "Hayvan Hakları";
      case "environmental": return "Çevre Adaleti";
      case "economicFairness": return "Ekonomik Adalet";
      case "socialEquity": return "Sosyal Eşitlik";
      default: return key;
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-yellow-600";
    if (score >= 40) return "text-orange-600";
    return "text-red-600";
  };

  const getScoreGradient = (score: number) => {
    if (score >= 80) return "from-green-500 to-emerald-600";
    if (score >= 60) return "from-yellow-500 to-orange-500";
    if (score >= 40) return "from-orange-500 to-red-500";
    return "from-red-500 to-rose-600";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/">
            <div className="flex items-center gap-3 cursor-pointer">
              <Scale className="w-8 h-8 text-indigo-600" />
              <h1 className="text-2xl font-bold text-gray-900">Adaletmetre</h1>
            </div>
          </Link>
          <div className="flex gap-2">
            <Link href="/submissions">
              <Button variant="ghost">Değerlendirmelerim</Button>
            </Link>
            <Link href="/submit">
              <Button>Yeni Değerlendirme</Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Submission Info */}
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">{submission.title}</CardTitle>
              <CardDescription className="text-base">
                Kategori: <span className="font-medium">{submission.category}</span>
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 whitespace-pre-wrap">{submission.description}</p>
            </CardContent>
          </Card>

          {/* Processing State */}
          {isProcessing && (
            <Card className="border-indigo-200 bg-indigo-50">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
                  <div>
                    <h3 className="font-semibold text-lg text-indigo-900">Değerlendirme Yapılıyor</h3>
                    <p className="text-indigo-700">
                      AI sistemi durumunuzu evrensel adalet kriterleri çerçevesinde analiz ediyor...
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Evaluation Results */}
          {isCompleted && evaluation && (
            <>
              {/* Justice Score */}
              <Card className="border-2">
                <CardHeader className="text-center pb-4">
                  <CardTitle className="text-xl mb-2">Adalet Skoru</CardTitle>
                  <div className={`text-7xl font-bold bg-gradient-to-r ${getScoreGradient(evaluation.justiceScore)} bg-clip-text text-transparent`}>
                    {evaluation.justiceScore}
                  </div>
                  <p className="text-gray-600 mt-2">100 üzerinden</p>
                </CardHeader>
                <CardContent>
                  <Progress value={evaluation.justiceScore} className="h-3" />
                </CardContent>
              </Card>

              {/* Criteria Breakdown */}
              <Card>
                <CardHeader>
                  <CardTitle>Kriter Bazlı Değerlendirme</CardTitle>
                  <CardDescription>Her kriter 20 puan üzerinden değerlendirilmiştir</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {Object.entries(evaluation.criteria).map(([key, value]) => {
                    const Icon = getCriteriaIcon(key);
                    const score = value as number;
                    return (
                      <div key={key} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Icon className={`w-5 h-5 ${getScoreColor(score * 5)}`} />
                            <span className="font-medium">{getCriteriaLabel(key)}</span>
                          </div>
                          <span className={`font-bold ${getScoreColor(score * 5)}`}>
                            {score}/20
                          </span>
                        </div>
                        <Progress value={(score / 20) * 100} className="h-2" />
                      </div>
                    );
                  })}
                </CardContent>
              </Card>

              {/* Analysis */}
              <Card>
                <CardHeader>
                  <CardTitle>Detaylı Analiz</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="prose prose-sm max-w-none">
                    <Streamdown>{evaluation.analysis}</Streamdown>
                  </div>
                </CardContent>
              </Card>

              {/* Recommendations */}
              {evaluation.recommendation && (
                <Card className="border-green-200 bg-green-50">
                  <CardHeader>
                    <CardTitle className="text-green-900">Öneriler</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="prose prose-sm max-w-none text-green-900">
                      <Streamdown>{evaluation.recommendation}</Streamdown>
                    </div>
                  </CardContent>
                </Card>
              )}
            </>
          )}

          {/* Actions */}
          <div className="flex gap-4 justify-center pt-4">
            <Link href="/submit">
              <Button size="lg">Yeni Değerlendirme</Button>
            </Link>
            <Link href="/submissions">
              <Button size="lg" variant="outline">Tüm Değerlendirmeler</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
