# PDF Master Suite - Kurulum Rehberi

## EXE Dosyası Oluşturma

### Yöntem 1: Otomatik (Önerilen)
1. `build_exe.bat` dosyasına çift tıklayın
2. Script otomatik olarak:
   - PyInstaller'ı kontrol edip kuracak
   - Eski build dosyalarını temizleyecek
   - EXE dosyasını oluşturacak

### Yöntem 2: Manuel
```bash
# PyInstaller'ı yükleyin
pip install pyinstaller

# EXE oluşturun
pyinstaller --clean app.spec
```

## EXE Dosyasını Çalıştırma

1. Build tamamlandıktan sonra `dist` klasörüne gidin
2. `PDF_Master_Suite.exe` dosyasını çalıştırın
3. Tarayıcınızda `http://127.0.0.1:5000` adresine gidin
4. Uygulamayı kullanmaya başlayın!

## Dağıtım

`dist` klasöründeki tüm içeriği paylaşabilirsiniz. Kullanıcılar sadece `PDF_Master_Suite.exe` dosyasını çalıştırarak uygulamayı kullanabilir.

## Önemli Notlar

- İlk çalıştırmada Windows Defender uyarısı verebilir (normal)
- Antivirus yazılımları tarafından taranabilir
- EXE dosyası yaklaşık 50-100 MB olacaktır
- Python yüklü olmayan bilgisayarlarda çalışır

## Sorun Giderme

### EXE oluşturulamazsa:
```bash
pip install --upgrade pyinstaller
pip install --upgrade -r requirements.txt
```

### Port zaten kullanılıyorsa:
app.py dosyasında portu değiştirin:
```python
app.run(debug=False, port=5001)  # 5000 yerine başka port
```

## Sistem Gereksinimleri

- Windows 10/11
- 4 GB RAM (minimum)
- 500 MB disk alanı
