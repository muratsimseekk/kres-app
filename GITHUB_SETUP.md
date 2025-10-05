# 🚀 GitHub'a Yükleme Rehberi

## ✅ Hazırlık Tamamlandı

- ✅ Git repository oluşturuldu
- ✅ İlk commit yapıldı (92 dosya)
- ✅ README.md hazır
- ✅ .gitignore yapılandırıldı
- ✅ LICENSE eklendi (MIT)

## 📝 Adım Adım GitHub'a Yükleme

### 1. GitHub'da Repository Oluşturun

1. [https://github.com/new](https://github.com/new) adresine gidin
2. Repository ayarları:
   - **Repository name**: `kres-app`
   - **Description**: `Modern kreş yönetim sistemi - React Native + NestJS + PostgreSQL`
   - **Visibility**: Public veya Private (tercihinize göre)
   - ⚠️ **ÖNEMLİ**: README, .gitignore, LICENSE seçeneklerini işaretlemeyin (zaten mevcut)
3. "Create repository" butonuna tıklayın

### 2. Local Repository'yi GitHub'a Bağlayın

Terminal'de aşağıdaki komutları çalıştırın:

```bash
cd /Users/muratsimsek/kres-app

# Remote ekleyin (YOUR_USERNAME yerine GitHub kullanıcı adınızı yazın)
git remote add origin https://github.com/YOUR_USERNAME/kres-app.git

# Main branch'i ayarlayın
git branch -M main

# Push yapın
git push -u origin main
```

### Örnek (muratsimsek kullanıcı adı için):

```bash
git remote add origin https://github.com/muratsimsek/kres-app.git
git branch -M main
git push -u origin main
```

## 🎨 Repository'yi Düzenleyin

Push sonrası GitHub'da:

### 1. About Bölümünü Düzenleyin

- Repository sayfasında sağ üstteki ⚙️ (Settings) ikonuna tıklayın
- Description'ı kontrol edin
- Website URL'i ekleyin (varsa)

### 2. Topics Ekleyin

Aşağıdaki topic'leri ekleyin:

```
react-native
nestjs
postgresql
prisma
expo
typescript
monorepo
education
kindergarten
mobile-app
backend
fullstack
turkish
```

### 3. README Badge'leri (Opsiyonel)

README.md'nin başına ekleyebilirsiniz:

```markdown
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge&logo=prisma&logoColor=white)
```

## 📊 Repository İstatistikleri

- **Toplam Dosya**: 92
- **Proje Boyutu**: ~856MB (node_modules dahil)
- **Teknolojiler**: TypeScript, React Native, NestJS, PostgreSQL, Prisma
- **Yapı**: Monorepo (apps/api, apps/mobile, packages/shared)

## 🔒 Güvenlik Notları

⚠️ **ÖNEMLİ**: Push yapmadan önce kontrol edin:

- [ ] `.env` dosyaları `.gitignore`'da
- [ ] `node_modules/` ignore edilmiş
- [ ] Hassas bilgiler (şifreler, API anahtarları) yok
- [ ] `.env.example` dosyaları mevcut

## 🐛 Sorun Giderme

### Remote zaten varsa:

```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/kres-app.git
```

### Push hatası alırsanız:

```bash
# Force push (dikkatli kullanın)
git push -u origin main --force
```

### Büyük dosya hatası:

```bash
# Git LFS kullanın
git lfs install
git lfs track "*.png"
git add .gitattributes
git commit -m "chore: Add Git LFS"
git push
```

## ✨ Sonraki Adımlar

1. ✅ Repository push edildi
2. 📝 README.md düzenlendi
3. 🏷️ Topics eklendi
4. 📸 Ekran görüntüleri ekleyin (opsiyonel)
5. 🌟 İlk star'ı siz atın!
6. 📢 Paylaşın ve geri bildirim alın

## 🤝 Katkıda Bulunma

Repository public ise, başkaları katkıda bulunabilir:

1. Fork
2. Feature branch
3. Commit
4. Push
5. Pull Request

## 📞 Destek

Sorularınız için:

- GitHub Issues: Repository'nizdeki "Issues" sekmesi
- Email: [email@example.com]

---

**Başarılar! 🎉**
