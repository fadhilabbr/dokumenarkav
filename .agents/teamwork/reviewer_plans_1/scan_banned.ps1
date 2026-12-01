$p1 = 'd:\projects_vsssl\ARKAVIDIA\plans\plan_community_impact_pasarlokal_iter1.md'
$p2 = 'd:\projects_vsssl\ARKAVIDIA\plans\plan_health_wellbeing_pandugula_iter1.md'

$terms = @(
    "100%", "0%", "nol halusinasi", "zero leakage", "zero bias", "zero error",
    "tanpa risiko", "tak tertandingi", "sempurna", "pertama di indonesia",
    "pertama di dunia", "belum pernah ada", "tidak ada kompetitor",
    "dramatis", "luar biasa", "mutakhir", "tear-jerking", "revolusioner"
)

function Scan-File($filePath, $title) {
    Write-Output "=== SCANNING $title ==="
    $lines = Get-Content $filePath
    for ($i = 0; $i -lt $lines.Count; $i++) {
        $line = $lines[$i]
        foreach ($t in $terms) {
            if ($line -match [regex]::Escape($t)) {
                # Ignore the line if it's in Chapter 10.2 explaining the checklist rule itself
                $isChecklistLine = ($line -match "Bebas Klaim Superlatif" -or $line -match "Tidak memuat kata")
                Write-Output ("Line " + ($i+1) + " [" + $t + "] (ChecklistExempt: $isChecklistLine) : " + $line.Trim())
            }
        }
    }
}

Scan-File $p1 "PASARLOKAL"
Scan-File $p2 "PANDUGULA"
