# Associate this PC's checkout with Cursor Cloud Agents (My Machines).
# Run in Windows PowerShell. Keep the window open while you use local agents.

$ErrorActionPreference = "Stop"
$RepoRoot = "C:\Users\panka\projects\go-learning-path"
$WorkerName = "panka-pc"

if (-not (Test-Path $RepoRoot)) {
  Write-Error @"
Checkout not found at $RepoRoot

Clone first:
  git clone https://github.com/vrAxiom/go-learning-path.git `"$RepoRoot`"
  cd `"$RepoRoot`"
  git checkout cursor/go-learning-path-app-2df7
"@
}

Set-Location $RepoRoot

if (-not (Get-Command agent -ErrorAction SilentlyContinue)) {
  Write-Host "Installing Cursor agent CLI..."
  irm 'https://cursor.com/install?win32=true' | iex
}

if (-not (Get-Command agent -ErrorAction SilentlyContinue)) {
  Write-Error "The 'agent' CLI is not on PATH. Close and reopen PowerShell after install, then rerun this script."
}

Write-Host "Starting My Machines worker"
Write-Host "  name: $WorkerName"
Write-Host "  dir:  $RepoRoot"
Write-Host "Keep this process running. Then pick '$WorkerName' in cursor.com/agents."
Write-Host ""

agent worker start --name $WorkerName --worker-dir $RepoRoot
