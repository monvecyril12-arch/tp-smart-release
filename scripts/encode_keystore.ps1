param(
  [string]$KeystorePath = 'mykeystore.jks',
  [string]$OutEnv = 'ANDROID_KEYSTORE_BASE64'
)
if (-not (Test-Path $KeystorePath)) { Write-Error "Keystore not found: $KeystorePath"; exit 1 }
$b = [Convert]::ToBase64String([IO.File]::ReadAllBytes($KeystorePath))
Write-Host "Set the following value as GitHub Secret '$OutEnv' (it is long)"
Write-Output $b
