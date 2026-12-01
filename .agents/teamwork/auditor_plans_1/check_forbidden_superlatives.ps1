$files = @(
    'd:\projects_vsssl\ARKAVIDIA\plans\plan_community_impact_pasarlokal_iter1.md',
    'd:\projects_vsssl\ARKAVIDIA\plans\plan_health_wellbeing_pandugula_iter1.md',
    'd:\projects_vsssl\ARKAVIDIA\plans\plan_learning_growth_terampilvokasi_iter1.md',
    'd:\projects_vsssl\ARKAVIDIA\plans\plan_inclusive_access_suarawarga_iter1.md'
)

$targetWords = @('sempurna', 'tak tertandingi', 'pertama di', 'solusi pertama', 'tanpa risiko', 'zero leakage', 'nol halusinasi', 'zero error', 'zero bias')

foreach ($f in $files) {
    Write-Host "`n=== File: $(Split-Path $f -Leaf) ==="
    $lines = Get-Content $f -Encoding UTF8
    for ($i=0; $i -lt $lines.Count; $i++) {
        $l = $lines[$i]
        foreach ($w in $targetWords) {
            if ($l -match $w) {
                Write-Host "Line $($i+1) [$w]: $($l.Trim())"
            }
        }
    }
}
