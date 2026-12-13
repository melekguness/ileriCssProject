$ErrorActionPreference = "Stop"
$repo = Split-Path -Parent $PSScriptRoot
$logDir = Join-Path $env:LOCALAPPDATA "ileriCssProject"
New-Item -ItemType Directory -Force -Path $logDir | Out-Null
$log = Join-Path $logDir "metrik-guncelleme.log"

function Write-Log($msg) {
    $line = "{0:yyyy-MM-dd HH:mm:ss}  {1}" -f (Get-Date), $msg
    Add-Content -Path $log -Value $line -Encoding UTF8
    Write-Output $line
}

function Invoke-Git {
    $previous = $ErrorActionPreference
    $ErrorActionPreference = "Continue"
    $out = & git @args 2>&1
    $code = $LASTEXITCODE
    $ErrorActionPreference = $previous
    if ($code -ne 0) { throw "git $($args -join ' ') başarısız: $out" }
    return $out
}

try {
    Set-Location $repo
    $node = (Get-Command node -ErrorAction Stop).Source
    $output = & $node (Join-Path $repo "scripts\update-metrics.mjs") 2>&1
    if ($LASTEXITCODE -ne 0) { throw "update-metrics.mjs başarısız: $output" }
    Write-Log ("update-metrics: " + ($output -join " "))

    $previous = $ErrorActionPreference
    $ErrorActionPreference = "Continue"
    & git diff --quiet HEAD -- "assets/data/metrics.json" 2>&1 | Out-Null
    $unchanged = ($LASTEXITCODE -eq 0)
    $ErrorActionPreference = $previous
    if ($unchanged) {
        Write-Log "metrics.json değişmedi, commit yok."
        exit 0
    }

    Invoke-Git add -- "assets/data/metrics.json" | Out-Null
    Invoke-Git commit -m "metrik verileri avesis üzerinden otomatik güncellendi" -- "assets/data/metrics.json" | Out-Null
    Write-Log "commit atıldı."

    $branch = (Invoke-Git rev-parse --abbrev-ref HEAD).Trim()
    try {
        Invoke-Git pull --rebase --autostash origin $branch | Out-Null
    } catch {
        $ErrorActionPreference = "Continue"
        & git rebase --abort 2>&1 | Out-Null
        $ErrorActionPreference = "Stop"
        throw
    }
    Invoke-Git push origin $branch | Out-Null
    Write-Log "push tamamlandı ($branch)."
}
catch {
    Write-Log ("HATA: " + $_.Exception.Message)
    exit 1
}
