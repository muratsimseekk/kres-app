# 🧪 Kres App Test Senaryoları

## 📱 Uygulama Durumu
- **iOS Simulator**: iPhone 15 Pro
- **API**: http://localhost:3000 ✓
- **Prisma Studio**: http://localhost:5555 (veritabanı görüntüleme)
- **Metro Bundler**: http://localhost:8081

---

## ✅ BAŞARILI SENARYOLAR

### 1️⃣ Yeni Veli Kaydı
```
Email: zeynep.test@email.com
Şifre: Test123!
Veli TC: 12345678901
Öğrenci TC: 98765432109
Rol: Anne/Baba
```
**Beklenen**: Kayıt başarılı → Auto login → Dashboard

### 2️⃣ İkinci Veli Ekleme (Aynı öğrenci)
```
Veli TC: 22222222220 (farklı)
Öğrenci TC: 98765432109 (aynı)
Rol: Baba (eğer anne varsa)
```
**Beklenen**: Başarılı (max 2 veli: anne + baba)

### 3️⃣ Mevcut Veli Login
```
Email: anne1@email.com
Şifre: 123456
```
**Beklenen**: Dashboard → Ali Yılmaz bilgileri

### 4️⃣ Eğitimci Login
```
Email: ogretmen1@email.com
Şifre: 123456
```
**Beklenen**: Eğitimci Dashboard → Sınıflar + Öğrenciler

---

## ❌ HATA SENARYOLARI

### 1️⃣ Duplicate TC No
```
Veli TC: 12345678901 (zaten kayıtlı)
```
**Beklenen**: "Bu TC Kimlik No zaten kullanılıyor"

### 2️⃣ 3. Veli Ekleme
```
Öğrenci TC: (2 velisi olan öğrenci)
```
**Beklenen**: "Maksimum sayıda veli var (2)"

### 3️⃣ Yanlış Şifre
```
Email: anne1@email.com
Şifre: yanlisParola
```
**Beklenen**: "Email veya şifre hatalı"

### 4️⃣ Geçersiz Email
```
Email: test (@ yok)
```
**Beklenen**: Validasyon hatası

### 5️⃣ Zayıf Şifre
```
Şifre: 123 (çok kısa)
```
**Beklenen**: Validasyon hatası

### 6️⃣ Geçersiz TC No
```
TC: 12345 (11 hane değil)
TC: 00000000000 (ilk hane 0)
TC: 1234567890a (numerik değil)
```
**Beklenen**: Validasyon hatası

---

## 🔍 VERİTABANI KONTROL

### Prisma Studio'da Kontrol Edilecekler:
1. **Veli** tablosu
   - tcNo unique mı?
   - email unique mı?

2. **Ogrenci** tablosu
   - tcNo unique mı?
   - sinifId atanmış mı?

3. **VeliOgrenci** tablosu
   - Her öğrenci max 2 veli?
   - Rol: MOTHER veya FATHER?

4. **Rapor** tablosu
   - egitimciId doğru mu?
   - ogrenciId doğru mu?
   - Tarih sıralı mı?

---

## 📋 TEST KONTROL LİSTESİ

- [ ] Onboarding geçişleri
- [ ] Kayıt formu validasyonu
- [ ] Başarılı login
- [ ] Hatalı login
- [ ] Dashboard yükleme
- [ ] Rapor görüntüleme
- [ ] Rapor yazma (eğitimci)
- [ ] Logout
- [ ] RBAC korumaları
- [ ] Hata mesajları
- [ ] Loading state'ler

---

## 🎯 Test Sırasında Rapor Edin

**Başarılı**: "✅ Senaryo X geçti!"
**Hatalı**: "❌ Senaryo Y hata verdi: [mesaj]"
**UI Sorunu**: "🐛 [ekran] şöyle bir sorun var..."
**Öneri**: "💡 [özellik] eklenebilir..."

