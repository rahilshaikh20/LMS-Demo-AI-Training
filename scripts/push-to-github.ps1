# Push LMS-Demo-with-AI to GitHub
# Run from repo root after: gh auth login

$ErrorActionPreference = 'Stop'
$env:Path = [System.Environment]::GetEnvironmentVariable('Path', 'Machine') + ';' + [System.Environment]::GetEnvironmentVariable('Path', 'User')

Set-Location $PSScriptRoot\..

gh auth status | Out-Null
if ($LASTEXITCODE -ne 0) {
  Write-Host 'Not logged in. Run: gh auth login'
  exit 1
}

$repo = 'LMS-Demo-with-AI'
$exists = gh repo view $repo 2>$null
if ($LASTEXITCODE -ne 0) {
  gh repo create $repo --public --description 'AI Skills 4 You LMS Portal demo with React, MySQL, and Cursor AI rules/skills.'
}

if (-not (git remote get-url origin 2>$null)) {
  $user = gh api user -q .login
  git remote add origin "https://github.com/$user/$repo.git"
}

git push -u origin main
Write-Host "Done: https://github.com/$(gh api user -q .login)/$repo"
