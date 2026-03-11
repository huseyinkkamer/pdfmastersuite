@echo off
echo ================================
echo PDF Master Suite - EXE Builder
echo ================================
echo.

echo [1/3] PyInstaller kontrolu...
pip show pyinstaller >nul 2>&1
if errorlevel 1 (
    echo PyInstaller bulunamadi, yukleniyor...
    pip install pyinstaller
) else (
    echo PyInstaller zaten yuklu.
)

echo.
echo [2/3] Eski build dosyalari temizleniyor...
if exist "build" rmdir /s /q build
if exist "dist" rmdir /s /q dist
if exist "PDF_Master_Suite.exe" del /f /q PDF_Master_Suite.exe

echo.
echo [3/3] EXE dosyasi olusturuluyor...
pyinstaller --clean app.spec

echo.
echo ================================
if exist "dist\PDF_Master_Suite.exe" (
    echo BASARILI! EXE dosyasi olusturuldu.
    echo Konum: dist\PDF_Master_Suite.exe
    echo.
    echo Uygulamayi calistirmak icin dist\PDF_Master_Suite.exe dosyasini calistiriniz.
    echo Tarayicida http://127.0.0.1:5000 adresine gidiniz.
) else (
    echo HATA! EXE dosyasi olusturulamadi.
)
echo ================================
pause
