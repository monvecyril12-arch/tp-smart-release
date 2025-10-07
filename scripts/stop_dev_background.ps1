Param()

# Stop process owning port 5173 (if any)
$conn = Get-NetTCPConnection -LocalPort 5173 -ErrorAction SilentlyContinue
if ($conn) {
  $pids = $conn | Select-Object -ExpandProperty OwningProcess -Unique
  foreach ($thepid in $pids) {
    try { Stop-Process -Id $thepid -Force -ErrorAction Stop; Write-Output "Stopped PID $thepid" } catch { Write-Output "Failed to stop PID $thepid : $_" }
  }
} else { Write-Output "No process listening on 5173" }
