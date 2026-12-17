# Keep the legacy preview URL in sync with the current sharing artwork.
$ErrorActionPreference = 'Stop'
Push-Location (Join-Path $PSScriptRoot '..')
try {
    node -e "require('sharp')('public/four-front-lab-workstation.jpg').png({compressionLevel:9}).toFile('public/og-image.png')"
    if ($LASTEXITCODE -ne 0) { throw 'Failed to create the legacy preview' }
} finally {
    Pop-Location
}
