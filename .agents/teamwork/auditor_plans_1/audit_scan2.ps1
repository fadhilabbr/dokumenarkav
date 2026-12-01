$files = @(
    "d:\projects_vsssl\ARKAVIDIA\plans\plan_community_impact_pasarlokal_iter1.md",
    "d:\projects_vsssl\ARKAVIDIA\plans\plan_health_wellbeing_pandugula_iter1.md",
    "d:\projects_vsssl\ARKAVIDIA\plans\plan_learning_growth_terampilvokasi_iter1.md",
    "d:\projects_vsssl\ARKAVIDIA\plans\plan_inclusive_access_suarawarga_iter1.md"
)

$fakeScoresPatterns = @(
    "\b\d{2,3}\s*/\s*100\b",
    "skor\s+\d+",
    "rekomendasi\s+juara",
    "peringkat\s+\d+",
    "peringkat\s+ke-\d+",
    "juara\s+#?\d+",
    "skor\s+juri",
    "nilai\s+juri"
)

$superlativesPatterns = @(
    "100%",
    "\bzero\b",
    "\bnol\b",
    "pertama di dunia",
    "pertama di indonesia",
    "solusi pertama",
    "belum pernah ada",
    "tidak ada kompetitor",
    "tanpa risiko",
    "tanpa cela",
    "tak tertandingi",
    "sempurna",
    "dramatis",
    "luar biasa",
    "tear-jerking",
    "mutakhir",
    "100%\s+patuh",
    "100%\s+akurat",
    "zero\s+leakage",
    "zero\s+error",
    "zero\s+bias",
    "nol\s+halusinasi"
)

$labels = @("TERVERIFIKASI", "ASUMSI", "TARGET", "HIPOTESIS", "BELUM DIUJI", "SIMULASI")

$out = @()

foreach ($f in $files) {
    $fname = Split-Path $f -Leaf
    $out += "`n" + ("=" * 80)
    $out += "FILE: $fname"
    $out += ("=" * 80)
    
    $content = Get-Content -Path $f -Encoding UTF8
    $out += "Total lines: $($content.Count)"

    # Check 1: Fake Scores
    $out += "`n--- 1. CHECK FOR FAKE SCORES ---"
    $scoreCount = 0
    for ($i = 0; $i -lt $content.Count; $i++) {
        $line = $content[$i]
        $lineNum = $i + 1
        foreach ($p in $fakeScoresPatterns) {
            if ($line -match $p) {
                $out += "Line $lineNum : Matched '$p' -> $($line.Trim())"
                $scoreCount++
            }
        }
    }
    if ($scoreCount -eq 0) {
        $out += "CLEAN: No fake score patterns found."
    }

    # Check 2: Superlatives
    $out += "`n--- 2. CHECK FOR SUPERLATIVES ---"
    $superCount = 0
    for ($i = 0; $i -lt $content.Count; $i++) {
        $line = $content[$i]
        $lineNum = $i + 1
        foreach ($p in $superlativesPatterns) {
            if ($line -match $p) {
                $out += "Line $lineNum : Matched '$p' -> $($line.Trim())"
                $superCount++
            }
        }
    }
    if ($superCount -eq 0) {
        $out += "CLEAN: No superlative patterns found."
    }

    # Check 3: Epistemic Labels
    $out += "`n--- 3. EPISTEMIC LABELS COUNT ---"
    foreach ($lbl in $labels) {
        $c = 0
        $regex = "\[" + $lbl
        for ($i = 0; $i -lt $content.Count; $i++) {
            $line = $content[$i]
            $m = [regex]::Matches($line, $regex)
            $c += $m.Count
        }
        $out += "$lbl : $c"
    }

    # Check 4: Unlabeled Statistics / Numbers Search in Background section
    $out += "`n--- 4. STATISTICAL CLAIMS SCAN IN BAB 2 (Latar Belakang) ---"
    $inBab2 = $false
    for ($i = 0; $i -lt $content.Count; $i++) {
        $line = $content[$i]
        $lineNum = $i + 1
        if ($line -match "^##\s+2\.\s+") {
            $inBab2 = $true
        } elseif ($line -match "^##\s+3\.\s+") {
            $inBab2 = $false
        }
        if ($inBab2) {
            # Check lines with numbers that have % or juta or miliar or triliun or ribu
            if ($line -match "\d+([,\.]\d+)?\s*(%|persen|juta|miliar|triliun|ribu)") {
                $hasLabel = $false
                foreach ($lbl in $labels) {
                    if ($line -match "\[$lbl") { $hasLabel = $true; break }
                }
                # Check if cited (e.g. BPS, Kemenkes, BI, etc.)
                $hasCitation = ($line -match "(BPS|Kemenkes|Kemendikbud|Bank Indonesia|BI|SP2KP|Kemenko|Kemenkop|Riskesdas|IDF|WHO|OJK|BNPB|Litbang|Survei|202\d|201\d)")
                $out += "Line $lineNum : [Label:$hasLabel, Cite:$hasCitation] -> $($line.Trim())"
            }
        }
    }
}

$out | Out-File -FilePath "d:\projects_vsssl\ARKAVIDIA\.agents\teamwork\auditor_plans_1\scan_results.txt" -Encoding UTF8
Write-Host "Done writing scan_results.txt"
