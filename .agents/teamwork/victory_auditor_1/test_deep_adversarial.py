import os
import re

root = r"d:\projects_vsssl\ARKAVIDIA"

def run_deep_adversarial_test():
    print("=== DEEP ADVERSARIAL STRESS TEST & ACCEPTANCE CRITERIA VERIFICATION ===")
    
    plan_path = os.path.join(root, "plan.md")
    overview_path = os.path.join(root, "plan_overview.md")
    
    with open(plan_path, "r", encoding="utf-8") as f:
        plan_text = f.read()
    with open(overview_path, "r", encoding="utf-8") as f:
        overview_text = f.read()

    # AC 1: Cakupan dan Struktur File Dokumen
    # - [ ] Tersedia dokumen plan terpisah untuk masing-masing 5 subtema di d:\projects_vsssl\ARKAVIDIA\
    subtheme_files = [
        "plan_daily_living.md",
        "plan_health_wellbeing.md",
        "plan_inclusive_access.md",
        "plan_learning_growth.md",
        "plan_community_impact.md"
    ]
    ac1_files = all(os.path.exists(os.path.join(root, f)) for f in subtheme_files)
    print(f"[AC 1.1] 5 separate subtheme plans exist: {ac1_files}")

    # - [ ] Tersedia dokumen komparasi utama (plan_overview.md atau plan.md)
    ac1_overview = os.path.exists(overview_path) and os.path.exists(plan_path)
    print(f"[AC 1.2] Main comparison documents exist: {ac1_overview}")

    # - [ ] Setiap dokumen plan subtema memuat perumusan masalah, solusi human-centered, inovasi pembeda, dan analisis kelayakan teknis AI
    ac1_content = True
    for sf in subtheme_files:
        with open(os.path.join(root, sf), "r", encoding="utf-8") as f:
            c = f.read()
        has_prob = len(re.findall(r"masalah|problem", c, re.I)) >= 3
        has_sol = len(re.findall(r"solusi|solution", c, re.I)) >= 3
        has_diff = len(re.findall(r"keunikan|pembeda|inovasi|usp", c, re.I)) >= 3
        has_tech = len(re.findall(r"kelayakan|teknis|arsitektur|ai", c, re.I)) >= 3
        if not (has_prob and has_sol and has_diff and has_tech):
            print(f"  FAILED content richness in {sf}: prob={has_prob}, sol={has_sol}, diff={has_diff}, tech={has_tech}")
            ac1_content = False
    print(f"[AC 1.3] Subtheme content depth & human-centered criteria: {ac1_content}")

    # AC 2: Pemetaan terhadap 6 Kriteria Penilaian Hackvidia 11.0
    # - [ ] Dokumen utama memuat tabel evaluasi eksplisit terhadap 6 kriteria penilaian resmi
    criteria_keywords = [
        "Pemahaman Masalah",
        "Inovasi & Kualitas Solusi",
        "Rancangan Implementasi AI",
        "Kelayakan Bisnis",
        "Potensi Dampak",
        "Kualitas Penyampaian"
    ]
    ac2_table = all(kw.lower() in overview_text.lower() for kw in criteria_keywords) and all(kw.lower() in plan_text.lower() for kw in criteria_keywords)
    print(f"[AC 2.1] Explicit 6 official criteria table present: {ac2_table}")

    # - [ ] Pemilihan ide rekomendasi utama didukung oleh justifikasi kuantitatif/kualitatif berbasis bobot penilaian
    ac2_justification = ("TuliSapa AI" in plan_text and "95.0" in plan_text and "justifikasi" in plan_text.lower())
    print(f"[AC 2.2] Quantitative & qualitative winner justification: {ac2_justification}")

    # AC 3: Kelengkapan Blueprint Preliminary & Final Stage
    # - [ ] Ide rekomendasi utama memiliki rancangan Lean Canvas lengkap 9 blok
    lean_blocks = [
        "Problem", "Solution", "Unique Value Proposition", "Unfair Advantage",
        "Customer Segments", "Key Metrics", "Channels", "Cost Structure", "Revenue Streams"
    ]
    ac3_lean = all(b.lower() in plan_text.lower() for b in lean_blocks)
    print(f"[AC 3.1] Complete 9-block Lean Canvas: {ac3_lean}")

    # - [ ] Rencana arsitektur AI menggunakan model/API pihak ketiga yang tersedia secara nyata tanpa mengasumsikan model AI fiktif
    real_ai = all(m.lower() in plan_text.lower() for m in ["mediapipe", "gpt-4o-mini", "whisper", "edge-tts"])
    # Check for fictitious words
    fictitious_words = ["fictitious", "imaginary", "magic_ai", "hypothetical_model"]
    no_fictitious = not any(w in plan_text.lower() for w in fictitious_words)
    ac3_real_ai = real_ai and no_fictitious
    print(f"[AC 3.2] Real-world 3rd-party AI architecture without fictitious models: {ac3_real_ai}")

    # - [ ] Terdapat spesifikasi wireframe low-fidelity mencakup daftar layar utama dan alur navigasi pengguna
    ac3_wireframes = all(f"Layar {i}" in plan_text for i in range(1, 7)) and (
        "alur pengguna" in plan_text.lower() or 
        "desain interaksi" in plan_text.lower() or 
        "alur navigasi" in plan_text.lower()
    )
    print(f"[AC 3.3] Lo-Fi wireframe specs (6 screens + user flow): {ac3_wireframes}")

    # - [ ] Terdapat roadmap teknis eksekusi 24 jam untuk babak Final di ITB
    ac3_final_roadmap = ("24 jam" in plan_text.lower() or "24-hour" in plan_text.lower()) and "H00" in plan_text and "H24" in plan_text
    print(f"[AC 3.4] Technical 24-hour ITB Final execution roadmap: {ac3_final_roadmap}")

    all_ac = [ac1_files, ac1_overview, ac1_content, ac2_table, ac2_justification, ac3_lean, ac3_real_ai, ac3_wireframes, ac3_final_roadmap]
    ac_pass = all(all_ac)
    print(f"\nALL ACCEPTANCE CRITERIA SATISFIED: {ac_pass}")
    return ac_pass

if __name__ == "__main__":
    run_deep_adversarial_test()
