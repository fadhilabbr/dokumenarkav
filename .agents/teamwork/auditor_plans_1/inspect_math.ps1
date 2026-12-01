$files = @(
    'd:\projects_vsssl\ARKAVIDIA\plans\plan_community_impact_pasarlokal_iter1.md',
    'd:\projects_vsssl\ARKAVIDIA\plans\plan_health_wellbeing_pandugula_iter1.md',
    'd:\projects_vsssl\ARKAVIDIA\plans\plan_learning_growth_terampilvokasi_iter1.md',
    'd:\projects_vsssl\ARKAVIDIA\plans\plan_inclusive_access_suarawarga_iter1.md'
)

foreach ($f in $files) {
    Write-Host "`n================================================================================"
    Write-Host "FILE: $(Split-Path $f -Leaf)"
    Write-Host "================================================================================"
    $lines = Get-Content $f -Encoding UTF8
    $inBab6or7 = $false
    for ($i=0; $i -lt $lines.Count; $i++) {
        if ($lines[$i] -match '^##\s+(6|7)\.') { $inBab6or7 = $true }
        elseif ($lines[$i] -match '^##\s+8\.') { $inBab6or7 = $false }
        if ($inBab6or7) {
            $l = $lines[$i]
            if ($l -match '(Total|TOTAL|Margin|COGS|Biaya|Harga|Pendapatan|Laba|\$|Rp|\=)') {
                Write-Host "Line $($i+1): $l"
            }
        }
    }
}
