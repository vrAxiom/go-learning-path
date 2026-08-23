# Clone or update the repo at the local Windows path used on this PC.

$ErrorActionPreference = "Stop"
$RepoRoot = "C:\Users\panka\projects\go-learning-path"
$Remote = "https://github.com/vrAxiom/go-learning-path.git"
$Branch = "cursor/go-learning-path-app-2df7"

New-Item -ItemType Directory -Force -Path (Split-Path $RepoRoot) | Out-Null

if (-not (Test-Path (Join-Path $RepoRoot ".git"))) {
  git clone $Remote $RepoRoot
}

Set-Location $RepoRoot
git fetch origin
git checkout $Branch
git pull --ff-only origin $Branch

Write-Host ""
Write-Host "Repo is ready at $RepoRoot"
Write-Host "Next:"
Write-Host "  1. Open that folder in Cursor Desktop"
Write-Host "  2. Run:  .\scripts\start-local-worker.ps1"
Write-Host "  3. Run:  .\serve.cmd   then open http://localhost:8080"
