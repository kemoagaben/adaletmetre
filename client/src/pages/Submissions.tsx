import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { trpc } from "@/lib/trpc";
import { Link } from "wouter";
import { Scale, Loader2, FileText, Clock, CheckCircle, XCircle } from "lucide-react";
import { getLoginUrl } from "@/const";

export default function Submissions() {
  const { isAuthenticated, loading: authLoading } = useAuth();
  const { data: submissions, isLoading } = trpc.submissions.getMySubmissions.useQuery(
    undefined,
    { enabled: isAuthenticated }
  );

  if (authLoading || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>Giriş Gerekli</CardTitle>
            <CardDescription>
              Değerlendirmelerinizi görüntülemek için giriş yapmanız gerekmektedir.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild className="w-full">
              <a href={getLoginUrl()}>Giriş Yap</a>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-500"><CheckCircle className="w-3 h-3 mr-1" />Tamamlandı</Badge>;
      case "processing":
        return <Badge className="bg-blue-500"><Loader2 className="w-3 h-3 mr-1 animate-spin" />İşleniyor</Badge>;
      case "pending":
        return <Badge className="bg-yellow-500"><Clock className="w-3 h-3 mr-1" />Bekliyor</Badge>;
      case "failed":
        return <Badge className="bg-red-500"><XCircle className="w-3 h-3 mr-1" />Başarısız</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  const getCategoryLabel = (category: string) => {
    const labels: Record<string, string> = {
      human_rights: "İnsan Hakları",
      animal_rights: "Hayvan Hakları",
      environmental: "Çevre Adaleti",
      economic: "Ekonomik Adalet",
      social: "Sosyal Eşitlik",
      other: "Diğer",
    };
    return labels[category] || category;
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
          <Link href="/submit">
            <Button>Yeni Değerlendirme</Button>
          </Link>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Değerlendirmelerim</h2>
            <p className="text-gray-600">
              Oluşturduğunuz tüm adalet değerlendirmelerini buradan görüntüleyebilirsiniz.
            </p>
          </div>

          {!submissions || submissions.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  Henüz değerlendirme yok
                </h3>
                <p className="text-gray-600 mb-6">
                  İlk değerlendirmenizi oluşturarak başlayın.
                </p>
                <Link href="/submit">
                  <Button>Değerlendirme Oluştur</Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {submissions.map((submission) => (
                <Link key={submission.id} href={`/evaluation/${submission.id}`}>
                  <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                    <CardHeader>
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <CardTitle className="text-xl mb-2">{submission.title}</CardTitle>
                          <CardDescription className="text-base">
                            {getCategoryLabel(submission.category)}
                          </CardDescription>
                        </div>
                        {getStatusBadge(submission.status)}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-700 line-clamp-2 mb-4">
                        {submission.description}
                      </p>
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <span>
                          {new Date(submission.createdAt).toLocaleDateString('tr-TR', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                        <Button variant="ghost" size="sm">
                          Detayları Gör →
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
