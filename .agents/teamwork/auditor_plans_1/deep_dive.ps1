# Deep dive script to check details for all 4 proposals
$files = @(
    'd:\projects_vsssl\ARKAVIDIA\plans\plan_community_impact_pasarlokal_iter1.md',
    'd:\projects_vsssl\ARKAVIDIA\plans\plan_health_wellbeing_pandugula_iter1.md',
    'd:\projects_vsssl\ARKAVIDIA\plans\plan_learning_growth_terampilvokasi_iter1.md',
    'd:\projects_vsssl\ARKAVIDIA\plans\plan_inclusive_access_suarawarga_iter1.md'
)

foreach ($f in $files) {
    $fname = Split-Path $f -Leaf
    Write-Host "`n`n================================================================================"
    Write-Host "INSPECTING: $fname"
    Write-Host "================================================================================"

    $content = Get-Content $f -Encoding UTF8

    # 1. Check for any judge score / ranking
    Write-Host "--- 1. Check for judge scores / ranks ---"
    for ($i=0; $i -lt $content.Count; $i++) {
        $l = $content[$i]
        if ($l -match '\b(\d{2,3}/100|skor\s+\d+|juara|peringkat|peringkat\s+ke-\d+)\b' -and $i -lt ($content.Count - 40)) {
            Write-Host "Line $($i+1): $l"
        }
    }

    # 2. Check for sensory / camera claims
    Write-Host "`n--- 2. Sensory / Camera / Sensor physics claims ---"
    for ($i=0; $i -lt $content.Count; $i++) {
        $l = $content[$i]
        if ($l -match '(kamera|sensor|citra|foto|video|suhu|bakteri|kimia|glukosa|kandungan|spektro|mikro|antiseptik|darah|asam|busuk|cacat|retak)') {
            # sample lines
            if ($l -match '(deteksi|ukur|analisis|grading|pindai|identifikasi)') {
                Write-Host "Line $($i+1): $l"
            }
        }
    }

    # 3. Check for on-device vs cloud data flow
    Write-Host "`n--- 3. On-device vs Cloud data flow ---"
    for ($i=0; $i -lt $content.Count; $i++) {
        $l = $content[$i]
        if ($l -match '(on-device|tidak pernah|keluar perangkat|perangkat pengguna|server|cloud|api|whisper|groq|gemini|openai|transmisi|redaksi|stt|tts)') {
            if ($l -match '(on-device|tidak pernah keluar|zero retention|zero-cloud|lokal)') {
                Write-Host "Line $($i+1): $l"
            }
        }
    }

    # 4. Check 24-hour hackathon scope separation
    Write-Host "`n--- 4. 24h Hackathon Scope Separation ---"
    $inSec8 = $false
    for ($i=0; $i -lt $content.Count; $i++) {
        $l = $content[$i]
        if ($l -match '^##\s+8\.\s+Pembagian Cakupan') { $inSec8 = $true }
        elseif ($l -match '^##\s+9\.') { $inSec8 = $false }
        if ($inSec8) {
            if ($l -match '(\||\b(Live|Simulasi|Cached|Roadmap|Mock|Demo)\b)') {
                Write-Host "Line $($i+1): $l"
            }
        }
    }
}
