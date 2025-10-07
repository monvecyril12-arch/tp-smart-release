# Wrapper to call publish_artifacts.ps1 with properly escaped filenames
$nsisPath = Join-Path $PSScriptRoot "..\src-tauri\target\release\bundle\nsis\TP Smart_1.0.0_x64-setup.exe"
$msiPath = Join-Path $PSScriptRoot "..\src-tauri\target\release\bundle\msi\TP Smart_1.0.0_x64_en-US.msi"
$files = @($nsisPath, $msiPath)
$scriptPath = Join-Path $PSScriptRoot "publish_artifacts.ps1"
if (-not (Test-Path $scriptPath)) { Write-Host "publish_artifacts.ps1 not found at $scriptPath"; exit 1 }
& $scriptPath -Tag "v1.0.0" -Files $files -Repo "your-owner/your-repo"
