import os
import re

root = r"d:\projects_vsssl\ARKAVIDIA"
md_files = [os.path.join(root, f) for f in os.listdir(root) if f.endswith(".md")]

prohibited_patterns = [
    r"\bTODO\b",
    r"\bTBD\b",
    r"\bFIXME\b",
    r"\blorem\s+ipsum\b",
    r"\bplaceholder\b",
    r"\bcoming\s+soon\b",
    r"\bakan\s+diisi\b",
    r"\bbelum\s+ditentukan\b",
    r"\bdummy\b"
]

print("=== SCANNING FOR FACADES, PLACEHOLDERS & PROHIBITED STRINGS ===")
violations = 0
for f in sorted(md_files):
    fname = os.path.basename(f)
    with open(f, "r", encoding="utf-8") as fp:
        content = fp.read()
    
    # Check prohibited patterns
    for pat in prohibited_patterns:
        matches = list(re.finditer(pat, content, re.IGNORECASE))
        if matches:
            for m in matches:
                line_no = content[:m.start()].count("\n") + 1
                line = content.splitlines()[line_no - 1]
                print(f"[PROHIBITED PATTERN] {fname}:{line_no}: '{line.strip()}' matches {pat}")
                violations += 1

    # Check unclosed code fences
    fences = [l for l in content.splitlines() if l.strip().startswith("```")]
    if len(fences) % 2 != 0:
        print(f"[UNCLOSED FENCE] {fname} has odd number of code fences ({len(fences)})")
        violations += 1

    # Check unchecked task boxes
    unchecked = re.findall(r"-\s*\[\s*\]", content)
    if unchecked:
        print(f"[UNCHECKED BOX] {fname} has {len(unchecked)} unchecked task boxes")
        violations += 1

if violations == 0:
    print("RESULT: ALL 7 DELIVERABLE FILES ARE 100% CLEAN OF PLACEHOLDERS, UNCLOSED FENCES, AND UNCHECKED BOXES.")
else:
    print(f"RESULT: TOTAL VIOLATIONS FOUND: {violations}")
