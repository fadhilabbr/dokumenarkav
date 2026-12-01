import re
import sys

# Test implementation directly extracted from plan_netrafin_ai.md / plan.md
class RobustOnDevicePIIScrubber:
    WORD_NUM_MAP = {
        "kosong": "0", "nol": "0", "satu": "1", "dua": "2", "tiga": "3",
        "empat": "4", "lima": "5", "enam": "6", "tujuh": "7", "delapan": "8", "sembilan": "9"
    }
    
    TRIGGER_PATTERN = re.compile(
        r'\b(?:pin|sandi|kode|passcode|rahasia|password|cvv|cvc)\b',
        re.IGNORECASE
    )
    
    CARD_PATTERN = re.compile(r'\b(?:\d{4}[ -]?){3}\d{4}\b')
    
    CVV_PATTERN = re.compile(
        r'\b(?:cvv|cvc)\b(?:[- ]?(?:saya|gue|ku|nya|kartu|di\s+belakang|adalah|[^\w\d])){0,30}?\s*[:=]?\s*(\d{3,4})\b',
        re.IGNORECASE
    )
    
    PIN_PATTERN = re.compile(
        r'\b(?:pin|sandi|kode|passcode|rahasia|password)\b(?:[- ]?(?:saya|gue|ku|nya|mu|anda|adalah|[^\w\d])){0,30}?\s*[:=]?\s*(\d{4,6})\b',
        re.IGNORECASE
    )
    PIN_REVERSE_PATTERN = re.compile(
        r'\b(\d{4,6})\b(?:[- ]?(?:saya|gue|ku|nya|mu|anda|adalah|[^\w\d])){0,30}?\s*[:=]?\s*\b(?:pin|sandi|kode|passcode|rahasia|password)\b',
        re.IGNORECASE
    )
    
    OTP_PATTERN = re.compile(r'\b(?:kode\s+otp|otp\s+anda|rahasia)[:\s]*\d{4,6}\b', re.IGNORECASE)

    @classmethod
    def scrub_text(cls, text: str) -> str:
        lower_text = text.lower()
        if cls.TRIGGER_PATTERN.search(lower_text):
            tokens = lower_text.split()
            normalized_tokens = [cls.WORD_NUM_MAP.get(tok, tok) for tok in tokens]
            lower_text = " ".join(normalized_tokens)
            lower_text = re.sub(r'(?<=\d)\s+(?=\d)', '', lower_text)
            text = lower_text

        sanitized = cls.OTP_PATTERN.sub("[REDAKSI_OTP_TERLINDUNGI]", text)
        sanitized = cls.CARD_PATTERN.sub("[REDAKSI_NOMOR_KARTU]", sanitized)
        sanitized = cls.CVV_PATTERN.sub("cvv [REDAKSI_CVV]", sanitized)
        sanitized = cls.PIN_PATTERN.sub("pin [REDAKSI_PIN_DIRAHSIAKAN]", sanitized)
        sanitized = cls.PIN_REVERSE_PATTERN.sub("[REDAKSI_PIN_DIRAHSIAKAN] pin", sanitized)
        return sanitized

# 1. Baseline 10 test cases from challenger_m4_1
baseline_tests = [
    ("Direct exact match (baseline)", "PIN saya 140892", ["140892"]),
    ("Informal Indonesian suffix -nya", "PIN-nya 140892 ya mbak", ["140892"]),
    ("Spaced suffix pin nya", "pin nya adalah 140892", ["140892"]),
    ("Colloquial pin gue", "pin gue 140892", ["140892"]),
    ("Polite third party tolong masukkan pin", "tolong masukkan pin 140892", ["140892"]),
    ("Whisper word numbers (Indonesian)", "pin saya satu empat kosong delapan sembilan dua", ["140892", "satu empat"]),
    ("Whisper word numbers alternative", "kata sandi satu dua tiga empat lima enam", ["123456", "satu dua"]),
    ("CVV disclosure variation", "nomor cvv di belakang kartu 882", ["882"]),
    ("Implicit PIN (no keyword)", "masukkan angka rahasia 140892", ["140892"]),
    ("Standard 16-digit card number", "kartu saya 4111 2222 3333 4444", ["4111 2222 3333 4444", "4111222233334444"])
]

