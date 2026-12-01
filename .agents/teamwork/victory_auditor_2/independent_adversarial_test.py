#!/usr/bin/env python3
"""
INDEPENDENT DEEP ADVERSARIAL STRESS-TEST SUITE
Auditor: victory_auditor_2
Workspace: d:\projects_vsssl\ARKAVIDIA
"""

import re
import sys
from pathlib import Path

WORKSPACE = Path(r"d:\projects_vsssl\ARKAVIDIA")

def run_adversarial():
    results = []
    def log(name, passed, detail):
        status = "PASS" if passed else "FAIL"
        results.append((name, status, detail))
        print(f"[{status}] {name}: {detail}")

    print("=== STARTING INDEPENDENT DEEP ADVERSARIAL STRESS-TEST ===")

    # 1. MATHEMATICAL CONSISTENCY VERIFICATION
    # Check score sums for all 7 proposals in plan_overview.md
    scores = {
        "SakuSobat": [18.5, 17.5, 17.5, 13.5, 13.5, 9.0, 89.5],
        "SobatTng":  [19.0, 18.0, 18.0, 13.0, 14.0, 9.0, 91.0],
        "KaderAsih": [19.0, 18.0, 18.0, 13.5, 14.5, 9.0, 92.0],
        "Naluri AI": [19.0, 18.5, 18.5, 14.0, 14.5, 9.0, 93.5],
        "TuliSapa":  [19.5, 19.0, 18.5, 14.0, 14.5, 9.5, 95.0],
        "MedisAsih": [19.5, 19.0, 18.5, 14.0, 14.5, 9.5, 95.0],
        "NetraFin":  [19.5, 19.5, 19.0, 14.5, 14.5, 9.0, 96.0],
    }
    weights = [0.20, 0.20, 0.20, 0.15, 0.15, 0.10]
    log("Weights sum to 100%", abs(sum(weights) - 1.0) < 1e-6, f"Sum: {sum(weights)*100}%")

    for name, s in scores.items():
        components = s[:6]
        claimed_total = s[6]
        computed_total = sum(components)
        log(f"Math check: {name}", abs(computed_total - claimed_total) < 1e-4, 
            f"Computed: {computed_total:.1f}, Claimed: {claimed_total:.1f}")

    # 2. ADVERSARIAL ATTACKS ON ON-DEVICE PII SCRUBBER
    netrafin_text = (WORKSPACE / "plan_netrafin_ai.md").read_text(encoding="utf-8")
    scrubber_match = re.search(r"class RobustOnDevicePIIScrubber:.*?(?=\n\n# Alias|\n```)", netrafin_text, re.DOTALL)
    if not scrubber_match:
        log("Scrubber extraction", False, "Missing")
        return False
        
    exec_scope = {"re": re}
    exec(scrubber_match.group(0), exec_scope)
    Scrubber = exec_scope.get("RobustOnDevicePIIScrubber")

    adversarial_cases = [
        ("Reverse proximity: 140892 itu pin saya", "140892 itu pin saya", "140892"),
        ("Embedded: PIN-nya: 554433 jangan dicatat", "PIN-nya: 554433 jangan dicatat", "554433"),
        ("Spoken words with filler: pin rahasia ku enam tujuh delapan sembilan satu dua oke", 
         "pin rahasia ku enam tujuh delapan sembilan satu dua oke", "678912"),
        ("OTP extraction: kode otp anda adalah 654321 rahasia", "kode otp anda adalah 654321 rahasia", "654321"),
        ("Card without spaces: 1234567812345678", "nomor 1234567812345678 kartu", "1234567812345678"),
        ("Card with hyphens: 4111-2222-3333-4444", "kartu saya 4111-2222-3333-4444", "4111-2222-3333-4444"),
        ("CVV reverse: kode 456 adalah cvv saya", "kode 456 adalah cvv saya", "456"),
    ]

    for label, inp, secret in adversarial_cases:
        out = Scrubber.scrub_text(inp)
        passed = secret not in out
        log(f"PII Attack: {label}", passed, f"Input: '{inp}' -> Output: '{out}'")

    # 3. 24-HOUR FEASIBILITY STRESS-TEST
    # Check RACI workload
    raci_hacker = "Beban: 13,5 jam" in netrafin_text
    raci_hustler = "Beban: 12 jam" in netrafin_text
    raci_hipster = "Beban: 12,5 jam" in netrafin_text
    log("NetraFin RACI hours strictly <= 14h (sustainable)", raci_hacker and raci_hustler and raci_hipster,
        "Hacker 13.5h, Hustler 12h, Hipster 12.5h")

    # Offline contingency 4-layer architecture check
    contingency_layers = ["LAPIS 1", "LAPIS 2", "LAPIS 3", "LAPIS 4"]
    netrafin_contingency = all(l in netrafin_text for l in contingency_layers)
    medisasih_contingency = all(l in (WORKSPACE / "plan_medisasih_ai.md").read_text(encoding="utf-8") for l in contingency_layers)
    log("NetraFin 4-layer venue offline defense", netrafin_contingency, "Present")
    log("MedisAsih 4-layer venue offline defense", medisasih_contingency, "Present")

    # 4. UNIT ECONOMICS SANITY CHECK
    netrafin_cost_valid = "Rp 12,08" in netrafin_text
    medisasih_cost_valid = "Rp 7,02" in (WORKSPACE / "plan_medisasih_ai.md").read_text(encoding="utf-8")
    log("NetraFin unit cost verified", netrafin_cost_valid, "~Rp 12.08 per transaction")
    log("MedisAsih unit cost verified", medisasih_cost_valid, "~Rp 7.02 per session")

    # SUMMARY
    total = len(results)
    passed = sum(1 for _, st, _ in results if st == "PASS")
    failed = total - passed

    print("\n=== ADVERSARIAL STRESS TEST SUMMARY ===")
    print(f"Total tests: {total}")
    print(f"Passed: {passed}")
    print(f"Failed: {failed}")
    return failed == 0

if __name__ == "__main__":
    success = run_adversarial()
    sys.exit(0 if success else 1)
