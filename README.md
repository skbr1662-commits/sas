# Sınırları Olmayan Yapay Zeka

Modern bir yapay zeka sohbet uygulaması. Next.js 16, React 19 ve TypeScript ile geliştirilmiştir.

## Özellikler

- 🤖 **Akıllı Sohbet**: Yapay zeka destekli interaktif sohbet deneyimi
- 💻 **Kod Desteği**: Kod blokları için özel formatlama ve görüntüleme
- 🎨 **Modern Tasarım**: Tailwind CSS ile responsive ve modern arayüz
- 🌓 **Karanlık Mod**: Otomatik dark mode desteği
- ⚡ **Hızlı**: Next.js 16'nın app router özelliği ile optimize edilmiş performans
- 📱 **Responsive**: Tüm cihazlarda mükemmel görünüm

## Başlangıç

### Gereksinimler

- Node.js 18 veya üzeri
- npm, yarn, pnpm veya bun

### Kurulum

Bağımlılıkları yükleyin:

```bash
npm install
# veya
yarn install
# veya
pnpm install
```

### Geliştirme

Geliştirme sunucusunu başlatın:

```bash
npm run dev
# veya
yarn dev
# veya
pnpm dev
```

Tarayıcınızda [http://localhost:3000](http://localhost:3000) adresini açın.

### Build

Üretim için build almak:

```bash
npm run build
npm start
```

## Kullanılan Teknolojiler

- **Next.js 16**: React framework
- **React 19**: UI kütüphanesi
- **TypeScript**: Tip güvenliği
- **Tailwind CSS 4**: Utility-first CSS framework
- **ESLint**: Kod kalitesi

## Proje Yapısı

```
.
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts          # API endpoint
│   ├── components/
│   │   ├── CodeBlock.tsx         # Kod bloğu komponenti
│   │   └── SamplePrompts.tsx     # Örnek sorular komponenti
│   ├── globals.css               # Global stiller
│   ├── layout.tsx                # Ana layout
│   └── page.tsx                  # Ana sayfa
├── public/                       # Statik dosyalar
├── next.config.ts                # Next.js konfigürasyonu
├── tailwind.config.ts            # Tailwind konfigürasyonu
└── tsconfig.json                 # TypeScript konfigürasyonu
```

## Özellik Detayları

### Sohbet Sistemi

- Mesaj geçmişi saklama
- Otomatik scroll
- Yükleme göstergeleri
- Hata yönetimi
- Zaman damgaları

### UI Bileşenleri

- **SamplePrompts**: Kullanıcıların hızlıca başlaması için örnek sorular
- **CodeBlock**: Kod bloklarını formatlama ve kopyalama
- **Message Formatting**: Markdown benzeri mesaj formatlama

### API

API endpoint: `/api/chat`

Request:
```json
{
  "messages": [
    {
      "role": "user",
      "content": "Merhaba"
    }
  ]
}
```

Response:
```json
{
  "message": "Yapay zeka yanıtı"
}
```

## Katkıda Bulunma

1. Fork edin
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Değişikliklerinizi commit edin (`git commit -m 'feat: Add amazing feature'`)
4. Branch'inizi push edin (`git push origin feature/amazing-feature`)
5. Pull Request açın

## Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

## İletişim

Sorularınız veya önerileriniz için issue açabilirsiniz.
