# Finds the Defold you downloaded, so the other scripts can use its tools.
# If yours is somewhere else, set the DEFOLD_HOME environment variable.
$DefoldHome = $env:DEFOLD_HOME
if (-not $DefoldHome) { $DefoldHome = "$env:USERPROFILE\Downloads\Defold-x86_64-win32\Defold" }
$Jar = Get-ChildItem "$DefoldHome\packages\defold-*.jar" -ErrorAction SilentlyContinue | Select-Object -First 1
$Java = Get-ChildItem "$DefoldHome\packages\jdk*\bin\java.exe" -ErrorAction SilentlyContinue | Select-Object -First 1
if (-not $Jar -or -not $Java) { throw "Defold was not found in $DefoldHome. Set DEFOLD_HOME to the folder that contains Defold.exe." }
