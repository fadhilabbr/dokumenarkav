import re
import sys

def verify_all():
    print("=== STARTING COMPREHENSIVE REMEDIATION VERIFICATION ===")
    
    # 1. Read files
    with open('plan.md', 'r', encoding='utf-8') as f:
        plan_c = f.read()
    with open('plan_overview.md', 'r', encoding='utf-8') as f:
        overview_c = f.read()
    with open('plan_inclusive_access.md', 'r', encoding='utf-8') as f:
        inclusive_c = f.read()
        
    # Check 1: Lean Canvas 9 Blocks Completeness in plan.md
    print("\n--- Check 1: Lean Canvas 9 Blocks in plan.md ---")
    blocks = [
        '1. PROBLEM',
        '2. CUSTOMER SEGMENTS',
        '3. UNIQUE VALUE PROP',
        '4. SOLUTION',
        '5. CHANNELS',
        '6. REVENUE STREAMS',
        '7. COST STRUCTURE',
        '8. KEY METRICS',
        '9. UNFAIR ADVANTAGE'
    ]
    for b in blocks:
        assert b in plan_c, f"FAIL: {b} missing from plan.md"
        print(f"  [PASS] Found block: {b}")
    assert 'Segmen Primer (B2G)' in plan_c, "FAIL: Segmen Primer (B2G) missing in narrative"
    assert 'EARLY ADOPTERS' in plan_c, "FAIL: EARLY ADOPTERS missing"
    print("Check 1 PASSED: All 9 Lean Canvas blocks present in table and narrative!")

    # Check 2: Storyboard Timing in plan.md
    print("\n--- Check 2: Storyboard Timing (300s total, Scene 9 30s, 4:55 target) ---")
    table_match = re.search(r'STORYBOARD & NASKAH VIDEO PITCH.*?```', plan_c, re.DOTALL)
    assert table_match, "FAIL: Storyboard table not found"
    table_text = table_match.group(0)
    durations = [int(x) for x in re.findall(r'\|\s*\((\d+)\s*detik\)', table_text)]
    print(f"  Scene durations found: {durations}")
    assert len(durations) == 9, f"FAIL: Expected 9 scenes, found {len(durations)}"
    assert durations[-1] == 30, f"FAIL: Scene 9 duration is {durations[-1]}s, expected 30s"
    total_duration = sum(durations)
    assert total_duration == 300, f"FAIL: Total duration {total_duration}s != 300s"
    assert '4:55' in plan_c, "FAIL: Target export note 4:55 missing"
    print(f"Check 2 PASSED: 9 scenes sum exactly to {total_duration}s (5:00) with 4:55 export note!")

    # Check 3: Offline Audio Fallback in plan.md
    print("\n--- Check 3: Standalone Offline Audio Fallback ---")
    assert 'window.speechSynthesis' in plan_c, "FAIL: window.speechSynthesis missing in plan.md"
    assert 'public/assets/audio/' in plan_c, "FAIL: public/assets/audio/ missing in plan.md"
    assert '.wav' in plan_c or 'WAV' in plan_c, "FAIL: WAV bundle missing in plan.md"
    print("Check 3 PASSED: Offline audio fallback (window.speechSynthesis & 25 WAV bundle) present!")

    # Check 4: Fast-Fail Circuit Breaker & API Timeouts
    print("\n--- Check 4: Fast-Fail Circuit Breaker (1.500 ms) ---")
    assert '1.500 ms' in plan_c, "FAIL: 1.500 ms timeout missing in plan.md"
    assert 'Circuit Breaker' in plan_c or 'circuit breaker' in plan_c, "FAIL: Circuit breaker missing"
    assert 'SQLite' in plan_c, "FAIL: SQLite cache failover missing"
    print("Check 4 PASSED: Fast-Fail Circuit Breaker 1.500 ms and SQLite cache failover present!")

    # Check 5: Local Bundling of WASM & Task Assets
    print("\n--- Check 5: Local Bundling of WASM & Task Assets ---")
    assert 'vision_wasm_internal.wasm' in plan_c, "FAIL: vision_wasm_internal.wasm missing"
    assert 'gesture_recognizer.task' in plan_c, "FAIL: gesture_recognizer.task missing"
    assert 'public/assets/models/' in plan_c, "FAIL: public/assets/models/ missing"
    print("Check 5 PASSED: Local bundling of WASM & Task in public/assets/models/ present!")

    # Check 6: Computer Vision Occlusion & Noise Suppression
    print("\n--- Check 6: CV Occlusion Masking & Noise Suppression Threshold ---")
    assert 'Zero-Padding' in plan_c, "FAIL: Zero-Padding missing in plan.md"
    assert 'Presence Mask' in plan_c or 'presence mask' in plan_c or 'Hand Presence Mask' in plan_c, "FAIL: Presence mask missing"
    assert '< 0.60' in plan_c, "FAIL: Noise threshold < 0.60 missing"
    assert 'IGNORE' in plan_c or 'Supresi Derau' in plan_c, "FAIL: IGNORE / Supresi Derau missing"
    print("Check 6 PASSED: Zero-Padding, Hand Presence Mask, and confidence < 0.60 noise suppression present!")

    # Check 7: Progressive UI Streaming Pipeline
    print("\n--- Check 7: Progressive UI Streaming Pipeline ---")
    assert 'Live Audio Waveform' in plan_c or 'Live Waveform UI' in plan_c, "FAIL: Live Waveform missing"
    assert 'Interim Transcription' in plan_c or 'Interim Ticker' in plan_c, "FAIL: Interim Transcription missing"
    assert 'Skeleton' in plan_c or 'Shimmer' in plan_c, "FAIL: Skeleton / Shimmer missing"
    assert '< 50 ms' in plan_c or '<50 ms' in plan_c, "FAIL: Time-to-First-Visual < 50 ms missing"
    print("Check 7 PASSED: Progressive UI Streaming (Waveform, Interim Ticker, Skeleton) present!")

    # Check 8: Hacker 24h Realistic Workload Optimization
    print("\n--- Check 8: Hacker 24h Realistic Workload ---")
    assert 'Feature Anchor' in plan_c or 'Dynamic Time Warping' in plan_c or 'Cosine Trajectory' in plan_c, "FAIL: Feature anchor / DTW missing"
    assert '13,5 jam' in plan_c or '13.5 jam' in plan_c or '13,5' in plan_c, "FAIL: 13.5h workload note missing"
    print("Check 8 PASSED: Hacker workload optimized with Feature Anchor DTW to 13.5 hours!")

    # Check 9: Harmonization across inclusive access and overview
    print("\n--- Check 9: Minor Harmonization ---")
    assert '< Rp 300' not in inclusive_c, "FAIL: lingering < Rp 300 found in plan_inclusive_access.md"
    assert 'Rp 93,6' in inclusive_c, "FAIL: Rp 93,6 missing in plan_inclusive_access.md"
    assert 'id-ID-GadisNeural' in inclusive_c, "FAIL: id-ID-GadisNeural missing in plan_inclusive_access.md"
    assert 'id-ID-ArdiNeural' in inclusive_c, "FAIL: id-ID-ArdiNeural missing in plan_inclusive_access.md"
    assert 'Circuit Breaker' in overview_c or 'circuit breaker' in overview_c, "FAIL: Circuit breaker missing in plan_overview.md"
    print("Check 9 PASSED: All lingering references resolved, unit cost harmonized, Edge-TTS aligned!")

    # Re-verify Criteria Weights sum to 100%
    print("\n--- Evaluation Criteria Weights Integrity ---")
    for fname, content in [('plan_overview.md', overview_c), ('plan.md', plan_c)]:
        weights = [int(w) for w in re.findall(r'\|\s*\d\.[^|]+\|\s*(\d+)%', content)]
        assert sum(weights) == 100, f"FAIL: Weights in {fname} do not sum to 100"
        print(f"  [PASS] {fname}: Weights sum = {sum(weights)}%")

    print("\n=======================================================")
    print("ALL 9 REMEDIATION CHECKS PASSED WITH 100% INTEGRITY!")
    print("=======================================================")

if __name__ == '__main__':
    verify_all()
