import re
import os

files = {
    "pasarlokal": r"d:\projects_vsssl\ARKAVIDIA\plans\plan_community_impact_pasarlokal_iter1.md",
    "pandugula": r"d:\projects_vsssl\ARKAVIDIA\plans\plan_health_wellbeing_pandugula_iter1.md"
}

tags = ["[TERVERIFIKASI]", "[ASUMSI]", "[TARGET]", "[HIPOTESIS]", "[BELUM DIUJI]", "[SIMULASI]"]
banned_phrases = [
    r"9[0-9]/100", r"juara", r"peringkat\s+1", r"100%", r"0%", r"nol\s+halusinasi",
    r"zero\s+leakage", r"zero\s+bias", r"zero\s+error", r"tanpa\s+risiko",
    r"tak\s+tertandingi", r"sempurna", r"pertama\s+di\s+indonesia", r"pertama\s+di\s+dunia",
    r"belum\s+pernah\s+ada", r"tidak\s+ada\s+kompetitor", r"dramatis", r"luar\s+biasa",
    r"mutakhir", r"tear-jerking"
]

for name, path in files.items():
    print(f"================== {name.upper()} ==================")
    if not os.path.exists(path):
        print(f"File not found: {path}")
        continue
    with open(path, "r", encoding="utf-8") as f:
        lines = f.readlines()
        content = "".join(lines)
    
    print(f"Total lines: {len(lines)}")
    print(f"Total characters: {len(content)}")
    
    # Check headers / chapters
    headers = [line.strip() for line in lines if line.startswith("#")]
    print("\nHeaders (first 25):")
    for h in headers[:25]:
        print("  ", h)
    
    # Tag counts
    print("\nEpistemic Tag Frequencies:")
    for t in tags:
        cnt = content.count(t)
        print(f"  {t}: {cnt}")
        
    # Search for banned phrases
    print("\nBanned Phrase Checks:")
    found_banned = False
    for pat in banned_phrases:
        matches = list(re.finditer(pat, content, re.IGNORECASE))
        if matches:
            found_banned = True
            print(f"  [MATCH] Pattern '{pat}': {len(matches)} occurrences")
            for m in matches[:5]:
                # find line number
                line_no = content[:m.start()].count("\n") + 1
                # snippet
                start = max(0, m.start() - 40)
                end = min(len(content), m.end() + 40)
                snip = content[start:end].replace("\n", " ")
                print(f"    Line {line_no}: ...{snip}...")
    if not found_banned:
        print("  No banned phrases found by regex!")
    print("\n")
