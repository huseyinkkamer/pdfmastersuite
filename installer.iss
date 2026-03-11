; PDF Master Suite - Inno Setup Kurulum Script'i
; Bu dosya ile kurulum dosyası oluşturulur

#define MyAppName "PDF Master Suite"
#define MyAppVersion "1.0"
#define MyAppPublisher "PDF Master Suite Team"
#define MyAppURL "https://pdfmastersuite.com"
#define MyAppExeName "PDF_Master_Suite.exe"

[Setup]
; Temel Ayarlar
AppId={{A5B3C4D5-E6F7-8901-2345-6789ABCDEF01}
AppName={#MyAppName}
AppVersion={#MyAppVersion}
AppPublisher={#MyAppPublisher}
AppPublisherURL={#MyAppURL}
AppSupportURL={#MyAppURL}
AppUpdatesURL={#MyAppURL}
DefaultDirName={autopf}\{#MyAppName}
DefaultGroupName={#MyAppName}
AllowNoIcons=yes
LicenseFile=
OutputDir=installer_output
OutputBaseFilename=PDF_Master_Suite_Setup
SetupIconFile=
Compression=lzma2
SolidCompression=yes
WizardStyle=modern
PrivilegesRequired=admin

; Dil
ShowLanguageDialog=no

; Görünüm
WizardImageFile=compiler:WizModernImage-IS.bmp
WizardSmallImageFile=compiler:WizModernSmallImage-IS.bmp

[Languages]
Name: "turkish"; MessagesFile: "compiler:Languages\Turkish.isl"
Name: "english"; MessagesFile: "compiler:Default.isl"

[Tasks]
Name: "desktopicon"; Description: "Masaüstüne kısayol oluştur"; GroupDescription: "Ek Simgeler:"; Flags: checked
Name: "quicklaunchicon"; Description: "Hızlı başlatma çubuğuna kısayol ekle"; GroupDescription: "Ek Simgeler:"; Flags: unchecked; OnlyBelowVersion: 6.1; Check: not IsAdminInstallMode

[Files]
Source: "dist\PDF_Master_Suite.exe"; DestDir: "{app}"; Flags: ignoreversion
Source: "dist\_internal\*"; DestDir: "{app}\_internal"; Flags: ignoreversion recursesubdirs createallsubdirs; Check: DirExists('dist\_internal')
Source: "dist\README.txt"; DestDir: "{app}"; Flags: ignoreversion isreadme; Check: FileExists('dist\README.txt')

[Dirs]
Name: "{app}\uploads"; Permissions: users-full
Name: "{app}\outputs"; Permissions: users-full

[Icons]
Name: "{group}\{#MyAppName}"; Filename: "{app}\{#MyAppExeName}"
Name: "{group}\{cm:UninstallProgram,{#MyAppName}}"; Filename: "{uninstallexe}"
Name: "{autodesktop}\{#MyAppName}"; Filename: "{app}\{#MyAppExeName}"; Tasks: desktopicon
Name: "{userappdata}\Microsoft\Internet Explorer\Quick Launch\{#MyAppName}"; Filename: "{app}\{#MyAppExeName}"; Tasks: quicklaunchicon

[Run]
Filename: "{app}\{#MyAppExeName}"; Description: "{cm:LaunchProgram,{#StringChange(MyAppName, '&', '&&')}}"; Flags: nowait postinstall skipifsilent

[Code]
procedure CurStepChanged(CurStep: TSetupStep);
begin
  if CurStep = ssPostInstall then
  begin
    // Kurulum sonrası işlemler
  end;
end;

[UninstallDelete]
Type: filesandordirs; Name: "{app}\uploads"
Type: filesandordirs; Name: "{app}\outputs"

[Messages]
WelcomeLabel1=PDF Master Suite Kurulumuna Hoş Geldiniz
WelcomeLabel2=Bu sihirbaz [name/ver] programını bilgisayarınıza kuracaktır.%n%nDevam etmeden önce diğer uygulamaları kapatmanız önerilir.
