import sys
import os
import subprocess

auditor_dir = r"d:\projects_vsssl\ARKAVIDIA\.agents\teamwork\victory_auditor_1"

def run_suite():
    print("================================================================================")
    print("       HACKVIDIA 11.0 MASTER PROJECT PLAN - CANONICAL AUDIT TEST SUITE         ")
    print("================================================================================")
    
    scripts = [
        ("Phase A & B: Forensic & Facade Integrity Scan", "test_forensics.py"),
        ("Phase C: Core Requirements Compliance (R1-R4)", "test_requirements_compliance.py"),
        ("Phase C: Deep Adversarial & Acceptance Criteria", "test_deep_adversarial.py")
    ]
    
    all_passed = True
    for title, script in scripts:
        script_path = os.path.join(auditor_dir, script)
        print(f"\n>>> Running: {title} ({script})...")
        res = subprocess.run([sys.executable, script_path], capture_output=True, text=True)
        print(res.stdout)
        if res.returncode != 0 or "FAIL" in res.stdout or "REJECTED" in res.stdout:
            print(f"FAILED: {script}")
            if res.stderr:
                print(res.stderr)
            all_passed = False
        else:
            print(f">>> Result: PASS")
            
    print("\n================================================================================")
    print(f"CANONICAL SUITE FINAL RESULT: {'ALL TESTS PASSED' if all_passed else 'TESTS FAILED'}")
    print("================================================================================")
    return 0 if all_passed else 1

if __name__ == "__main__":
    sys.exit(run_suite())
