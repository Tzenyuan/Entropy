# Builds the game for the browser into the bundle folder.
param([ValidateSet("debug", "release")] [string]$Variant = "release")
. "$PSScriptRoot\defold.ps1"
Set-Location "$PSScriptRoot\.."
& $Java.FullName -cp $Jar.FullName com.dynamo.bob.Bob --platform wasm-web --variant $Variant --bundle-output bundle resolve build bundle
if ($LASTEXITCODE -ne 0) { throw "The build failed. The message above says which file to fix." }
Write-Output "Built. Start the entropy-web preview, or run: python -m http.server 5180 --directory bundle"
