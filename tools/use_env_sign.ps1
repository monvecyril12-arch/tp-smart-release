param()

Write-Host "[use_env_sign] Starting..."

$pfx = $env:PFX_PATH
$pwd = $env:PFX_PASSWORD

if (-not $pfx -or -not $pwd) {
    Write-Host "[use_env_sign] Env vars PFX_PATH or PFX_PASSWORD not set. Aborting."; exit 10
}

if (-not (Test-Path $pfx)) { Write-Host "[use_env_sign] PFX file not found: $pfx"; exit 11 }

Write-Host "[use_env_sign] Finding signtool.exe..."
$tools = Get-ChildItem 'C:\Program Files','C:\Program Files (x86)' -Filter 'signtool.exe' -Recurse -ErrorAction SilentlyContinue | Select-Object -ExpandProperty FullName
$signtool = $tools | Where-Object { $_ -like '*\\x64\\*' } | Select-Object -Last 1
if (-not $signtool) { $signtool = $tools | Select-Object -Last 1 }
if (-not $signtool) { Write-Host "[use_env_sign] signtool not found"; exit 12 }

Write-Host "[use_env_sign] signtool: $signtool"

$exe = Join-Path $env:USERPROFILE 'Desktop\Compagnon TP_1.0.0_x64-setup.exe'
$msi = Join-Path $env:USERPROFILE 'Desktop\Compagnon TP_1.0.0_x64_en-US.msi'

if (-not (Test-Path $exe)) { Write-Host "[use_env_sign] EXE not found: $exe"; exit 13 }
if (-not (Test-Path $msi)) { Write-Host "[use_env_sign] MSI not found: $msi"; exit 14 }

Write-Host "[use_env_sign] Signing EXE with PFX..."
& "$signtool" sign /f "$pfx" /p "$pwd" /tr http://timestamp.digicert.com /td sha256 /fd sha256 "$exe"
$rc1 = $LASTEXITCODE
Write-Host "[use_env_sign] signtool exit EXE: $rc1"

Write-Host "[use_env_sign] Signing MSI with PFX..."
& "$signtool" sign /f "$pfx" /p "$pwd" /tr http://timestamp.digicert.com /td sha256 /fd sha256 "$msi"
$rc2 = $LASTEXITCODE
Write-Host "[use_env_sign] signtool exit MSI: $rc2"

Write-Host "[use_env_sign] Verification signatures:"
Get-AuthenticodeSignature $exe | Format-List
Get-AuthenticodeSignature $msi | Format-List

Write-Host "[use_env_sign] SHA256 hashes:"
Get-FileHash -Algorithm SHA256 $exe
Get-FileHash -Algorithm SHA256 $msi

Write-Host "[use_env_sign] Done. Remember to Remove-Item Env:PFX_PASSWORD to clear the password from session if set."
