<#
Reads PFX_PATH and PFX_PASSWORD from user-level environment variables and signs the two installers on the Desktop using signtool.
Run from project root: powershell -NoProfile -ExecutionPolicy Bypass -File .\tools\run_sign_user_env.ps1
#>

Write-Host "[run-sign] Starting"

$pfx = [Environment]::GetEnvironmentVariable('PFX_PATH','User')
$pwd = [Environment]::GetEnvironmentVariable('PFX_PASSWORD','User')

if ([string]::IsNullOrEmpty($pfx) -or [string]::IsNullOrEmpty($pwd)) {
    Write-Host "[run-sign] PFX_PATH or PFX_PASSWORD user env variable missing. Aborting."; exit 1
}

if (-not (Test-Path -Path $pfx)) { Write-Host "[run-sign] PFX file not found: $pfx"; exit 2 }

Write-Host "[run-sign] Locating signtool.exe..."
$tools = @()
try { $tools = Get-ChildItem 'C:\Program Files','C:\Program Files (x86)' -Filter 'signtool.exe' -Recurse -ErrorAction SilentlyContinue | Select-Object -ExpandProperty FullName } catch {}
$signtool = $tools | Where-Object { $_ -match '\\x64\\' } | Select-Object -Last 1
if (-not $signtool) { $signtool = $tools | Select-Object -Last 1 }
if (-not $signtool) { Write-Host "[run-sign] signtool.exe not found. Install Windows SDK."; exit 3 }
Write-Host "[run-sign] signtool found: $signtool"

$exe = Join-Path $env:USERPROFILE 'Desktop\Compagnon TP_1.0.0_x64-setup.exe'
$msi = Join-Path $env:USERPROFILE 'Desktop\Compagnon TP_1.0.0_x64_en-US.msi'

if (-not (Test-Path $exe)) { Write-Host "[run-sign] EXE not found: $exe"; exit 4 }
if (-not (Test-Path $msi)) { Write-Host "[run-sign] MSI not found: $msi"; exit 5 }

Write-Host "[run-sign] Signing EXE..."
& "$signtool" sign /f "$pfx" /p "$pwd" /tr http://timestamp.digicert.com /td sha256 /fd sha256 "$exe"
$rc1 = $LASTEXITCODE
Write-Host "[run-sign] signtool exit EXE: $rc1"

Write-Host "[run-sign] Signing MSI..."
& "$signtool" sign /f "$pfx" /p "$pwd" /tr http://timestamp.digicert.com /td sha256 /fd sha256 "$msi"
$rc2 = $LASTEXITCODE
Write-Host "[run-sign] signtool exit MSI: $rc2"

Write-Host "[run-sign] Verification (Get-AuthenticodeSignature):"
Get-AuthenticodeSignature $exe | Format-List
Get-AuthenticodeSignature $msi | Format-List

Write-Host "[run-sign] SHA256 checksums:"
Get-FileHash -Algorithm SHA256 $exe
Get-FileHash -Algorithm SHA256 $msi

Write-Host "[run-sign] Done. Remember to clear the user env vars (setx PFX_PASSWORD "") when finished."
