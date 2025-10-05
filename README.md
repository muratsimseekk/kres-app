# 🎓 Kres App - Kreş Yönetim Sistemi

Modern, güvenli ve kullanıcı dostu bir kreş yönetim platformu. Eğitimciler, veliler ve öğrenciler için kapsamlı bir dijital çözüm.

## 📋 İçindekiler

- [Özellikler](#-özellikler)
- [Teknolojiler](#-teknolojiler)
- [Kurulum](#-kurulum)
- [Kullanım](#-kullanım)
- [API Dokümantasyonu](#-api-dokümantasyonu)
- [Veritabanı Şeması](#-veritabanı-şeması)
- [Ekran Görüntüleri](#-ekran-görüntüleri)
- [Katkıda Bulunma](#-katkıda-bulunma)
- [Lisans](#-lisans)

## ✨ Özellikler

### 👩‍🏫 Eğitimci Paneli

- **Sınıf Yönetimi**: Atanmış sınıfları görüntüleme ve yönetme
- **Öğrenci Takibi**: Öğrenci listesi ve detaylı bilgiler
- **Rapor Yazma**: Öğrenciler için gelişim raporları oluşturma
- **İstatistikler**: Sınıf ve öğrenci sayısı, son rapor bilgileri

### 👨‍👩‍👧 Veli Paneli

- **Çocuk Bilgileri**: Öğrenci bilgileri, sınıf ve yaş bilgisi
- **Raporları Görüntüleme**: Öğretmen raporlarını okuma ve detaylı inceleme
- **Öğretmen İletişimi**: Öğretmen listesi ve iletişim bilgileri
- **Gelişim Takibi**: Çocuğun akademik ve sosyal gelişimini izleme

### 🔐 Güvenlik

- **Rol Tabanlı Erişim**: Eğitimci ve Veli rolleri
- **Veri Gizliliği**: Her veli sadece kendi çocuğunu görebilir
- **TCKN Desteği**: Öğrenci ve veli kimlik doğrulama
- **Anne/Baba Rol Sistemi**: Her öğrenci için maksimum 2 veli (anne + baba)

### 📊 Veri Yönetimi

- **Sınıf Organizasyonu**: Şube, dönem ve seviye bazlı sınıf yönetimi
- **Öğrenci-Eğitimci İlişkileri**: Esnek atama sistemi
- **Rapor Sistemi**: Medya desteği ile zengin içerik
- **Seed Verisi**: Test için hazır 40 öğrenci, 80 veli, 6 eğitimci

## 🛠 Teknolojiler

### Backend

- **NestJS** - Node.js framework
- **PostgreSQL** - İlişkisel veritabanı
- **Prisma ORM** - Type-safe veritabanı client
- **TypeScript** - Tip güvenliği

### Frontend (Mobile)

- **React Native** - Cross-platform mobil uygulama
- **Expo** - React Native geliştirme platformu
- **TypeScript** - Tip güvenliği

### Altyapı

- **Monorepo** - Tek repo, çoklu paket yapısı
- **REST API** - RESTful API mimarisi
- **JWT** - Token tabanlı kimlik doğrulama (hazır)

## 📦 Kurulum

### Gereksinimler

- Node.js v18+
- PostgreSQL 14+
- iOS Simulator (macOS) veya Android Emulator
- Homebrew (macOS için)

### 1. Projeyi Klonlayın

```bash
git clone https://github.com/YOUR_USERNAME/kres-app.git
cd kres-app
```

### 2. Bağımlılıkları Yükleyin

```bash
# Root bağımlılıkları
npm install

# API bağımlılıkları
cd apps/api
npm install

# Mobile bağımlılıkları
cd ../mobile
npm install
```

### 3. Veritabanını Kurun

```bash
# PostgreSQL'i başlatın (macOS)
brew services start postgresql@14

# Veritabanını oluşturun
createdb kresdb

# .env dosyasını oluşturun
cd apps/api
cp .env.example .env

# .env içeriğini düzenleyin
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/kresdb"
JWT_SECRET="your-super-secret-jwt-key"
```

### 4. Veritabanı Migrasyonu ve Seed

```bash
cd apps/api

# Prisma schema'yı veritabanına uygula
npx prisma db push

# Seed verilerini yükle (40 öğrenci, 80 veli, 6 eğitimci)
npx ts-node prisma/seed.ts
```

### 5. Uygulamayı Başlatın

**Terminal 1 - Backend API:**

```bash
cd apps/api
npm run start:dev
# API çalışıyor: http://localhost:3000
```

**Terminal 2 - Mobile App:**

```bash
cd apps/mobile
npx expo start --ios
# veya Android için: npx expo start --android
```

## 🚀 Kullanım

### Test Hesapları

#### Eğitimci Hesapları

```
Email: ayse.yilmaz@kres.com (Sınıf Öğretmeni - Papatya-A)
Email: mehmet.demir@kres.com (Müzik - Papatya-A)
Email: zeynep.kaya@kres.com (Beden Eğitimi - Papatya-A)
Email: ali.ozturk@kres.com (İngilizce - Lale-B)
Email: fatma.sahin@kres.com (Resim - Lale-B)
Email: ahmet.aydin@kres.com (Drama - Lale-B)
Şifre: 123456 (tümü için)
```

#### Veli Hesapları

```
Email: anne1@email.com (Ali Yılmaz'ın annesi)
Email: anne2@email.com (Ayşe Yılmaz'ın annesi)
...
Email: anne40@email.com
Şifre: 123456 (tümü için)
```

### Veli Kaydı

1. Uygulamayı açın
2. Onboarding sayfalarını geçin
3. "Üye Ol" butonuna tıklayın
4. Veli bilgilerini doldurun:
   - Veli Adı ve Soyadı
   - Email
   - Öğrenci TC Kimlik No
   - Şifre
   - **Veli Rolü**: Anne veya Baba
5. "Üye Ol" butonuna tıklayın

**Not:** Her öğrenci için maksimum 2 veli (1 anne + 1 baba) kaydı yapılabilir.

## 📚 API Dokümantasyonu

### Eğitimci Dashboard API

```
GET  /egitimci/dashboard/summary/:egitimciId
GET  /egitimci/dashboard/classes/:egitimciId
GET  /egitimci/dashboard/students/:egitimciId
GET  /egitimci/dashboard/classes/:egitimciId/:sinifId/students
POST /egitimci/dashboard/report/:egitimciId
```

### Veli Dashboard API

```
GET /veli/dashboard/summary/:veliId
GET /veli/dashboard/student/:veliId
GET /veli/dashboard/reports/:veliId
GET /veli/dashboard/teachers/:veliId
GET /veli/dashboard/report/:veliId/:raporId
```

### Veli İşlemleri

```
POST /veli                           # Yeni veli kaydı
GET  /veli                           # Tüm veliler
GET  /veli/:id                       # Veli detayı
GET  /veli/tc/:tckn                  # TC ile veli arama
```

### Öğrenci İşlemleri

```
POST /ogrenci                        # Yeni öğrenci kaydı
GET  /ogrenci                        # Tüm öğrenciler
GET  /ogrenci/:id                    # Öğrenci detayı
GET  /ogrenci/tc/:tckn              # TC ile öğrenci arama
```

### Veli-Öğrenci Bağlantısı

```
POST /veli-ogrenci/bagla            # Veli-öğrenci bağlantısı oluştur
GET  /veli-ogrenci/ogrenci/:ogrenciTc  # Öğrencinin velileri
```

## 🗄️ Veritabanı Şeması

### Ana Tablolar

- **Sinif**: Sınıf bilgileri (ad, şube, dönem, seviye, kapasite)
- **Ogrenci**: Öğrenci bilgileri (ad, soyad, TC, doğum tarihi, sınıf)
- **Egitimci**: Eğitimci bilgileri (ad, soyad, TC, branş, iletişim)
- **Veli**: Veli bilgileri (ad, soyad, TC, iletişim)
- **Rapor**: Gelişim raporları (başlık, içerik, medya)

### İlişki Tabloları

- **VeliOgrenci**: Veli-öğrenci ilişkisi (rol: MOTHER/FATHER)
- **SinifEgitmen**: Sınıf-eğitimci ataması
- **OgrenciEgitmen**: Öğrenci-eğitimci ataması

### İş Kuralları

- ✅ 1 öğrenci → maksimum 2 veli (1 anne + 1 baba)
- ✅ 1 veli → 1 öğrenci
- ✅ 1 sınıf → birçok öğrenci
- ✅ 1 sınıf → birçok eğitimci
- ✅ 1 öğrenci → birçok eğitimci
- ✅ TCKN benzersizliği

## 📸 Ekran Görüntüleri

### Onboarding

- 3 sayfalık tanıtım ekranı
- Sol/sağ tap ile geçiş
- Full-screen görseller

### Giriş Ekranı

- Veli / Eğitimci seçimi
- Email ve şifre ile giriş
- Veli için kayıt seçeneği

### Eğitimci Dashboard

- 📊 Genel bakış: Sınıf ve öğrenci istatistikleri
- 📚 Sınıflar: Atanmış sınıflar ve mevcutları
- 👶 Öğrenciler: Öğrenci listesi ve rapor yazma

### Veli Dashboard

- 👦 Öğrenci kartı: Ad, sınıf, yaş bilgileri
- 📝 Raporlar: Öğretmen raporları ve detayları
- 👩‍🏫 Öğretmenler: İletişim bilgileri

## 🏗️ Proje Yapısı

```
kres-app/
├── apps/
│   ├── api/                    # NestJS Backend
│   │   ├── prisma/
│   │   │   ├── schema.prisma   # Veritabanı şeması
│   │   │   └── seed.ts         # Seed verisi
│   │   └── src/
│   │       ├── egitimci-dashboard/
│   │       ├── veli-dashboard/
│   │       ├── veli/
│   │       ├── ogrenci/
│   │       ├── veli-ogrenci/
│   │       ├── sinif/
│   │       ├── egitimci/
│   │       └── rapor/
│   └── mobile/                 # React Native Mobile
│       └── src/
│           └── screens/
│               ├── EgitimciDashboardScreen.tsx
│               ├── VeliDashboardScreen.tsx
│               ├── LoginScreen.tsx
│               ├── RegisterScreen.tsx
│               └── DashboardScreen.tsx
├── packages/
│   └── shared/                 # Paylaşılan tipler ve utils
└── infra/
    └── docker-compose.yml      # PostgreSQL + Redis
```

## 🧪 Test

```bash
# Backend testleri
cd apps/api
npm test

# E2E testleri
npm run test:e2e

# Mobile testleri
cd apps/mobile
npm test
```

## 🐛 Bilinen Sorunlar

- [ ] JWT authentication henüz aktif değil (manuel ID ile test)
- [ ] Şifre hashleme yapılmıyor (geliştirme aşamasında)
- [ ] Medya yükleme henüz implemente edilmedi
- [ ] Push notification sistemi eklenmedi

## 🔮 Gelecek Planlar

- [ ] JWT authentication implementasyonu
- [ ] Gerçek zamanlı mesajlaşma (Socket.IO)
- [ ] Fotoğraf/video yükleme
- [ ] Push notification
- [ ] Admin paneli
- [ ] Devamsızlık takibi
- [ ] Ödeme sistemi
- [ ] Etkinlik takvimi
- [ ] Sağlık kayıtları

## 🤝 Katkıda Bulunma

1. Fork edin
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Değişikliklerinizi commit edin (`git commit -m 'feat: Add amazing feature'`)
4. Branch'inizi push edin (`git push origin feature/amazing-feature`)
5. Pull Request açın

### Commit Mesajı Formatı

```
feat: Yeni özellik
fix: Hata düzeltme
docs: Dokümantasyon
style: Kod formatı
refactor: Kod iyileştirme
test: Test ekleme
chore: Genel bakım
```

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır. Detaylar için [LICENSE](LICENSE) dosyasına bakın.

## 👨‍💻 Geliştirici

**Murat Şimşek**

- GitHub: [@muratsimsek](https://github.com/muratsimsek)

## 🙏 Teşekkürler

- [NestJS](https://nestjs.com/)
- [React Native](https://reactnative.dev/)
- [Expo](https://expo.dev/)
- [Prisma](https://www.prisma.io/)
- [PostgreSQL](https://www.postgresql.org/)

---

⭐ Projeyi beğendiyseniz yıldız vermeyi unutmayın!

**Made with ❤️ for Turkish Kindergartens**
