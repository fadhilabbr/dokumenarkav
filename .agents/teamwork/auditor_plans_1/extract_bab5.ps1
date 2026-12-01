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
    $inBab5 = $false
    for ($i=0; $i -lt $lines.Count; $i++) {
        if ($lines[$i] -match '^##\s+5\.') { $inBab5 = $true }
        elseif ($lines[$i] -match '^##\s+6\.') { $inBab5 = $false }
        if ($inBab5) {
            Write-Host $lines[$i]
        }
    }
}
