# Generates ./src/vids.json: a JSON array of public video URLs (e.g. /vids/<file>.mp4)
# based on the contents of ./public/vids.

$ErrorActionPreference = "Stop"

$root = $PSScriptRoot
$vidsDir = Join-Path $root "public\vids"
$outFile = Join-Path $root "src\vids.json"

$urls = Get-ChildItem -Path $vidsDir -File |
    Sort-Object Name |
    ForEach-Object { "/vids/$($_.Name)" }

$urls | ConvertTo-Json | Set-Content -Path $outFile -Encoding utf8

Write-Host "Wrote $($urls.Count) video URL(s) to $outFile"
