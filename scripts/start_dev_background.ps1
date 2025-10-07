Param()

# Start Vite in a new PowerShell process (detached). Returns PID.
$cmd = 'npx'
$args = @('vite','--host','127.0.0.1','--port','5173')
Write-Output "Starting Vite: $cmd $($args -join ' ')"
if (Get-Command pwsh -ErrorAction SilentlyContinue) {
	$exe = 'pwsh'
} else {
	$exe = 'powershell.exe'
}
$p = Start-Process -FilePath $exe -ArgumentList ('-NoProfile','-WindowStyle','Hidden','-Command', "$cmd $($args -join ' ')") -PassThru -WindowStyle Hidden
Write-Output "Started PID: $($p.Id)"
exit 0
