@echo off
echo ============================================
echo PDF Master Suite - Kurulum Dosyası Oluştur
echo ============================================
echo.

REM Inno Setup Compiler yollarını kontrol et
set INNO_PATH=""

if exist "C:\Program Files (x86)\Inno Setup 6\ISCC.exe" (
    set INNO_PATH="C:\Program Files (x86)\Inno Setup 6\ISCC.exe"
) else if exist "C:\Program Files\Inno Setup 6\ISCC.exe" (
    set INNO_PATH="C:\Program Files\Inno Setup 6\ISCC.exe"
) else if exist "%ProgramFiles(x86)%\Inno Setup 6\ISCC.exe" (
    set INNO_PATH="%ProgramFiles(x86)%\Inno Setup 6\ISCC.exe"
)

if %INNO_PATH%=="" (
    echo [HATA] Inno Setup bulunamadi!
    echo.
    echo Lutfen Inno Setup yukleyin:
    echo https://jrsoftware.org/isdl.php
    echo.
    echo Yukleme sonrasi bu dosyayi tekrar calistirin.
    echo.
    pause
    exit /b 1
)

echo [1/2] Inno Setup bulundu: %INNO_PATH%
echo.

REM Çıktı klasörünü temizle
if exist "installer_output" (
    echo [2/2] Eski kurulum dosyalari temizleniyor...
    rmdir /s /q installer_output
)
mkdir installer_output

echo.
echo [3/3] Kurulum dosyasi olusturuluyor...
echo.

%INNO_PATH% installer.iss

if exist "installer_output\PDF_Master_Suite_Setup.exe" (
    echo.
    echo ============================================
    echo BASARILI! Kurulum dosyasi hazir!
    echo ============================================
    echo.
    echo Konum: installer_output\PDF_Master_Suite_Setup.exe
    echo.
    echo Bu dosyayi paylasabilirsiniz. Kullanicilar:
    echo 1. Setup dosyasini calistirir
    echo 2. Kurulum sihirbazini takip eder
    echo 3. Masaustunde kisayol olusur
    echo 4. Program Files'a kurulur
    echo.
) else (
    echo.
    echo [HATA] Kurulum dosyasi olusturulamadi!
    echo Lutfen installer.iss dosyasini kontrol edin.
    echo.
)

pause
