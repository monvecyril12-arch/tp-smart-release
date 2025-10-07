<#
PowerShell helper to publish build artifacts to GitHub Releases using gh (GitHub CLI).
Usage:
  .\publish_artifacts.ps1 -Tag "v1.0.0" -Files @("src-tauri\target\release\bundle\nsis\TP Smart_1.0.0_x64-setup.exe","src-tauri\target\release\bundle\msi\TP Smart_1.0.0_x64_en-US.msi")
#>
param(
  [string]$Tag = "v1.0.0",
  [string[]]$Files = @(),
  [string]$Repo = ""
  ,[string]$GHToken = ""
)

# Determine gh executable path
$ghPath = "gh"
if (-not (Get-Command gh -ErrorAction SilentlyContinue)) {
  $possible = @("C:\\Program Files\\GitHub CLI\\gh.exe","C:\\Users\\$env:USERNAME\\AppData\\Local\\Programs\\GitHub CLI\\gh.exe")
  $found = $possible | Where-Object { Test-Path $_ } | Select-Object -First 1
  if ($found) {
    Write-Host "gh not in PATH but found at $found. Using absolute path." -ForegroundColor Green
    $ghPath = $found
  } else {
    Write-Host "gh (GitHub CLI) not found. Please install from https://cli.github.com/ or upload artifacts manually." -ForegroundColor Yellow
    exit 1
  }
}

if ($GHToken -ne "") {
  Write-Host "Using provided GH token for authentication." -ForegroundColor Green
  $env:GH_TOKEN = $GHToken
}
if ($Repo -ne "") {
  $repo = $Repo
} else {
  # Create release if not exists - try to detect local repo
  $repo = (gh repo view --json nameWithOwner -q .nameWithOwner) 2>$null
  if (-not $repo) { Write-Host "Not in a git repo and no -Repo provided. Provide owner/repo using -Repo 'owner/name'" -ForegroundColor Red; exit 1 }
}

 $exists = & $ghPath 'release' 'view' $Tag 2>$null
 if ($LASTEXITCODE -ne 0) {
  & $ghPath 'release' 'create' $Tag --title "$Tag" --notes "Release $Tag from automation"
 } else {
  Write-Host "Release $Tag already exists, uploading assets." -ForegroundColor Green
 }

foreach ($f in $Files) {
  if (Test-Path $f) {
  Write-Host "Uploading $f..."
  & $ghPath 'release' 'upload' $Tag '--clobber' '--repo' $repo $f
  } else {
    Write-Host "File not found: $f" -ForegroundColor Yellow
  }
}

Write-Host "Done." -ForegroundColor Green
