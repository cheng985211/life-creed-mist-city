$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$out = Join-Path $root "generated"
New-Item -ItemType Directory -Force -Path $out | Out-Null

npx -y sculta-3d eval --strict --scene --out (Join-Path $out "smoke_harbor_kit.glb") --render (Join-Path $out "smoke_harbor_kit.png") --draw (Join-Path $out "smoke_harbor_kit.svg") (Join-Path $root "smoke_harbor_kit.sculta")

Write-Host "Sculta asset kit written to $out"
