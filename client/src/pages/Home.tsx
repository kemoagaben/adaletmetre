import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Scale, Users, Leaf, DollarSign, Heart, FileText } from "lucide-react";
import { APP_LOGO, APP_TITLE, getLoginUrl } from "@/const";
import { Link } from "wouter";

export default function Home() {
  const { isAuthenticated } = useAuth();

  const features = [
    {
      icon: Users,
      title: "İnsan Hakları",
      description: "İnsan onuru ve temel hakların korunması",
      color: "text-blue-600"
    },
    {
      icon: Heart,
      title: "Hayvan Hakları",
      description: "Tüm canlıların refahı ve korunması",
      color: "text-pink-600"
    },
    {
      icon: Leaf,
      title: "Çevre Adaleti",
      description: "Doğanın ve ekosistemlerin korunması",
      color: "text-green-600"
    },
    {
      icon: DollarSign,
      title: "Ekonomik Adalet",
      description: "Kaynakların adil dağılımı",
      color: "text-yellow-600"
    },
    {
      icon: Scale,
      title: "Sosyal Eşitlik",
      description: "Toplumsal fırsat eşitliği",
      color: "text-purple-600"
    },
    {
      icon: FileText,
      title: "Şeffaf Değerlendirme",
      description: "AI destekli objektif analiz",
      color: "text-indigo-600"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Scale className="w-8 h-8 text-indigo-600" />
            <h1 className="text-2xl font-bold text-gray-900">{APP_TITLE}</h1>
          </div>
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <Link href="/submissions">
                  <Button variant="ghost">Değerlendirmelerim</Button>
                </Link>
                <Link href="/submit">
                  <Button>Yeni Değerlendirme</Button>
                </Link>
              </>
            ) : (
              <Button asChild>
                <a href={getLoginUrl()}>Giriş Yap</a>
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Scale className="w-4 h-4" />
            Evrensel Adalet Platformu
          </div>
          
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Adaleti Ölçün,
            <br />
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Vicdanınıza Danışın
            </span>
          </h2>
          
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            İnsanlık, canlılar, doğa ve tüm varlıkların haklarını evrensel ahlaki değerlerle değerlendiren, 
            yapay zeka destekli açık kaynak platformu. Hiçbir ayrım gözetmeksizin mutlak adalet anlayışıyla 
            durumları analiz edin.
          </p>

          <div className="flex gap-4 justify-center flex-wrap">
            {isAuthenticated ? (
              <Link href="/submit">
                <Button size="lg" className="text-lg px-8 py-6">
                  Değerlendirme Başlat
                </Button>
              </Link>
            ) : (
              <Button size="lg" className="text-lg px-8 py-6" asChild>
                <a href={getLoginUrl()}>Hemen Başlayın</a>
              </Button>
            )}
            <Link href="/about">
              <Button size="lg" variant="outline" className="text-lg px-8 py-6">
                Nasıl Çalışır?
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-gray-900 mb-4">Değerlendirme Kriterleri</h3>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Her değerlendirme, evrensel adalet ilkelerine dayanan beş temel kriter üzerinden yapılır
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <Card key={index} className="border-2 hover:shadow-lg transition-shadow bg-white">
              <CardHeader>
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br from-white to-gray-50 flex items-center justify-center mb-4 border-2 ${feature.color}`}>
                  <feature.icon className={`w-6 h-6 ${feature.color}`} />
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
                <CardDescription className="text-base">{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">Nasıl Çalışır?</h3>
          
          <div className="space-y-8">
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-lg">
                1
              </div>
              <div>
                <h4 className="text-xl font-semibold mb-2">Durumunuzu Paylaşın</h4>
                <p className="text-gray-600">
                  Değerlendirmek istediğiniz durumu açıklayın. Metin, belge, görsel, video veya ses kaydı ekleyebilirsiniz.
                </p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-lg">
                2
              </div>
              <div>
                <h4 className="text-xl font-semibold mb-2">AI Analizi</h4>
                <p className="text-gray-600">
                  Yapay zeka sistemi, durumunuzu evrensel adalet kriterleri çerçevesinde objektif olarak değerlendirir.
                </p>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-lg">
                3
              </div>
              <div>
                <h4 className="text-xl font-semibold mb-2">Sonuçları İnceleyin</h4>
                <p className="text-gray-600">
                  0-100 arası adalet skoru, detaylı analiz ve iyileştirme önerileri alın. Sonuçları paylaşın veya kaydedin.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <Card className="max-w-4xl mx-auto bg-gradient-to-r from-indigo-600 to-purple-600 border-0 text-white">
          <CardContent className="p-12 text-center">
            <h3 className="text-3xl font-bold mb-4">Adaleti Herkes İçin Erişilebilir Kılın</h3>
            <p className="text-lg mb-8 text-indigo-100">
              Açık kaynak, şeffaf ve herkes için ücretsiz. Adalet değerlendirmesi artık herkesin hakkı.
            </p>
            {!isAuthenticated && (
              <Button size="lg" variant="secondary" className="text-lg px-8 py-6" asChild>
                <a href={getLoginUrl()}>Ücretsiz Başlayın</a>
              </Button>
            )}
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white py-8">
        <div className="container mx-auto px-4 text-center text-gray-600">
          <p className="mb-2">
            <strong className="text-gray-900">Adaletmetre</strong> - Evrensel Adalet Ölçüm Platformu
          </p>
          <p className="text-sm">
            Açık kaynak • Tarafsız • Herkes için erişilebilir
          </p>
        </div>
      </footer>
    </div>
  );
}
