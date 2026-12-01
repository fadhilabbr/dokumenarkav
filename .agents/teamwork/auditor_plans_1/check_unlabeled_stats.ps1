$files = @(
    'd:\projects_vsssl\ARKAVIDIA\plans\plan_community_impact_pasarlokal_iter1.md',
    'd:\projects_vsssl\ARKAVIDIA\plans\plan_health_wellbeing_pandugula_iter1.md',
    'd:\projects_vsssl\ARKAVIDIA\plans\plan_learning_growth_terampilvokasi_iter1.md',
    'd:\projects_vsssl\ARKAVIDIA\plans\plan_inclusive_access_suarawarga_iter1.md'
)

$labels = @("TERVERIFIKASI", "ASUMSI", "TARGET", "HIPOTESIS", "BELUM DIUJI", "SIMULASI")

foreach ($f in $files) {
    Write-Host "`n================================================================================"
    Write-Host "FILE: $(Split-Path $f -Leaf)"
    Write-Host "================================================================================"
    $lines = Get-Content $f -Encoding UTF8
    
    # Check lines with numbers that express prevalence, statistics, rates, percentages
    for ($i=0; $i -lt $lines.Count; $i++) {
        $l = $lines[$i]
        $lineNum = $i + 1

        # Skip code blocks, markdown tables header, checklist lines, toc
        if ($l -match '^(```|\|---|#|assert|\s*def|\s*class|\s*description=|\s*-\s*\[[ x]\])') { continue }

        # Check for stats pattern: e.g., \d+% or \d+ persen or \d+ juta or \d+ ribu jiwa or prevalence
        if ($l -match '\b\d+([,\.]\d+)?\s*(%|persen|juta|miliar|triliun)') {
            # Check if this line or the immediate context has an epistemic label
            $hasLabel = $false
            foreach ($lbl in $labels) {
                if ($l -match "\[$lbl") {
                    $hasLabel = $true
                    break
                }
            }
            if (-not $hasLabel) {
                Write-Host "Line $lineNum [NO_LABEL]: $($l.Trim())"
            }
        }
    }
}
