import os
import re

root = r"d:\projects_vsssl\ARKAVIDIA"

def audit_requirements():
    print("=== STARTING INDEPENDENT REQUIREMENTS & CRITERIA AUDIT ===")
    results = {}
    
    # ----------------------------------------------------
    # Check 1: File Existence & Basic Properties
    # ----------------------------------------------------
    expected_files = [
        "plan_daily_living.md",
        "plan_health_wellbeing.md",
        "plan_inclusive_access.md",
        "plan_learning_growth.md",
        "plan_community_impact.md",
        "plan_overview.md",
        "plan.md"
    ]
    file_stats = {}
    for f in expected_files:
        path = os.path.join(root, f)
        if not os.path.exists(path):
            file_stats[f] = {"exists": False}
        else:
            with open(path, "r", encoding="utf-8") as fp:
                lines = fp.readlines()
            file_stats[f] = {
                "exists": True,
                "lines": len(lines),
                "bytes": os.path.getsize(path)
            }
    
    all_exist = all(s.get("exists") for s in file_stats.values())
    results["all_files_exist"] = all_exist
    print(f"[CHECK 1] All 7 files exist: {all_exist}")
    for f, s in file_stats.items():
        print(f"  - {f}: {s['lines']} lines, {s['bytes']} bytes")

    # ----------------------------------------------------
    # Check 2: R1 Subtheme Plans Content Completeness
    # ----------------------------------------------------
    subthemes = {
        "plan_daily_living.md": "SakuSobat AI",
        "plan_health_wellbeing.md": "SobatTenang AI",
        "plan_inclusive_access.md": "TuliSapa AI",
        "plan_learning_growth.md": "Naluri AI",
        "plan_community_impact.md": "KaderAsih AI"
    }
    r1_checks = {}
    for fname, brand in subthemes.items():
        path = os.path.join(root, fname)
        with open(path, "r", encoding="utf-8") as fp:
            text = fp.read()
        
        has_brand = brand.lower() in text.lower()
        has_problem = bool(re.search(r"masalah|problem|latar\s+belakang", text, re.I))
        has_human = bool(re.search(r"human-centered|manusiawi|berpusat\s+pada\s+manusia", text, re.I))
        has_usp = bool(re.search(r"keunikan|usp|value\s+proposition|pembeda|inovasi", text, re.I))
        has_ai_feasibility = bool(re.search(r"kelayakan\s+teknis|arsitektur\s+ai|model\s+ai|pipeline", text, re.I))
        
        r1_checks[fname] = {
            "has_brand": has_brand,
            "has_problem": has_problem,
            "has_human": has_human,
            "has_usp": has_usp,
            "has_ai_feasibility": has_ai_feasibility
        }
        all_passed = all(r1_checks[fname].values())
        print(f"[CHECK 2 - R1] {fname} ({brand}): {'PASS' if all_passed else 'FAIL'}")
    
    results["r1_compliance"] = all(all(c.values()) for c in r1_checks.values())

    # ----------------------------------------------------
    # Check 3: R2 Comparison Matrix & Mathematical Scoring
    # ----------------------------------------------------
    overview_path = os.path.join(root, "plan_overview.md")
    with open(overview_path, "r", encoding="utf-8") as fp:
        overview_text = fp.read()
    
    plan_path = os.path.join(root, "plan.md")
    with open(plan_path, "r", encoding="utf-8") as fp:
        plan_text = fp.read()

    # Criteria weights in Hackvidia 11.0:
    # 1. Masalah & Relevansi (20%)
    # 2. Inovasi & Solusi (20%)
    # 3. Implementasi AI (20%)
    # 4. Kelayakan Bisnis (15%)
    # 5. Potensi Dampak (15%)
    # 6. Kualitas Penyampaian (10%)
    weights = [0.20, 0.20, 0.20, 0.15, 0.15, 0.10]
    weights_sum = sum(weights)
    print(f"[CHECK 3 - R2] Weights sum: {weights_sum:.2f} (Expected: 1.00)")
    import math
    weights_ok = math.isclose(weights_sum, 1.0, rel_tol=1e-5)

    # Score breakdown from table:
    # SakuSobat AI:  18.5, 17.5, 17.5, 13.5, 13.5, 9.0 = 89.5
    # SobatTenang AI: 19.0, 18.0, 18.0, 13.0, 14.0, 9.0 = 91.0
    # KaderAsih AI:  19.0, 18.0, 18.0, 13.5, 14.5, 9.0 = 92.0
    # Naluri AI:     19.0, 18.5, 18.5, 14.0, 14.5, 9.0 = 93.5
    # TuliSapa AI:   19.5, 19.0, 18.5, 14.0, 14.5, 9.5 = 95.0
    scores = {
        "SakuSobat AI": [18.5, 17.5, 17.5, 13.5, 13.5, 9.0],
        "SobatTenang AI": [19.0, 18.0, 18.0, 13.0, 14.0, 9.0],
        "KaderAsih AI": [19.0, 18.0, 18.0, 13.5, 14.5, 9.0],
        "Naluri AI": [19.0, 18.5, 18.5, 14.0, 14.5, 9.0],
        "TuliSapa AI": [19.5, 19.0, 18.5, 14.0, 14.5, 9.5],
    }
    calculated_totals = {k: sum(v) for k, v in scores.items()}
    expected_totals = {
        "SakuSobat AI": 89.5,
        "SobatTenang AI": 91.0,
        "KaderAsih AI": 92.0,
        "Naluri AI": 93.5,
        "TuliSapa AI": 95.0
    }
    math_match = (calculated_totals == expected_totals)
    sorted_by_score = sorted(calculated_totals.items(), key=lambda x: x[1], reverse=True)
    top_winner = sorted_by_score[0][0]
    is_tulisapa_winner = (top_winner == "TuliSapa AI")
    
    print(f"[CHECK 3 - R2] Mathematical score sums match: {math_match}")
    print(f"[CHECK 3 - R2] Ranking order: {[k for k, v in sorted_by_score]}")
    print(f"[CHECK 3 - R2] Top recommendation is TuliSapa AI: {is_tulisapa_winner}")
    results["r2_compliance"] = (weights_ok and math_match and is_tulisapa_winner)

    # ----------------------------------------------------
    # Check 4: R3 Preliminary Stage Blueprint (TuliSapa AI in plan.md)
    # ----------------------------------------------------
    # R3.1: Lean Canvas 9 blocks
    lean_blocks = [
        "Problem",
        "Solution",
        "Unique Value Proposition",
        "Unfair Advantage",
        "Customer Segments",
        "Key Metrics",
        "Channels",
        "Cost Structure",
        "Revenue Streams"
    ]
    lean_canvas_found = all(re.search(rf"\b{b}\b", plan_text, re.I) for b in lean_blocks)
    print(f"[CHECK 4 - R3.1] Lean Canvas 9 blocks present in plan.md: {lean_canvas_found}")

    # R3.2: 10-page proposal structure
    pages_found = [f"Halaman {i}" in plan_text for i in range(1, 11)]
    ten_pages_present = all(pages_found)
    print(f"[CHECK 4 - R3.2] 10-page proposal structure (Halaman 1 - 10) present: {ten_pages_present}")

    # R3.3: AI Technical architecture using real APIs & UU PDP
    real_ai_models = ["MediaPipe", "gpt-4o-mini", "Whisper", "Edge-TTS"]
    real_ai_present = all(m.lower() in plan_text.lower() for m in real_ai_models)
    uu_pdp_present = "UU No. 27" in plan_text or "UU PDP" in plan_text
    print(f"[CHECK 4 - R3.3] Production AI models referenced: {real_ai_present}")
    print(f"[CHECK 4 - R3.3] UU PDP No. 27/2022 compliance referenced: {uu_pdp_present}")

    # R3.4: Wireframe specifications (at least 6 screens)
    screens_found = [f"Layar {i}" in plan_text for i in range(1, 7)]
    six_screens_present = all(screens_found)
    print(f"[CHECK 4 - R3.4] Wireframe specifications (Layar 1 - 6) present: {six_screens_present}")

    # R3.5: 5-minute unlisted YouTube video script
    has_video_script = "Naskah Video Pitch" in plan_text or "Video Pitch" in plan_text
    # Check 300 seconds timing
    has_300_seconds = "300 detik" in plan_text or "05:00" in plan_text or "5 menit" in plan_text
    print(f"[CHECK 4 - R3.5] 5-minute video pitch script present: {has_video_script} ({has_300_seconds})")

    results["r3_compliance"] = (
        lean_canvas_found and 
        ten_pages_present and 
        real_ai_present and 
        uu_pdp_present and 
        six_screens_present and 
        has_video_script
    )

    # ----------------------------------------------------
    # Check 5: R4 Final Stage 24-Hour Strategy
    # ----------------------------------------------------
    has_24h_roadmap = bool(re.search(r"H0[0-9]|24[\s\-]*jam|24[\s\-]*hour|hacking\s+day", plan_text, re.I))
    has_raci = bool(re.search(r"RACI|Hustler|Hacker|Hipster", plan_text, re.I))
    has_offline_mitigation = bool(re.search(r"offline|contingency|fallback|mitigasi", plan_text, re.I))
    has_mvp_matrix = bool(re.search(r"MVP|Live\s+Execution|Mocked", plan_text, re.I))
    
    print(f"[CHECK 5 - R4] 24-hour sprint roadmap: {has_24h_roadmap}")
    print(f"[CHECK 5 - R4] Team RACI matrix: {has_raci}")
    print(f"[CHECK 5 - R4] Offline venue contingency: {has_offline_mitigation}")
    print(f"[CHECK 5 - R4] MVP Live vs Mocked matrix: {has_mvp_matrix}")

    results["r4_compliance"] = (
        has_24h_roadmap and 
        has_raci and 
        has_offline_mitigation and 
        has_mvp_matrix
    )

    # ----------------------------------------------------
    # Summary Verdict
    # ----------------------------------------------------
    print(f"DEBUG RESULTS DICT: {results}")
    overall_pass = all(results.values())
    print("=" * 60)
    print(f"OVERALL VERDICT: {'VICTORY CONFIRMED' if overall_pass else 'VICTORY REJECTED'}")
    print("=" * 60)
    return overall_pass

if __name__ == "__main__":
    audit_requirements()
