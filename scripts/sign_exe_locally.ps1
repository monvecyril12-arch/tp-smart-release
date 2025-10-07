param(
  [Parameter(Mandatory=$true)] [string]$PfxPath,
  [Parameter(Mandatory=$true)] [string]$PfxPassword,
  [Parameter(Mandatory=$false)] [string]$ExePath
)

if (-not $ExePath) {
  $item = Get-ChildItem -Path .\src-tauri\target\release\bundle -Recurse -Include *.exe | Select-Object -First 1
  if (-not $item) { Write-Error "Aucun .exe trouvé dans src-tauri\target\release\bundle"; exit 1 }
  $ExePath = $item.FullName
}

Write-Host "Signing $ExePath with $PfxPath"
$signtool = "C:\Program Files (x86)\Windows Kits\10\bin\x64\signtool.exe"
if (-not (Test-Path $signtool)) { Write-Error "signtool.exe introuvable à $signtool. Installe Windows SDK."; exit 1 }

& $signtool sign /f $PfxPath /p $PfxPassword /tr http://timestamp.digicert.com /td sha256 /fd sha256 $ExePath
