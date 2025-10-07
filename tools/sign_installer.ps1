<#
Sign Installer Helper
Usage examples:
  .\sign_installer.ps1 -PfxPath 'C:\certs\mycert.pfx' -PfxPassword 'password' -Files @('src-tauri\\target\\release\\bundle\\nsis\\TP Smart_1.0.0_x64-setup.exe','src-tauri\\target\\release\\bundle\\msi\\TP Smart_1.0.0_x64_en-US.msi')

Notes:
- Requires signtool.exe (Windows SDK) or osslsigncode installed.
- If using signtool, a timestamp server is recommended (default set to https://timestamp.digicert.com).
#>
param(
  [Parameter(Mandatory=$true)] [string]$PfxPath,
  [Parameter(Mandatory=$true)] [string]$PfxPassword,
  [string[]]$Files = @(),
  [string]$TimestampUrl = 'http://timestamp.digicert.com'
)

if (-not (Test-Path $PfxPath)) {
  Write-Host "PFX not found at $PfxPath" -ForegroundColor Red
  exit 1
}

# Find signtool
$signtool = (Get-Command signtool.exe -ErrorAction SilentlyContinue)?.Source
if (-not $signtool) {
  # common Windows SDK locations
  $candidates = @(
    "C:\\Program Files (x86)\\Windows Kits\\10\\bin",
    "C:\\Program Files (x86)\\Windows Kits\\8.1\\bin",
    "C:\\Program Files\\Windows Kits\\10\\bin"
  )
  foreach ($c in $candidates) {
    if (Test-Path $c) {
      $found = Get-ChildItem -Path $c -Filter signtool.exe -Recurse -ErrorAction SilentlyContinue | Select-Object -First 1
      if ($found) { $signtool = $found.FullName; break }
    }
  }
}

if (-not $signtool) {
  Write-Host "signtool.exe not found. Install Windows SDK or provide osslsigncode. Skipping signing." -ForegroundColor Yellow
  exit 2
}

Write-Host "Using signtool: $signtool" -ForegroundColor Green

foreach ($f in $Files) {
  if (-not (Test-Path $f)) { Write-Host "File not found: $f" -ForegroundColor Yellow; continue }
  Write-Host "Signing $f ..."
  # Sign with SHA256 and timestamp
  & $signtool sign /f $PfxPath /p $PfxPassword /fd SHA256 /tr $TimestampUrl /td SHA256 "$f"
  if ($LASTEXITCODE -eq 0) { Write-Host "Signed $f" -ForegroundColor Green } else { Write-Host "Failed to sign $f" -ForegroundColor Red }
}
