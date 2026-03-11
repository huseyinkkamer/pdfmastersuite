# 📄 PDF Master Suite

**Profesyonel PDF Düzenleme ve Yönetim Platformu**

Gelişmiş düzenleme, dönüştürme ve güvenlik araçlarıyla belgelerinizi profesyonelce yönetin.

![Python Version](https://img.shields.io/badge/python-3.8+-blue.svg)
![Flask](https://img.shields.io/badge/flask-3.0.0-green.svg)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

## 🌟 Özellikler

### 📝 Temel İşlemler
- **🤖 AI Asistan** - PDF'lerinizi yapay zeka ile analiz edin (Gemini AI)
- **✏️ PDF Düzenle** - Metin ekleyin, düzenleyin
- **💬 Açıklama Ekle** - PDF'ye notlar ve açıklamalar ekleyin
- **✍️ Dijital İmza** - Belgelerinize imza ekleyin

### 🔄 Dönüştürme ve Birleştirme
- **📂 Belgeleri Birleştir** - Birden fazla PDF'yi tek dosyada birleştirin
- **✂️ Belgeleri Böl** - PDF'den sayfaları ayırın ve çıkarın
- **🖼️ Belgeyi Dönüştür** - Resimleri (PNG, JPG) PDF'ye dönüştürün

### ⚙️ İleri Düzey Özellikler
- **🗜️ PDF Sıkıştır** - Dosya boyutunu optimize edin
- **🔒 Şifre Koruması** - PDF'leri şifreleyin
- **🔓 Kilidi Aç** - Şifreli PDF'lerin kilidini açın
- **🎨 Filigran Ekle** - Özel filigran ekleyin
- **🔄 Sayfaları Döndür** - 90°, 180°, 270° döndürün
- **🗑️ Sayfaları Sil** - İstenmeyen sayfaları kaldırın
- **✂️ Sayfaları Kırp** - Sayfa kenarlarını kırpın
- **ℹ️ PDF Bilgisi** - Belge hakkında detaylı bilgi alın

### 🎨 Kullanıcı Deneyimi
- **🌓 Karanlık/Aydınlık Mod** - Göz dostu tema seçenekleri
- **🌍 Çoklu Dil** - Türkçe ve İngilizce desteği
- **📱 Responsive Tasarım** - Tüm cihazlarda çalışır
- **⚡ Hızlı İşlem** - Optimize edilmiş performans

## 🚀 Kurulum

### Gereksinimler
- Python 3.8 veya üzeri
- pip (Python paket yöneticisi)

### Adım 1: Projeyi Klonlayın
```bash
git clone https://github.com/huseyinkkamer/pdfmastersuite.git
cd pdfmastersuite
```

### Adım 2: Sanal Ortam Oluşturun (Opsiyonel ama Önerilen)
```bash
python -m venv venv

# Windows
venv\Scripts\activate

# Linux/Mac
source venv/bin/activate
```

### Adım 3: Bağımlılıkları Yükleyin
```bash
pip install -r requirements.txt
```

### Adım 4: Uygulamayı Çalıştırın
```bash
python app.py
```

### Adım 5: Tarayıcıda Açın
Tarayıcınızda şu adrese gidin:
```
http://127.0.0.1:5000
```

## 📦 EXE Dosyası Oluşturma

### Windows için Standalone EXE
```bash
# PyInstaller'ı yükleyin
pip install pyinstaller

# EXE dosyasını oluşturun
pyinstaller --clean app.spec
```

EXE dosyası `dist\PDF_Master_Suite.exe` konumunda oluşacak.

### Kurulum Dosyası Oluşturma

1. **Inno Setup'ı İndirin**
   - https://jrsoftware.org/isdl.php
   - Inno Setup 6.x sürümünü kurun

2. **Kurulum Dosyasını Oluşturun**
   ```bash
   create_installer.bat
   ```

3. **Kurulum Dosyası Hazır!**
   - `installer_output\PDF_Master_Suite_Setup.exe`
   - Profesyonel kurulum sihirbazı
   - Masaüstüne otomatik kısayol
   - Başlat Menüsüne ekleme

Detaylı kurulum rehberi için [INSTALLER_README.md](INSTALLER_README.md) ve [BUILD_README.md](BUILD_README.md) dosyalarına bakın.

## 🛠️ Teknolojiler

### Backend
- **Flask** - Web framework
- **PyPDF2** - PDF işleme
- **Pillow** - Görüntü işleme
- **ReportLab** - PDF oluşturma
- **img2pdf** - Resim-PDF dönüştürme
- **Google Generative AI** - AI özellikleri

### Frontend
- **HTML5/CSS3** - Modern web standartları
- **JavaScript** - İnteraktif özellikler
- **Font Awesome** - İkonlar
- **PDF.js** - PDF görüntüleme

## 📁 Proje Yapısı

```
pdfmastersuite/
├── app.py                  # Ana uygulama
├── app.spec               # PyInstaller yapılandırması
├── requirements.txt       # Python bağımlılıkları
├── installer.iss          # Inno Setup script
├── build_exe.bat         # EXE oluşturma script
├── create_installer.bat  # Kurulum dosyası oluşturma
├── static/               # Statik dosyalar
│   ├── style.css        # Stil dosyası
│   ├── script.js        # JavaScript
│   └── icon.png         # Uygulama ikonu
├── templates/            # HTML şablonları
│   └── index.html       # Ana sayfa
├── uploads/             # Yüklenen dosyalar
└── outputs/             # İşlenmiş dosyalar
```

## 🔧 Yapılandırma

### AI Özelliği (Opsiyonel)
AI asistan özelliğini kullanmak için:

1. Google AI Studio'dan API anahtarı alın: https://makersuite.google.com/app/apikey
2. Uygulamada AI Asistan kartına tıklayın
3. API anahtarınızı girin

**Not:** AI özelliği olmadan diğer tüm özellikler çalışır.

## 🤝 Katkıda Bulunma

Katkılarınızı bekliyoruz! Lütfen şu adımları izleyin:

1. Fork edin
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Değişikliklerinizi commit edin (`git commit -m 'feat: Add amazing feature'`)
4. Branch'inizi push edin (`git push origin feature/amazing-feature`)
5. Pull Request açın

## 📝 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

## 📧 İletişim

Hüseyin Kamer - [@huseyinkkamer](https://github.com/huseyinkkamer)

Proje Linki: [https://github.com/huseyinkkamer/pdfmastersuite](https://github.com/huseyinkkamer/pdfmastersuite)

## ⭐ Destek

Projeyi beğendiyseniz yıldız vermeyi unutmayın! ⭐

## 🐛 Hata Bildirimi

Hata bulduysanız veya öneriniz varsa [Issues](https://github.com/huseyinkkamer/pdfmastersuite/issues) bölümünden bildirebilirsiniz.

## 📋 Yapılacaklar (TODO)

- [ ] OCR desteği ekle
- [ ] Toplu işlem özelliği
- [ ] PDF form doldurma
- [ ] QR kod oluşturma/okuma
- [ ] Daha fazla dil desteği
- [ ] Cloud storage entegrasyonu
- [ ] API endpoints

## 🙏 Teşekkürler

Bu projeyi kullandığınız için teşekkür ederiz!

---

**Made with ❤️ by Hüseyin Kamer**
