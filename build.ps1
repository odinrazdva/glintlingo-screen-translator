$ErrorActionPreference="Stop"
Push-Location $PSScriptRoot
try {
 $kits=Join-Path ${env:ProgramFiles(x86)} 'Windows Kits\10\UnionMetadata'
 $metadata=Get-ChildItem "$kits\10.*\Windows.winmd" | Sort-Object {[version]$_.Directory.Name} -Descending | Select-Object -First 1
 if(!$metadata){throw 'Install the Windows 10 or 11 SDK with Windows.winmd.'}
 $f=Join-Path $env:WINDIR 'Microsoft.NET\Framework64\v4.0.30319'
 & "$f\csc.exe" /nologo /win32icon:GlintLingo.ico /optimize+ /codepage:65001 /target:winexe /out:GlintLingo.exe /r:"$($metadata.FullName)" /r:"$f\System.Runtime.WindowsRuntime.dll" /r:"$f\System.Runtime.dll" /r:"$f\System.Runtime.InteropServices.WindowsRuntime.dll" /r:System.Net.Http.dll /r:System.Web.Extensions.dll /r:System.Security.dll GlintLingo.cs
 if($LASTEXITCODE -ne 0){throw 'Compilation failed.'}
} finally {Pop-Location}
