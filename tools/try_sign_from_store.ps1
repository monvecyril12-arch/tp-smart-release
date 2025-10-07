<#
Find a code-signing certificate in CurrentUser\My or LocalMachine\My and sign the installers on Desktop using signtool.
Usage: Run from project root with PowerShell (may require elevation for certain certs).
#>
Set-StrictMode -Version Latest
function Write-Log { param($m) Write-Host "[try-sign] $m" }

$desktop = Join-Path $env:USERPROFILE 'Desktop'
$exe = Join-Path $desktop 'Compagnon TP_1.0.0_x64-setup.exe'
$msi = Join-Path $desktop 'Compagnon TP_1.0.0_x64_en-US.msi'

if (-not (Test-Path $exe)) { Write-Log "EXE not found: $exe"; exit 1 }
if (-not (Test-Path $msi)) { Write-Log "MSI not found: $msi"; exit 1 }

Write-Log 'Locating signtool.exe (searching Program Files)...'
$signtools = Get-ChildItem 'C:\Program Files','C:\Program Files (x86)' -Filter 'signtool.exe' -Recurse -ErrorAction SilentlyContinue | Select-Object -ExpandProperty FullName
$signtool = $signtools | Where-Object { $_ -match '\\x64\\' } | Select-Object -Last 1
if (-not $signtool) { $signtool = $signtools | Select-Object -Last 1 }
if (-not $signtool) { Write-Log 'signtool.exe not found on disk. Install Windows SDK or ensure signtool is available.'; exit 2 }
Write-Log "signtool found: $signtool"

function Find-CodeSigningCert {
    param($storePath)
    try {
        $items = Get-ChildItem -Path $storePath -ErrorAction SilentlyContinue
    } catch { return $null }
    foreach ($c in $items) {
        $has = $false
        try {
            foreach ($eku in $c.EnhancedKeyUsageList) {
                if ($eku.Oid.Value -eq '1.3.6.1.5.5.7.3.3') { $has = $true; break }
            }
        } catch { }
        if ($has) { return $c }
    }
    return $null
}

Write-Log 'Searching certificate in CurrentUser\\My...'
$cert = Find-CodeSigningCert 'Cert:\CurrentUser\My'
if (-not $cert) { Write-Log 'Not found in CurrentUser, searching LocalMachine\\My...'; $cert = Find-CodeSigningCert 'Cert:\LocalMachine\My' }
if (-not $cert) { Write-Log 'No Code Signing certificate found in stores.'; exit 3 }

Write-Log 'Certificate found:'
$cert | Select-Object Subject, Thumbprint, FriendlyName, NotAfter | Format-List

$thumb = $cert.Thumbprint -replace ' ',''
Write-Log "Using thumbprint: $thumb"

Write-Log 'Signing EXE...'
& "$signtool" sign /sha1 $thumb /fd sha256 /tr http://timestamp.digicert.com /td sha256 "$exe"
$rc1 = $LASTEXITCODE
Write-Log "signtool exit code (EXE): $rc1"

Write-Log 'Signing MSI...'
& "$signtool" sign /sha1 $thumb /fd sha256 /tr http://timestamp.digicert.com /td sha256 "$msi"
$rc2 = $LASTEXITCODE
Write-Log "signtool exit code (MSI): $rc2"

Write-Log 'Verification (Get-AuthenticodeSignature):'
Get-AuthenticodeSignature $exe | Format-List
Get-AuthenticodeSignature $msi | Format-List

Write-Log 'SHA256 checksums:'
Get-FileHash -Algorithm SHA256 $exe
Get-FileHash -Algorithm SHA256 $msi

Write-Log 'Done.'
