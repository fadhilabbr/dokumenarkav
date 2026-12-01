import os
import re
import sys

PLANS_DIR = r"d:\projects_vsssl\ARKAVIDIA\plans"

def test_sakusobat():
    path = os.path.join(PLANS_DIR, "plan_daily_living_sakusobat_iter1.md")
    with open(path, "r", encoding="utf-8") as f:
        content = f.read()

    # 1. Arithmetic & Safe-to-Spend
    assert "7.500.000" in content, "Missing 7.500.000 in SakuSobat"
    assert "3.450.000" in content, "Missing 3.450.000 in SakuSobat"
    assert "2.000.000" in content, "Missing 2.000.000 in SakuSobat"
    assert "5.450.000" in content, "Missing 5.450.000 in SakuSobat"
    assert "2.050.000" in content, "Missing 2.050.000 in SakuSobat"
    assert "68.333" in content, "Missing 68.333 in SakuSobat"

    # 2. Persona Rian income
    assert "Gaji pokok Rp 6.000.000/bln + proyek lepas Rp 1.500.000/bln [ASUMSI] (Rp 7.500.000)" in content, "Persona Rian income not updated"
    assert "8.300.000" not in content, "Old persona income 8.300.000 still present"
    assert "4.650.000" not in content, "Old persona fixed expenses 4.650.000 still present"

    # 3. Diagram ASCII 3.1
    assert 'Uang Jajan Aman Hari Ini: Rp 68.333' in content, "Diagram 3.1 does not contain Rp 68.333"
    assert '82.500' not in content, "Old 82.500 still present in SakuSobat"

    # 4. Pydantic schema batch
    assert "FinancialTransactionBatch" in content, "Missing FinancialTransactionBatch in SakuSobat"
    assert "SingleExpenseItem" in content, "Missing SingleExpenseItem in SakuSobat"
    assert "items: List[SingleExpenseItem]" in content, "Missing items list in SakuSobat Pydantic schema"

    # 5. BPS statistic 57,95%
    assert "57,95%" in content, "Missing 57,95% in SakuSobat"
    assert "83,8 juta jiwa" in content, "Missing 83,8 juta jiwa in SakuSobat"
    assert "59,17%" not in content, "Old 59,17% still present in SakuSobat"

    print("[PASS] SakuSobat AI remediation verified.")

def test_netrafin_master():
    path = os.path.join(PLANS_DIR, "plan_inclusive_access_netrafin_master_iter1.md")
    with open(path, "r", encoding="utf-8") as f:
        content = f.read()

    # 1. AI Inference COGS Rp 64,70 / transaksi
    assert "Rp 64,70" in content, "Missing Rp 64,70 in NetraFin Master"
    assert "77,64" in content, "Missing Y1 77,64 Juta in NetraFin Master"
    assert "1,2 Juta tx" in content, "Missing 1,2 Juta tx in NetraFin Master"

    # Verify lines 111, 271, 1108
    assert "Rp 64,70 (~Rp 89,70 termasuk server/host)" in content, "Line 111 Table 1.1 not updated"
    assert "Rp 64,70/transaksi" in content, "Line 271 not updated"
    assert "unit economics inferensi AI Rp 64,70/tx" in content, "Line 1108/Table 9.1 not updated"

    # 2. Table 4.8 Latency
    assert "Paralel di klien, 0 ms pada jalur kritis sekuensial" in content, "Row 2 haptic tick parallel note missing in Table 4.8"
    assert "45+28+520+380+240+165" in content or "45 + 28 + 520 + 380 + 240 + 165 + 35 = 1.413 ms" in content or "1.413 ms" in content, "Sequential critical path missing in Table 4.8"
    assert "< 1.450" in content, "SLA < 1.450 ms missing"

    # 3. Lean Canvas [TARGET] tags
    assert "Presisi Deteksi >95% [TARGET]" in content, "Lean canvas metric 1 untagged"
    assert "Transaksi Mandiri >85% [TARGET]" in content, "Lean canvas metric 2 untagged"

    print("[PASS] NetraFin AI Master remediation verified.")

