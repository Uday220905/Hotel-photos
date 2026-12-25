# Updates photos/manifest.js automatically from the 5 photo folders.
# Preserves original photo files untouched and records landscape/portrait orientation
# so galleries never awkwardly crop portrait photographs.

$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$photosDir = Join-Path $root "photos"
$categories = @("standard", "premium", "family", "deluxe", "property")
$extensions = @(".jpg", ".jpeg", ".png", ".webp", ".avif")

$sb = [System.Text.StringBuilder]::new()
[void]$sb.AppendLine("/**")
[void]$sb.AppendLine(" * Auto-generated Photo Manifest")
[void]$sb.AppendLine(" * Replace files in photos/<category>/ or add/remove files and run Update-Photos.bat.")
[void]$sb.AppendLine(" */")
[void]$sb.AppendLine("window.PHOTO_MANIFEST = {")

for ($c = 0; $c -lt $categories.Count; $c++) {
  $cat = $categories[$c]
  $folder = Join-Path $photosDir $cat
  if (-not (Test-Path $folder)) {
    New-Item -ItemType Directory -Path $folder -Force | Out-Null
  }

  $files = Get-ChildItem -Path $folder -File |
    Where-Object { $extensions -contains $_.Extension.ToLower() } |
    Sort-Object Name

  [void]$sb.AppendLine("  $cat`: [")
  for ($i = 0; $i -lt $files.Count; $i++) {
    $file = $files[$i].Name
    $raw = [System.IO.Path]::GetFileNameWithoutExtension($file)
    $raw = $raw -replace '^\d+[-_\s]*', ''
    $raw = $raw -replace '[-_]+', ' '
    $raw = $raw.Trim()
    if ([string]::IsNullOrWhiteSpace($raw)) {
      $caption = "Photograph $($i + 1)"
    } else {
      $caption = (Get-Culture).TextInfo.ToTitleCase($raw.ToLower())
    }

    $orientation = "landscape"
    try {
      $img = [System.Drawing.Image]::FromFile($files[$i].FullName)
      if ($img.Height -gt $img.Width) { $orientation = "portrait" }
      $img.Dispose()
    } catch { }

    $escapedFile = $file.Replace('\', '\\').Replace('"', '\"')
    $escapedCaption = $caption.Replace('\', '\\').Replace('"', '\"')
    $comma = if ($i -lt $files.Count - 1) { "," } else { "" }
    [void]$sb.AppendLine("    { file: `"$escapedFile`", caption: `"$escapedCaption`", orientation: `"$orientation`" }$comma")
  }
  $catComma = if ($c -lt $categories.Count - 1) { "," } else { "" }
  [void]$sb.AppendLine("  ]$catComma")
}

[void]$sb.AppendLine("};")

$manifestPath = Join-Path $photosDir "manifest.js"
[System.IO.File]::WriteAllText($manifestPath, $sb.ToString(), [System.Text.UTF8Encoding]::new($false))
Write-Host "Updated photos/manifest.js successfully." -ForegroundColor Green
