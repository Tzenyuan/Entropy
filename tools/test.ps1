# Runs the checks that don't need graphics, using the Lua that comes with Defold.
. "$PSScriptRoot\defold.ps1"
Set-Location "$PSScriptRoot\.."
$Lua = "$env:TEMP\entropy-lua\luajit.exe"
if (-not (Test-Path $Lua)) {
    New-Item -ItemType Directory -Force (Split-Path $Lua) | Out-Null
    Add-Type -AssemblyName System.IO.Compression.FileSystem
    $Zip = [IO.Compression.ZipFile]::OpenRead($Jar.FullName)
    $Entry = $Zip.Entries | Where-Object { $_.FullName -match 'x86_64-win32/.*luajit.*\.exe$' } | Select-Object -First 1
    if (-not $Entry) { $Zip.Dispose(); throw "No Lua was found inside Defold." }
    [IO.Compression.ZipFileExtensions]::ExtractToFile($Entry, $Lua, $true)
    $Zip.Dispose()
}
$Failed = 0
Get-ChildItem tests\test_*.lua | ForEach-Object { & $Lua $_.FullName; if ($LASTEXITCODE -ne 0) { $Failed++ } }
if ($Failed) { throw "$Failed test file(s) failed." }
