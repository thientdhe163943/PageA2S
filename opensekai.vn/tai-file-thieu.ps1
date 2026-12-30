# Tai cac file HTTrack bo sot. Chay: powershell -ExecutionPolicy Bypass -File tai-file-thieu.ps1
$files = 'assets/flags/vi.svg','assets/flags/en.svg','assets/flags/ja.svg',
  'assets/locales/en.json','assets/locales/ja.json',
  'brand/open-sekai-emblem.png'
foreach ($f in $files) {
  $out = Join-Path "$PSScriptRoot\public" $f
  New-Item -ItemType Directory -Force (Split-Path $out) | Out-Null
  try { Invoke-WebRequest "https://opensekai.vn/$f" -OutFile $out -UseBasicParsing -ErrorAction Stop; "OK   $f" }
  catch { "LOI  $f - $($_.Exception.Message)" }
}
