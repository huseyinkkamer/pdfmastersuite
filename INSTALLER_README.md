# PDF Master Suite - Kurulum Dosyası Oluşturma Rehberi

## 📦 Kurulum Dosyası Oluşturma Adımları

### 1. Inno Setup İndirin ve Kurun

**İndirme Linki:** https://jrsoftware.org/isdl.php

- "Inno Setup 6.x" (en son sürüm) indirin
- İndir ve normal kurulum yapın
- Varsayılan ayarlarla devam edin

### 2. Kurulum Dosyasını Oluşturun

İki yöntem var:

#### Yöntem A: Otomatik (Önerilen)
1. `create_installer.bat` dosyasına çift tıklayın
2. Script otomatik olarak:
   - Inno Setup'ı bulacak
   - Kurulum dosyasını oluşturacak
   - `installer_output` klasörüne kaydedecek

#### Yöntem B: Manuel
1. Inno Setup'ı açın
2. `installer.iss` dosyasını açın
3. Build → Compile tuşuna basın

### 3. Kurulum Dosyasını Test Edin

`installer_output\PDF_Master_Suite_Setup.exe` dosyasını:
1. Çift tıklayın
2. Kurulum sihirbazını takip edin
3. "Masaüstüne kısayol oluştur" seçeneğini işaretleyin
4. Kur butonuna basın
5. Masaüstünde kısayol oluşacak

## 📋 Kurulum Dosyasının Özellikleri

✅ **Profesyonel kurulum sihirbazı**
- Modern arayüz
- Türkçe/İngilizce dil seçeneği
- İlerleme çubuğu

✅ **Otomatik işlemler**
- Program Files'a kurulum
- Masaüstüne kısayol
- Başlat Menüsüne ekleme
- Kayıt defteri girişleri

✅ **Kaldırma özelliği**
- Denetim Masası'ndan kaldırılabilir
- Temiz kaldırma (dosyalar silinir)

## 🎯 Dağıtım

Oluşan `PDF_Master_Suite_Setup.exe` dosyasını:
- USB belleğe kopyalayın
- E-posta ile gönderin
- Web sitesinde yayınlayın
- Herkes kurabilir!

## 📏 Dosya Boyutları

- EXE dosyası: ~50-80 MB
- Setup dosyası: ~50-80 MB (sıkıştırılmış)
- Kurulum sonrası: ~150-200 MB

## ⚙️ Kurulum Özellikleri

### Kullanıcı seçenekleri:
- ✅ Masaüstüne kısayol
- ✅ Başlat Menüsüne ekle
- ✅ Hızlı başlatma çubuğu (opsiyonel)

### Kurulum konumu:
- `C:\Program Files\PDF Master Suite\`
- veya kullanıcının seçtiği konum

## 🔧 Özelleştirme

`installer.iss` dosyasını düzenleyerek:
- Uygulama adını değiştirin
- Yayıncı bilgilerini güncelleyin
- Kurulum mesajlarını özelleştirin
- İkon ekleyin (varsa)

## ❓ Sorun Giderme

**Inno Setup bulunamıyor:**
→ https://jrsoftware.org/isdl.php adresinden indirip kurun

**Kurulum dosyası oluşturulamiyor:**
→ `dist` klasöründe `PDF_Master_Suite.exe` olduğundan emin olun
→ Önce `build_exe.bat` ile EXE oluşturun

**"Yayımcı doğrulanamıyor" uyarısı:**
→ Normal! "Yine de çalıştır" seçin
→ Kod imzalama sertifikası alarak kaldırılabilir (ücretli)

## 📝 Notlar

- Kurulum için yönetici yetkisi gerekir
- Windows 10/11 ile uyumlu
- 64-bit sistemler için optimize edilmiş
- .NET veya Python gerektirmez!
