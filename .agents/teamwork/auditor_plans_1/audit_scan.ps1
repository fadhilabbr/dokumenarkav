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
    "nilai\s+juri",
    "skor\s+9[0-9]"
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

$privacyPatterns = @(
    "on-device",
    "tidak pernah keluar",
    "never leaves",
    "zero retention",
    "lokal di perangkat"
)

$epistemicPatterns = @(
    "\[TERVERIFIKASI[^\]]*\]",
    "\[ASUMSI[^\]]*\]",
    "\[TARGET[^\]]*\]",
    "\[HIPOTESIS[^\]]*\]",
    "\[BELUM DIUJI[^\]]*\]",
    "\[SIMULASI[^\]]*\]"
)

foreach ($f in $files) {
    $fname = Split-Path $f -Leaf
    Write-Host "`n================================================================================"
    Write-Host "FILE: $fname"
    Write-Host "================================================================================"
    
    $content = Get-Content -Path $f -Encoding UTF8
    Write-Host "Total lines: $($content.Count)"

    # Check 1: Fake Scores
    Write-Host "`n--- 1. CHECK FOR FAKE SCORES ---"
    $foundScores = 0
    for ($i = 0; $i -lt $content.Count; $i++) {
        $line = $content[$i]
        $lineNum = $i + 1
        foreach ($p in $fakeScoresPatterns) {
            if ($line -match $p) {
                Write-Host "Line $lineNum : Matched '$p' -> $($line.Trim())"
                $foundScores++
            }
        }
    }
    if ($foundScores -eq 0) {
        Write-Host "CLEAN: No fake score patterns found."
    }

    # Check 2: Superlatives
    Write-Host "`n--- 2. CHECK FOR SUPERLATIVES ---"
    $foundSuper = 0
    for ($i = 0; $i -lt $content.Count; $i++) {
        $line = $content[$i]
        $lineNum = $i + 1
        foreach ($p in $superlativesPatterns) {
            if ($line -match $p) {
                Write-Host "Line $lineNum : Matched '$p' -> $($line.Trim())"
                $foundSuper++
            }
        }
    }
    if ($foundSuper -eq 0) {
        Write-Host "CLEAN: No superlative patterns found."
    }

    # Check 3: Privacy & On-device
    Write-Host "`n--- 3. CHECK FOR ON-DEVICE & PRIVACY ---"
    $foundPriv = 0
    for ($i = 0; $i -lt $content.Count; $i++) {
        $line = $content[$i]
        $lineNum = $i + 1
        foreach ($p in $privacyPatterns) {
            if ($line -match $p) {
                Write-Host "Line $lineNum : Matched '$p' -> $($line.Trim())"
                $foundPriv++
            }
        }
    }

    # Check 4: Epistemic Labels Count
    Write-Host "`n--- 4. EPISTEMIC LABELS COUNT ---"
    $counts = @{
        "TERVERIFIKASI" = 0
        "ASUMSI" = 0
        "TARGET" = 0
        "HIPOTESIS" = 0
        "BELUM DIUJI" = 0
        "SIMULASI" = 0
    }
    for ($i = 0; $i -lt $content.Count; $i++) {
        $line = $content[$i]
        foreach ($k in $counts.Keys) {
            $regex = "\[$k"
            $matches = [regex]::Matches($line, $regex)
            $counts[$k] += $matches.Count
        }
    }
    foreach ($k in $counts.Keys) {
        Write-Host "$k : $($counts[$k])"
    }
}
