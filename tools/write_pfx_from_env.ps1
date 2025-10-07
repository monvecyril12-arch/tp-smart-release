param(
  [string]$Base64FileEnv = 'WINDOWS_SIGN_PFX_BASE64',
  [string]$OutPath = 'local_signcert.pfx'
)

$val = [Environment]::GetEnvironmentVariable($Base64FileEnv, 'User')
if (-not $val) { Write-Error "Environment variable $Base64FileEnv not found"; exit 1 }
[System.IO.File]::WriteAllBytes($OutPath, [System.Convert]::FromBase64String($val))
Write-Host "Wrote PFX to $OutPath"
Write-Host "You can sign installers locally using signtool.exe"
