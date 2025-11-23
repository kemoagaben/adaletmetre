# Adaletmetre - Evrensel Adalet Ölçüm Platformu

**Adaletmetre**, insanlık, canlılar, doğa ve tüm varlıkların haklarını evrensel ahlaki değerlerle değerlendiren, açık kaynaklı bir adalet ölçüm platformudur. Hiçbir kişi, tür, sınıf, sosyoekonomik durum veya inanç ayrımı gözetmeksizin, mutlak adalet anlayışıyla durumları analiz eder.

## 🎯 Özellikler

- **Evrensel Adalet Kriterleri**: Beş temel kriter üzerinden objektif değerlendirme
  - İnsan Hakları & Onuru (0-20 puan)
  - Hayvan Hakları & Refahı (0-20 puan)
  - Çevre Adaleti (0-20 puan)
  - Ekonomik Adalet (0-20 puan)
  - Sosyal Eşitlik (0-20 puan)

- **AI Destekli Analiz**: Yapay zeka tabanlı objektif değerlendirme sistemi
- **Çoklu Dosya Desteği**: Metin, belge, görsel, video ve ses dosyaları yükleyebilme
- **Detaylı Raporlama**: 0-100 arası adalet skoru ve kapsamlı analiz
- **Açık Kaynak**: Şeffaf, topluluk odaklı geliştirme
- **Ücretsiz Erişim**: Herkes için erişilebilir adalet değerlendirmesi

## 🚀 Teknolojiler

### Frontend
- **React 19** - Modern UI framework
- **Tailwind CSS 4** - Utility-first CSS framework
- **shadcn/ui** - Yüksek kaliteli UI bileşenleri
- **Wouter** - Hafif routing çözümü
- **tRPC** - Type-safe API client

### Backend
- **Express 4** - Web server framework
- **tRPC 11** - End-to-end type-safe API
- **Drizzle ORM** - Type-safe database toolkit
- **MySQL/TiDB** - İlişkisel veritabanı
- **Manus LLM API** - AI değerlendirme motoru
- **S3** - Dosya depolama

### Kimlik Doğrulama
- **Manus OAuth** - Güvenli kullanıcı kimlik doğrulama

## 📦 Kurulum

### Gereksinimler
- Node.js 22.x veya üzeri
- pnpm paket yöneticisi
- MySQL veya TiDB veritabanı

### Adımlar

1. **Depoyu klonlayın**
   ```bash
   git clone https://github.com/[kullanici-adi]/adaletmetre.git
   cd adaletmetre
   ```

2. **Bağımlılıkları yükleyin**
   ```bash
   pnpm install
   ```

3. **Veritabanını yapılandırın**
   ```bash
   pnpm db:push
   ```

4. **Geliştirme sunucusunu başlatın**
   ```bash
   pnpm dev
   ```

5. **Tarayıcıda açın**
   ```
   http://localhost:3000
   ```

## 🏗️ Proje Yapısı

```
adaletmetre/
├── client/                 # Frontend uygulaması
│   ├── src/
│   │   ├── pages/         # Sayfa bileşenleri
│   │   ├── components/    # Yeniden kullanılabilir bileşenler
│   │   ├── lib/           # tRPC client
│   │   └── App.tsx        # Ana uygulama
├── server/                # Backend uygulaması
│   ├── routers.ts         # tRPC API routes
│   ├── db.ts              # Veritabanı helper fonksiyonları
│   └── _core/             # Framework altyapısı
├── drizzle/               # Veritabanı şemaları
│   └── schema.ts          # Tablo tanımları
└── shared/                # Paylaşılan tipler ve sabitler
```

## 🔧 Kullanım

### Değerlendirme Oluşturma

1. **Giriş Yapın**: Manus OAuth ile giriş yapın
2. **Yeni Değerlendirme**: "Yeni Değerlendirme" butonuna tıklayın
3. **Bilgileri Girin**:
   - Başlık: Duruma kısa bir başlık verin
   - Kategori: İlgili kategoriyi seçin
   - Açıklama: Durumu detaylı açıklayın
   - Dosyalar: İsteğe bağlı destekleyici belgeler ekleyin
4. **Gönder**: Değerlendirme otomatik olarak AI tarafından analiz edilir
5. **Sonuçları İnceleyin**: Adalet skoru ve detaylı analizi görüntüleyin

### API Kullanımı

```typescript
// Değerlendirme oluşturma
const result = await trpc.submissions.create.mutate({
  title: "Değerlendirme Başlığı",
  description: "Detaylı açıklama",
  category: "human_rights",
  files: [/* dosya listesi */]
});

// Değerlendirmeleri listeleme
const submissions = await trpc.submissions.getMySubmissions.useQuery();

// Değerlendirme detayı
const data = await trpc.submissions.getById.useQuery({ id: 1 });
```

## 🧪 Test

```bash
# Tüm testleri çalıştır
pnpm test

# Veritabanı şemasını güncelle
pnpm db:push
```

## 📝 Lisans

Bu proje **MIT Lisansı** altında açık kaynak olarak sunulmaktadır.

## 🤝 Katkıda Bulunma

Katkılarınızı bekliyoruz! Lütfen şu adımları izleyin:

1. Bu depoyu fork edin
2. Yeni bir branch oluşturun (`git checkout -b feature/yeni-ozellik`)
3. Değişikliklerinizi commit edin (`git commit -am 'Yeni özellik eklendi'`)
4. Branch'inizi push edin (`git push origin feature/yeni-ozellik`)
5. Pull Request oluşturun

## 🌟 Değerlendirme Kriterleri

### İnsan Hakları (0-20 puan)
İnsan onuru, yaşam hakkı, özgürlük, eşitlik ve temel hakların korunması

### Hayvan Hakları (0-20 puan)
Tüm canlıların acı çekmeme hakkı, yaşam alanlarının korunması ve refah standartları

### Çevre Adaleti (0-20 puan)
Doğanın korunması, ekosistemlerin sürdürülebilirliği ve gelecek nesillerin hakları

### Ekonomik Adalet (0-20 puan)
Kaynakların adil dağılımı, fırsat eşitliği ve ekonomik hakların korunması

### Sosyal Eşitlik (0-20 puan)
Toplumsal fırsat eşitliği, ayrımcılığın önlenmesi ve kapsayıcılık

## 📧 İletişim

Sorularınız veya önerileriniz için:
- GitHub Issues: [Sorun bildirin](https://github.com/[kullanici-adi]/adaletmetre/issues)
- Tartışmalar: [GitHub Discussions](https://github.com/[kullanici-adi]/adaletmetre/discussions)

## 🙏 Teşekkürler

Bu proje, adaletin herkes için erişilebilir olması gerektiği inancıyla geliştirilmiştir. Katkıda bulunan herkese teşekkür ederiz.

---

**Adaletmetre** - Vicdanınıza danışın, adaleti ölçün.
