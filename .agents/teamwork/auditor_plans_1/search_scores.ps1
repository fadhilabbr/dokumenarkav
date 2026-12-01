$files = @(
    'd:\projects_vsssl\ARKAVIDIA\plans\plan_community_impact_pasarlokal_iter1.md',
    'd:\projects_vsssl\ARKAVIDIA\plans\plan_health_wellbeing_pandugula_iter1.md',
    'd:\projects_vsssl\ARKAVIDIA\plans\plan_learning_growth_terampilvokasi_iter1.md',
    'd:\projects_vsssl\ARKAVIDIA\plans\plan_inclusive_access_suarawarga_iter1.md'
)

foreach ($f in $files) {
    Write-Host "`n=== File: $(Split-Path $f -Leaf) ==="
    $lines = Get-Content $f -Encoding UTF8
    for ($i=0; $i -lt $lines.Count; $i++) {
        $l = $lines[$i]
        # Look for any score pattern
        if ($l -match '(\b\d{1,3}\s*/\s*100\b|skor\s+\d+|nilai\s+\d+|juara|peringkat)') {
            Write-Host "Line $($i+1): $($l.Trim())"
        }
    }
}