def test_master_strategy():
    path = os.path.join(PLANS_DIR, "plan_overview_master_strategy_iter1.md")
    with open(path, "r", encoding="utf-8") as f:
        content = f.read()

    # Table 6.1 Unit Economics
    # 1. SakuSobat: WA 7.000, PG 2.500, Server 500, COGS 10.129,60, Margin 46,69%
    assert "10.129,60" in content, "Missing SakuSobat COGS 10.129,60 in Master Table 6.1"
    assert "46,69%" in content, "Missing SakuSobat Margin 46,69% in Master Table 6.1"
    assert "7.000" in content, "Missing SakuSobat WA 7.000 in Master Table 6.1"

    # 2. SobatTenang: PG 1.500, Server 2.700, COGS 4.916,00, Margin 75,40%
    assert "4.916,00" in content, "Missing SobatTenang COGS 4.916,00 in Master Table 6.1"
    assert "75,40%" in content, "Missing SobatTenang Margin 75,40% in Master Table 6.1"

    # 3. TuliSapa: Token 77,92 / sesi
    assert "77,92" in content, "Missing TuliSapa 77,92 in Master Table 6.1"

    # 4. Naluri: Token 593, PG 1.800, Server 3.700, COGS 6.093, Margin 75,60%
    assert "6.093,00" in content, "Missing Naluri COGS 6.093,00 in Master Table 6.1"
    assert "75,60%" in content, "Missing Naluri Margin 75,60% in Master Table 6.1"

    # 5. KaderAsih: Token 158, WA 21.000, Server 6.500, COGS 27.658,00
    assert "27.658,00" in content or "27.658" in content, "Missing KaderAsih COGS 27.658 in Master Table 6.1"
    assert "21.000" in content, "Missing KaderAsih WA 21.000 in Master Table 6.1"

    # 6. MedisAsih: Server 1.000, COGS 14.631,80, Margin 49,55%
    assert "14.631,80" in content, "Missing MedisAsih COGS 14.631,80 in Master Table 6.1"
    assert "49,55%" in content, "Missing MedisAsih Margin 49,55% in Master Table 6.1"

    # 7. NetraFin: Token AI Rp 64,70 / tx
    assert "64,70" in content, "Missing NetraFin 64,70 in Master Table 6.1"

    # 8. WargaSiaga: 68 KK, WA per kejadian 21.760, Total per RT 73.340,27
    assert "73.340,27" in content, "Missing WargaSiaga 73.340,27 in Master Table 6.1"
    assert "21.760" in content, "Missing WargaSiaga 21.760 in Master Table 6.1"

    # Section 6.1 MedisAsih
    assert "Rp 1.000,00" in content, "Missing Server Rp 1.000 in Master Section 6.1"

    # BPS statistic
    assert "57,95% (83,8 Juta Jiwa)" in content or "57,95%" in content, "Missing 57,95% in Master Strategy"

    print("[PASS] Master Strategy remediation verified.")

def test_wargasiaga():
    path = os.path.join(PLANS_DIR, "plan_community_impact_wargasiaga_iter1.md")
    with open(path, "r", encoding="utf-8") as f:
        content = f.read()

    # Network latency formula
    assert "8.000\\text{ kbps}" in content, "Formula does not use 8.000 kbps"
    assert "150\\text{ ms} + 70\\text{ ms} = 220\\text{ ms}" in content, "Formula does not match 220 ms"

    # Offline voice broadcast
    assert "concatenative audio playback" in content, "Missing concatenative audio playback explanation"
    assert ".wav/.mp3" in content, "Missing .wav/.mp3 asset explanation"

    # Zero-cost sanitized
    assert "Layanan Bebas Biaya untuk Warga Rentan" in content, "Zero-cost not sanitized"

    print("[PASS] WargaSiaga AI remediation verified.")

def test_minor_tagging():
    # TuliSapa
    tuli_path = os.path.join(PLANS_DIR, "plan_inclusive_access_tulisapa_iter1.md")
    with open(tuli_path, "r", encoding="utf-8") as f:
        tuli_content = f.read()
    assert "2,5 juta warga Tuli Indonesia `[ASUMSI: Estimasi Komunitas Tuli]`" in tuli_content, "TuliSapa 2,5 juta untagged"

    # MedisAsih
    medis_path = os.path.join(PLANS_DIR, "plan_daily_living_medisasih_iter1.md")
    with open(medis_path, "r", encoding="utf-8") as f:
        medis_content = f.read()
    assert "[ASUMSI: Estimasi BPS & Kemenkes]" in medis_content, "MedisAsih 21,1 juta untagged"

    print("[PASS] Minor tagging verified.")

if __name__ == "__main__":
    print("=== EXECUTING FINAL REMEDIATION VERIFICATION SUITE ===")
    test_sakusobat()
    test_netrafin_master()
    test_master_strategy()
    test_wargasiaga()
    test_minor_tagging()
    print("\nALL REMEDIATION TASKS PASSED WITH 100% SUCCESS!")
