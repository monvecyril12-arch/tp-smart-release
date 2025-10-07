Param()

# Create artifacts directory
$outDir = Join-Path -Path $PSScriptRoot -ChildPath "..\artifacts"
if (-not (Test-Path $outDir)) { New-Item -ItemType Directory -Path $outDir | Out-Null }

$brandDir = Join-Path -Path $PSScriptRoot -ChildPath "..\public\brand"
if (-not (Test-Path $brandDir)) {
    Write-Error "Brand folder not found: $brandDir"
    exit 1
}

$zipPath = Join-Path -Path $outDir -ChildPath "playstore-assets.zip"

if (Test-Path $zipPath) { Remove-Item $zipPath -Force }

Add-Type -AssemblyName System.IO.Compression.FileSystem
[System.IO.Compression.ZipFile]::CreateFromDirectory($brandDir, $zipPath)

Write-Output "Created ZIP: $zipPath"
