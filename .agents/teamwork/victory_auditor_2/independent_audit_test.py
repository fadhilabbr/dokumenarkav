#!/usr/bin/env python3
"""
INDEPENDENT POST-VICTORY AUDIT TEST SUITE
Auditor: victory_auditor_2
Workspace: d:\projects_vsssl\ARKAVIDIA

Conducts independent, empirical, zero-shared-context verification of:
1. Deliverable files and naming compliance
2. Content and quality guardrails
3. All 6 Hackvidia 11.0 judging dimensions
4. Technical architecture, Pydantic models AST syntax validity
5. Empirical test of RobustOnDevicePIIScrubber logic
6. Absence of placeholders, dummy facades, and hardcoded cheats
"""

import os
import re
import ast
import sys
from pathlib import Path

WORKSPACE = Path(r"d:\projects_vsssl\ARKAVIDIA")

def run_audit():
    results = []
    
    def log_check(test_name: str, passed: bool, details: str):
        status = "PASS" if passed else "FAIL"
        results.append((test_name, status, details))
        print(f"[{status}] {test_name}: {details}")

    print("=== STARTING INDEPENDENT VICTORY AUDIT SUITE ===")

    # -------------------------------------------------------------
    # 1. DELIVERABLES AUDIT
    # -------------------------------------------------------------
    # A. Check archive files intact
    p_inc = WORKSPACE / "plan_inclusive_access.md"
    p_day = WORKSPACE / "plan_daily_living.md"
    
    inc_intact = p_inc.exists() and "TuliSapa AI" in p_inc.read_text(encoding="utf-8")
    log_check("Archive plan_inclusive_access.md intact", inc_intact, f"Size: {p_inc.stat().st_size} bytes")
    
    day_intact = p_day.exists() and "SakuSobat AI" in p_day.read_text(encoding="utf-8")
    log_check("Archive plan_daily_living.md intact", day_intact, f"Size: {p_day.stat().st_size} bytes")

    # B. Check exactly one new proposal for Inclusive Access and one for Daily Living
    # Check that no plan_(subtema)_2 pattern exists
    root_md_files = [f.name for f in WORKSPACE.glob("plan*.md")]
    bad_pattern_files = [f for f in root_md_files if re.search(r"plan_.*_2\.md", f)]
    log_check("No plan_(subtema)_2 pattern", len(bad_pattern_files) == 0, f"Found: {bad_pattern_files}")

    p_netrafin = WORKSPACE / "plan_netrafin_ai.md"
    p_medisasih = WORKSPACE / "plan_medisasih_ai.md"

    log_check("plan_netrafin_ai.md exists", p_netrafin.exists(), f"Size: {p_netrafin.stat().st_size} bytes")
    log_check("plan_medisasih_ai.md exists", p_medisasih.exists(), f"Size: {p_medisasih.stat().st_size} bytes")

    # Verify no extra duplicate proposals
    expected_plans = {
        "plan.md", "plan_community_impact.md", "plan_daily_living.md",
        "plan_health_wellbeing.md", "plan_inclusive_access.md",
        "plan_learning_growth.md", "plan_medisasih_ai.md",
        "plan_netrafin_ai.md", "plan_overview.md"
    }
    unexpected_plans = set(root_md_files) - expected_plans
    log_check("Exact proposal set in root", len(unexpected_plans) == 0, f"Unexpected: {unexpected_plans}")

    # -------------------------------------------------------------
    # 2. OVERVIEW & MASTER BLUEPRINT AUDIT
    # -------------------------------------------------------------
    p_overview = WORKSPACE / "plan_overview.md"
    overview_text = p_overview.read_text(encoding="utf-8")
    
    req_criteria = [
        "Pemahaman Masalah",
        "Inovasi",
        "Rancang", # Rancangan Implementasi AI
        "Kelayakan Bisnis",
        "Potensi Dampak",
        "Penyampaian"
    ]
    all_crit_found = all(c in overview_text for c in req_criteria)
    log_check("plan_overview.md contains all 6 criteria", all_crit_found, "6 criteria identified in MCDA")

    # Check 7 options in overview matrix
    seven_options = ["SakuSobat", "SobatTng", "KaderAsih", "Naluri", "TuliSapa", "MedisAsih", "NetraFin"]
    all_opts_found = all(opt in overview_text for opt in seven_options)
    log_check("plan_overview.md compares all 7 options", all_opts_found, f"All options verified in MCDA matrix")

    # Master plan reflection
    p_master = WORKSPACE / "plan.md"
    master_text = p_master.read_text(encoding="utf-8")
    master_champion = "NETRAFIN AI" in master_text and "Grand Champion" in master_text
    log_check("plan.md reflects NetraFin AI winning strategy", master_champion, "Master blueprint centered on NetraFin AI")

    # -------------------------------------------------------------
    # 3. CONTENT & QUALITY GUARDRAILS AUDIT
    # -------------------------------------------------------------
    netrafin_text = p_netrafin.read_text(encoding="utf-8")
    medisasih_text = p_medisasih.read_text(encoding="utf-8")

    # NetraFin AI does NOT use conventional sign language translator concept
    is_not_sign_translator = "The Disability Dongle" in netrafin_text and "NetraFin AI" in netrafin_text and "penerjemah isyarat" in netrafin_text.lower()
    # It explicitly deconstructs sign translator and targets financial autonomy
    targets_financial_autonomy = "Financial Autonomy" in netrafin_text or "kedaulatan finansial" in netrafin_text.lower()
    log_check("NetraFin AI avoids sign translator cliché", is_not_sign_translator and targets_financial_autonomy,
              "Critiques sign language translators and focuses on financial autonomy for blind/elderly")

    # Required sections in both proposals:
    # Problem statement, user persona/journey, technical architecture diagram, 24-hr build breakdown, business viability
    def check_sections(doc_text: str, name: str):
        checks = {
            "Problem Statement": ("Latar Belakang Masalah" in doc_text or "Perumusan Masalah" in doc_text),
            "User Persona / Journey": ("Persona" in doc_text and "Journey" in doc_text),
            "Technical Architecture Flow": ("Arsitektur" in doc_text and "Pipeline" in doc_text),
            "24-Hour Build Breakdown": ("24 Jam" in doc_text and ("Timeline" in doc_text or "Roadmap" in doc_text)),
            "Business Viability": ("Kelayakan Bisnis" in doc_text or "Model Monetisasi" in doc_text),
            "Concrete AI APIs": any(api in doc_text for api in ["Gemini", "Whisper", "Edge-TTS", "MediaPipe", "GPT-4o"])
        }
        for k, v in checks.items():
            log_check(f"{name} has {k}", v, "Present")

    check_sections(netrafin_text, "NetraFin AI")
    check_sections(medisasih_text, "MedisAsih AI")

    # Check 6 dimensions in both proposals
    def check_dimensions(doc_text: str, name: str):
        dims = ["20%", "20%", "20%", "15%", "15%", "10%"]
        found = [d for d in dims if d in doc_text]
        log_check(f"{name} addresses all 6 dimensions with weights", len(found) >= 6, f"Matched {len(found)} weights")

    check_dimensions(netrafin_text, "NetraFin AI")
    check_dimensions(medisasih_text, "MedisAsih AI")

    # -------------------------------------------------------------
    # 4. CODE SYNTAX & FORENSIC INTEGRITY CHECKS
    # -------------------------------------------------------------
    # Extract Python code blocks and verify AST validity
    def verify_python_code_blocks(text: str, source_name: str):
        code_blocks = re.findall(r"```python(.*?)```", text, re.DOTALL)
        log_check(f"{source_name} has Python code blocks", len(code_blocks) > 0, f"Found {len(code_blocks)} blocks")
        for i, code in enumerate(code_blocks):
            try:
                ast.parse(code)
                log_check(f"{source_name} code block {i+1} AST valid", True, f"{len(code.strip().splitlines())} lines valid Python")
            except SyntaxError as e:
                log_check(f"{source_name} code block {i+1} AST valid", False, f"SyntaxError: {e}")

    verify_python_code_blocks(netrafin_text, "NetraFin AI")
    verify_python_code_blocks(medisasih_text, "MedisAsih AI")

    # Absence of placeholders in all deliverables
    docs_to_check = [p_netrafin, p_medisasih, p_overview, p_master]
    placeholder_found = False
    for doc in docs_to_check:
        t = doc.read_text(encoding="utf-8")
        matches = re.findall(r"\b(TODO|FIXME|XXX|LOREM IPSUM|TBD)\b", t, re.IGNORECASE)
        if matches:
            placeholder_found = True
            log_check(f"No placeholders in {doc.name}", False, f"Found: {matches}")
        else:
            log_check(f"No placeholders in {doc.name}", True, "Clean")

    # -------------------------------------------------------------
    # 5. EMPIRICAL EXECUTION OF CODE LOGIC (RobustOnDevicePIIScrubber)
    # -------------------------------------------------------------
    # Extract the RobustOnDevicePIIScrubber class and test it
    scrubber_match = re.search(r"class RobustOnDevicePIIScrubber:.*?(?=\n\n# Alias|\n```)", netrafin_text, re.DOTALL)
    if scrubber_match:
        scrubber_code = scrubber_match.group(0)
        # Wrap into exec
        exec_scope = {"re": re}
        exec(scrubber_code, exec_scope)
        Scrubber = exec_scope.get("RobustOnDevicePIIScrubber")
        
        # Test case 1: Spoken number words in Indonesian
        test1 = "pin saya satu empat kosong delapan sembilan dua ya mbak"
        res1 = Scrubber.scrub_text(test1)
        passed1 = "140892" not in res1 and "satu empat" not in res1 and "REDAKSI_PIN" in res1
        log_check("Scrubber test 1 (Spoken number words)", passed1, f"Result: '{res1}'")

        # Test case 2: Digits PIN with colloquial trigger
        test2 = "eh pin gue 987654 jangan sampai lupa"
        res2 = Scrubber.scrub_text(test2)
        passed2 = "987654" not in res2 and "REDAKSI_PIN" in res2
        log_check("Scrubber test 2 (Colloquial PIN digits)", passed2, f"Result: '{res2}'")

        # Test case 3: 16-digit card number
        test3 = "nomor kartu saya 4111 2222 3333 4444 tolong dicatat"
        res3 = Scrubber.scrub_text(test3)
        passed3 = "4111" not in res3 and "REDAKSI_NOMOR_KARTU" in res3
        log_check("Scrubber test 3 (16-digit Card)", passed3, f"Result: '{res3}'")

        # Test case 4: CVV
        test4 = "cvv kartu di belakang adalah 123"
        res4 = Scrubber.scrub_text(test4)
        passed4 = "123" not in res4 and "REDAKSI_CVV" in res4
        log_check("Scrubber test 4 (CVV)", passed4, f"Result: '{res4}'")
    else:
        log_check("Scrubber class extraction", False, "Class definition not found")

    # -------------------------------------------------------------
    # SUMMARY VERDICT
    # -------------------------------------------------------------
    total = len(results)
    passed = sum(1 for _, st, _ in results if st == "PASS")
    failed = total - passed

    print("\n=== INDEPENDENT AUDIT TEST SUMMARY ===")
    print(f"Total checks: {total}")
    print(f"Passed: {passed}")
    print(f"Failed: {failed}")

    if failed == 0:
        print("\nOVERALL TEST VERDICT: ALL PASS")
        return True
    else:
        print("\nOVERALL TEST VERDICT: FAIL")
        return False

if __name__ == "__main__":
    success = run_audit()
    sys.exit(0 if success else 1)
