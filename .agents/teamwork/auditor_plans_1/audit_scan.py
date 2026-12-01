import re
import os
import sys

files = [
    r"d:\projects_vsssl\ARKAVIDIA\plans\plan_community_impact_pasarlokal_iter1.md",
    r"d:\projects_vsssl\ARKAVIDIA\plans\plan_health_wellbeing_pandugula_iter1.md",
    r"d:\projects_vsssl\ARKAVIDIA\plans\plan_learning_growth_terampilvokasi_iter1.md",
    r"d:\projects_vsssl\ARKAVIDIA\plans\plan_inclusive_access_suarawarga_iter1.md"
]

patterns = {
    "fake_scores": [
        r"\b\d{2,3}\s*/\s*100\b",
        r"skor\s+\d+",
        r"rekomendasi\s+juara",
        r"peringkat\s+\d+",
        r"peringkat\s+ke-\d+",
        r"juara\s+#?\d+",
        r"skor\s+juri",
        r"nilai\s+juri"
    ],
    "superlatives": [
        r"100%",
        r"\bzero\b",
        r"\bnol\b",
        r"pertama di dunia",
        r"pertama di indonesia",
        r"solusi pertama",
        r"belum pernah ada",
        r"tidak ada kompetitor",
        r"tanpa risiko",
        r"tanpa cela",
        r"tak tertandingi",
        r"sempurna",
        r"dramatis",
        r"luar biasa",
        r"tear-jerking",
        r"mutakhir",
        r"100%\s+patuh",
        r"100%\s+akurat",
        r"zero\s+leakage",
        r"zero\s+error",
        r"zero\s+bias",
        r"nol\s+halusinasi"
    ],
    "on_device_cloud_conflict": [
        r"on-device",
        r"tidak pernah keluar",
        r"never leaves",
        r"zero retention",
        r"lokal di perangkat"
    ],
    "epistemic_labels": [
        r"\[TERVERIFIKASI.*?\]",
        r"\[ASUMSI.*?\]",
        r"\[TARGET.*?\]",
        r"\[HIPOTESIS.*?\]",
        r"\[BELUM DIUJI.*?\]",
        r"\[SIMULASI.*?\]"
    ]
}

for filepath in files:
    filename = os.path.basename(filepath)
    print(f"\n{'='*80}\nFILE: {filename}\n{'='*80}")
    if not os.path.exists(filepath):
        print(f"ERROR: File not found: {filepath}")
        continue
    
    with open(filepath, 'r', encoding='utf-8') as f:
        lines = f.readlines()
    
    print(f"Total lines: {len(lines)}")

    # 1. Fake Scores
    print("\n--- 1. CHECK FOR FAKE SCORES ---")
    score_matches = []
    for idx, line in enumerate(lines, 1):
        for pat in patterns["fake_scores"]:
            for m in re.finditer(pat, line, re.IGNORECASE):
                score_matches.append((idx, pat, m.group(0), line.strip()))
    if score_matches:
        for match in score_matches:
            print(f"Line {match[0]}: Pattern '{match[1]}' matched '{match[2]}' -> {match[3][:100]}")
    else:
        print("CLEAN: No fake score patterns found.")

    # 2. Superlatives
    print("\n--- 2. CHECK FOR SUPERLATIVES ---")
    super_matches = []
    for idx, line in enumerate(lines, 1):
        for pat in patterns["superlatives"]:
            for m in re.finditer(pat, line, re.IGNORECASE):
                super_matches.append((idx, pat, m.group(0), line.strip()))
    if super_matches:
        for match in super_matches:
            print(f"Line {match[0]}: Pattern '{match[1]}' matched '{match[2]}' -> {match[3][:120]}")
    else:
        print("CLEAN: No superlative patterns found.")

    # 3. On-device & Cloud Flow
    print("\n--- 3. CHECK FOR ON-DEVICE / PRIVACY CLAIMS ---")
    privacy_matches = []
    for idx, line in enumerate(lines, 1):
        for pat in patterns["on_device_cloud_conflict"]:
            for m in re.finditer(pat, line, re.IGNORECASE):
                privacy_matches.append((idx, pat, m.group(0), line.strip()))
    if privacy_matches:
        for match in privacy_matches:
            print(f"Line {match[0]}: Pattern '{match[1]}' matched '{match[2]}' -> {match[3][:120]}")
    else:
        print("No on-device / privacy claim patterns found.")

    # 4. Epistemic Labels count
    print("\n--- 4. EPISTEMIC LABELS SUMMARY ---")
    label_counts = {}
    for idx, line in enumerate(lines, 1):
        for pat in patterns["epistemic_labels"]:
            for m in re.finditer(pat, line, re.IGNORECASE):
                tag = re.search(r"\[(TERVERIFIKASI|ASUMSI|TARGET|HIPOTESIS|BELUM DIUJI|SIMULASI)", m.group(0), re.IGNORECASE).group(1).upper()
                label_counts[tag] = label_counts.get(tag, 0) + 1
    print(f"Epistemic label counts: {label_counts}")
