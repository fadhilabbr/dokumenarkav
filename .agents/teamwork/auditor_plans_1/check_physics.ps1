$files = @(
    'd:\projects_vsssl\ARKAVIDIA\plans\plan_community_impact_pasarlokal_iter1.md',
    'd:\projects_vsssl\ARKAVIDIA\plans\plan_health_wellbeing_pandugula_iter1.md',
    'd:\projects_vsssl\ARKAVIDIA\plans\plan_learning_growth_terampilvokasi_iter1.md',
    'd:\projects_vsssl\ARKAVIDIA\plans\plan_inclusive_access_suarawarga_iter1.md'
)

$physicsKeywords = @('spektro', 'non-invasif', 'bakteri', 'mikroba', 'kandungan kimia', 'suhu tubuh', 'detak jantung', 'ultrasonik', 'gelombang', 'darah')

foreach ($f in $files) {
    Write-Host "`n=== File: $(Split-Path $f -Leaf) ==="
    $lines = Get-Content $f -Encoding UTF8
    for ($i=0; $i -lt $lines.Count; $i++) {
        $l = $lines[$i]
        foreach ($k in $physicsKeywords) {
            if ($l -match $k) {
                Write-Host "Line $($i+1) [$k]: $($l.Trim())"
            }
        }
    }
}