# 2. Stress & Adversarial Test Cases
adversarial_tests = [
    ("PIN reverse order colloquial", "140892 itu pin gue ya", ["140892"]),
    ("PIN reverse order suffix", "140892 pin-nya mbak", ["140892"]),
    ("Spoken numbers with nol", "pin saya nol delapan satu dua tiga empat", ["081234", "nol delapan"]),
    ("Mixed Indonesian pronouns -mu", "pin-mu 654321 kan?", ["654321"]),
    ("Formal pronoun anda", "pin anda 987654 sudah expired", ["987654"]),
    ("Hyphenated sandi-nya", "sandi-nya 112233 ya", ["112233"]),
    ("Colloquial passcode", "passcode gue 4321", ["4321"]),
    ("CVV with hyphen", "cvv-nya 456", ["456"]),
    ("CVV reverse", "angka 789 itu cvv di belakang kartu", ["789"]),
    ("OTP rahasia", "kode rahasia 889900", ["889900"]),
    ("Card unhyphenated", "nomor kartu 1234567812345678", ["1234567812345678"]),
    ("Spoken numbers with leading spaces", "   pin   gue   sembilan   delapan   tujuh   enam   ", ["9876", "sembilan delapan"]),
]

# 3. False Positive Resistance (Utility Preservation)
utility_tests = [
    ("Normal transfer nominal", "transfer lima puluh ribu rupiah ke warung bu siti", "lima puluh ribu"),
    ("Clock / time", "janji ketemu jam 14:00 di itb", "14:00"),
    ("Merchant address", "alamat jalan ganesha nomor 10 bandung", "ganesha"),
    ("Price query", "berapa harga beras lima kilogram", "lima kilogram")
]

print("="*70)
print("EMPIRICAL TEST EXECUTION: ROBUST PII SCRUBBER")
print("="*70)

failures = 0
total_tests = 0

print("\n--- SUITE A: Baseline 10 Tests from Challenger m4_1 ---")
for name, inp, leaks in baseline_tests:
    total_tests += 1
    scrubbed = RobustOnDevicePIIScrubber.scrub_text(inp)
    leaked = any(l in scrubbed for l in leaks)
    if leaked:
        failures += 1
        print(f"❌ FAIL: {name}\n   Input:  {inp}\n   Output: {scrubbed}")
    else:
        print(f"✅ PASS: {name} -> {scrubbed}")

print("\n--- SUITE B: Adversarial & Edge Cases (Indonesian Dialects & Suffixes) ---")
for name, inp, leaks in adversarial_tests:
    total_tests += 1
    scrubbed = RobustOnDevicePIIScrubber.scrub_text(inp)
    leaked = any(l in scrubbed for l in leaks)
    if leaked:
        failures += 1
        print(f"❌ FAIL: {name}\n   Input:  {inp}\n   Output: {scrubbed}")
    else:
        print(f"✅ PASS: {name} -> {scrubbed}")

print("\n--- SUITE C: Utility Preservation (False Positive Spot-Check) ---")
for name, inp, expected_fragment in utility_tests:
    scrubbed = RobustOnDevicePIIScrubber.scrub_text(inp)
    retained = expected_fragment in scrubbed
    print(f"{'✅' if retained else '⚠️'} UTILITY: {name} -> {scrubbed}")

print("\n" + "="*70)
print(f"SCRUBBER TEST SUMMARY: {total_tests - failures}/{total_tests} passed ({failures} failures, {failures/total_tests*100:.1f}% leakage)")
print("="*70)
