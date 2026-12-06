<#
.SYNOPSIS
  Creates a local git bundle and timestamped source archive in .local-backups/
  so full git history and file snapshots are preserved locally without external remotes.
#>

param(
  [string]$Label = "snapshot"
)

$ErrorActionPreference = "Stop"

$repoRoot = Split-Path -Parent $PSScriptRoot
Push-Location $repoRoot

try {
  if (-not (Test-Path ".git")) {
    throw "No .git directory found in $repoRoot. Run 'git init' first."
  }

  $backupDir = Join-Path $repoRoot ".local-backups"
  if (-not (Test-Path $backupDir)) {
    New-Item -ItemType Directory -Path $backupDir | Out-Null
  }

  $timestamp = Get-Date -Format "yyyyMMdd-HHmmss"
  $safeLabel = ($Label -replace "[^a-zA-Z0-9_-]", "-")
  $baseName = "hydrology-$timestamp-$safeLabel"

  $bundlePath = Join-Path $backupDir "$baseName.bundle"
  $zipPath = Join-Path $backupDir "$baseName-head.zip"
  $logPath = Join-Path $backupDir "$baseName-history.txt"

  # 1. Full local git bundle (all branches & tags)
  git bundle create $bundlePath --all | Out-Null

  # 2. Clean tracked-file ZIP snapshot of HEAD
  git archive --format=zip --output=$zipPath HEAD

  # 3. Human-readable commit history & tags log
  $history = git log --graph --decorate --stat --all
  $history | Out-File -FilePath $logPath -Encoding utf8

  Write-Host "Local git history backup created successfully:"
  Write-Host "  Git bundle : $bundlePath"
  Write-Host "  HEAD zip   : $zipPath"
  Write-Host "  Commit log : $logPath"
}
finally {
  Pop-Location
}
