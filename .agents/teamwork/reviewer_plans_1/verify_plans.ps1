$files = @{
    "pasarlokal" = "d:\projects_vsssl\ARKAVIDIA\plans\plan_community_impact_pasarlokal_iter1.md"
    "pandugula"  = "d:\projects_vsssl\ARKAVIDIA\plans\plan_health_wellbeing_pandugula_iter1.md"
}

foreach ($key in $files.Keys) {
    $path = $files[$key]
    Write-Output "=========================================================="
    Write-Output "ANALYSIS FOR: $($key.ToUpper())"
    Write-Output "=========================================================="
    $lines = Get-Content -Path $path
    $raw = Get-Content -Path $path -Raw

    Write-Output "TOTAL LINES: $($lines.Count)"
    
    Write-Output "`n--- CHAPTER HEADINGS (Level 1 & 2) ---"
    for ($i = 0; $i -lt $lines.Count; $i++) {
        if ($lines[$i] -match "^(#{1,2})\s+(.+)$") {
            Write-Output ("Line " + ($i+1) + ": " + $lines[$i])
        }
    }

    Write-Output "`n--- EPISTEMIC TAGS FOUND ---"
    $tagMatches = [regex]::Matches($raw, "\[(TERVERIFIKASI|ASUMSI|TARGET|HIPOTESIS|BELUM DIUJI|SIMULASI)[^\]]*\]")
    Write-Output "Total tag matches: $($tagMatches.Count)"
    $groups = $tagMatches | Group-Object Value | Sort-Object Count -Descending
    foreach ($g in $groups) {
        Write-Output ("  " + $g.Count + "x : " + $g.Name)
    }

    Write-Output "`n--- STATISTIC / PERCENTAGE CHECKS ---"
    $pctMatches = [regex]::Matches($raw, "\b\d+(?:[\.,]\d+)?\s?%")
    Write-Output "Total % occurrences: $($pctMatches.Count)"
    $samplePcts = @()
    foreach ($pm in $pctMatches) {
        $idx = $pm.Index
        $start = [Math]::Max(0, $idx - 30)
        $len = [Math]::Min($raw.Length - $start, 80)
        $snip = $raw.Substring($start, $len) -replace "`r?`n", " "
        # Check if line or vicinity has a tag
        $hasTag = $snip -match "\[(TERVERIFIKASI|ASUMSI|TARGET|HIPOTESIS|BELUM DIUJI|SIMULASI)"
        if (-not $hasTag) {
            $samplePcts += "  Line ~" + ($raw.Substring(0, $idx).Split("`n").Count) + ": " + $snip
        }
    }
    Write-Output "Total % without tag in immediate 80-char window: $($samplePcts.Count)"
    Write-Output "First 10 untagged percentage examples:"
    $samplePcts | Select-Object -First 10 | ForEach-Object { Write-Output $_ }
}
