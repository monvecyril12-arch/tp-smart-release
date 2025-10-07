Param()

$outDir = Join-Path $PSScriptRoot "..\artifacts" | Resolve-Path
if (-not (Test-Path $outDir)) { New-Item -ItemType Directory -Path $outDir | Out-Null }

$zipPath = Join-Path $outDir "dev-snapshot.zip"
if (Test-Path $zipPath) { Remove-Item $zipPath -Force }

Add-Type -AssemblyName System.IO.Compression.FileSystem

# Create a temp folder
$tmp = Join-Path $outDir "tmp_snapshot"
if (Test-Path $tmp) { Remove-Item $tmp -Recurse -Force }
New-Item -ItemType Directory -Path $tmp | Out-Null

# Copy desired folders
Copy-Item -Path (Join-Path $PSScriptRoot "..\public\brand") -Destination $tmp -Recurse
if (Test-Path (Join-Path $PSScriptRoot "..\docs")) { Copy-Item -Path (Join-Path $PSScriptRoot "..\docs") -Destination $tmp -Recurse }
Copy-Item -Path (Join-Path $PSScriptRoot "..\README_DEV.md") -Destination $tmp
if (Test-Path (Join-Path $outDir "playstore-assets.zip")) { Copy-Item -Path (Join-Path $outDir "playstore-assets.zip") -Destination $tmp }

[System.IO.Compression.ZipFile]::CreateFromDirectory($tmp, $zipPath)
Remove-Item $tmp -Recurse -Force
Write-Output "Created $zipPath"
