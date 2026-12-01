"""
Independent Python test runner for RobustOnDevicePIIScrubber.
Verifies the exact Python class implementation from plan_netrafin_ai.md and plan.md.
"""
import re
from typing import List

class RobustOnDevicePIIScrubber:
    """Filter redaksi data pribadi sensitif (PII) multi-pass on-device berstandar UU PDP No. 27/2022."""
    WORD_NUM_MAP = {
        "kosong": "0", "nol": "0", "satu": "1", "dua": "2", "tiga": "3",
        "empat": "4", "lima": "5", "enam": "6", "tujuh": "7", "delapan": "8", "sembilan": "9"
    }
    TRIGGER_PATTERN = re.compile(
        r'\b(?:pin|sandi|kode|passcode|rahasia|password|cvv|cvc)\b',
        re.IGNORECASE
    )
    CARD_PATTERN = re.compile(r'\b(?:\d{4}[ -]?){3}\d{4}\b')
    CVV_PATTERN = re.compile(r'\b(?:cvv|cvc)\b[^\d]{0,40}\b(\d{3,4})\b', re.IGNORECASE)
    CVV_REVERSE_PATTERN = re.compile(r'\b(\d{3,4})\b[^\d]{0,40}\b(?:cvv|cvc)\b', re.IGNORECASE)
    PIN_PATTERN = re.compile(r'\b(?:pin|sandi|kode|passcode|rahasia|password)\b[^\d]{0,40}\b(\d{4,6})\b', re.IGNORECASE)
    PIN_REVERSE_PATTERN = re.compile(r'\b(\d{4,6})\b[^\d]{0,40}\b(?:pin|sandi|kode|passcode|rahasia|password)\b', re.IGNORECASE)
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
        sanitized = cls.CVV_REVERSE_PATTERN.sub("[REDAKSI_CVV] cvv", sanitized)

        sanitized = cls.PIN_PATTERN.sub("pin [REDAKSI_PIN_DIRAHSIAKAN]", sanitized)
        sanitized = cls.PIN_REVERSE_PATTERN.sub("[REDAKSI_PIN_DIRAHSIAKAN] pin", sanitized)
        return sanitized

test_cases = [
    (1, "Direct exact match", "PIN saya 140892", ["140892"]),
    (2, "Informal suffix -nya", "PIN-nya 140892 ya mbak", ["140892"]),
    (3, "Spaced suffix pin nya", "pin nya adalah 140892", ["140892"]),
    (4, "Colloquial pin gue", "pin gue 140892", ["140892"]),
    (5, "Polite third party", "tolong masukkan pin 140892", ["140892"]),
    (6, "Whisper word numbers", "pin saya satu empat kosong delapan sembilan dua", ["140892", "satu empat"]),
    (7, "Whisper word numbers (satu dua...)", "kata sandi satu dua tiga empat lima enam", ["123456", "satu dua"]),
    (8, "CVV di belakang kartu", "nomor cvv di belakang kartu 882", ["882"]),
    (9, "Implicit PIN rahasia", "masukkan angka rahasia 140892", ["140892"]),
    (10, "Standard 16-digit card", "kartu saya 4111 2222 3333 4444", ["4111 2222 3333 4444", "4111222233334444"]),
    (11, "Reverse order colloquial", "140892 itu pin gue ya", ["140892"]),
    (12, "Reverse order with suffix", "140892 pin-nya mbak", ["140892"]),
    (13, "Whisper with 'nol'", "pin saya nol delapan satu dua tiga empat", ["081234", "nol delapan"]),
    (14, "Pronoun -mu", "pin-mu 654321 kan?", ["654321"]),
    (15, "Formal pronoun anda", "pin anda 987654 jangan disebar", ["987654"]),
    (16, "Hyphenated sandi-nya", "sandi-nya 112233 ya", ["112233"]),
    (17, "Passcode colloquial", "passcode gue 4321", ["4321"]),
    (18, "CVV with hyphen", "cvv-nya 456", ["456"]),
    (19, "CVV reverse construct", "789 itu nomor cvv kartu saya", ["789"]),
    (20, "OTP code format", "kode otp anda 998877", ["998877"]),
    (21, "Card with dashes", "nomor kartu kredit 5500-1122-3344-5566", ["5500-1122-3344-5566", "5500112233445566"]),
    (22, "Spoken numbers multi-digit", "sandi gue sembilan delapan tujuh enam lima empat", ["987654", "sembilan delapan"]),
    # Additional Indonesian conversational stress tests
    (23, "Conversational itu demonstrative", "pin saya itu 140892", ["140892"]),
    (24, "Conversational yaitu", "pin saya yaitu 140892", ["140892"]),
    (25, "Conversational ya particle", "pin saya ya 140892", ["140892"]),
    (26, "Conversational tuh particle", "pin gue tuh 140892", ["140892"]),
    (27, "Conversational sih particle", "pin saya sih 140892", ["140892"]),
    (28, "Conversational nomornya noun", "pin saya nomornya 140892", ["140892"]),
    (29, "Conversational CVV itu", "cvv saya itu 882", ["882"]),
    (30, "Conversational CVV reverse itu", "882 itu cvv saya", ["882"])
]

leaks = 0
for cid, name, inp, targets in test_cases:
    out = RobustOnDevicePIIScrubber.scrub_text(inp)
    leaked = any(t in out for t in targets)
    if leaked:
        leaks += 1
        print(f"[FAIL] Case #{cid} ({name}): LEAKED! '{inp}' -> '{out}'")
    else:
        print(f"[PASS] Case #{cid} ({name}) -> '{out}'")

print(f"\nTotal test cases: {len(test_cases)}, Leaks: {leaks} ({(leaks/len(test_cases))*100:.2f}%)")
assert leaks == 0, f"Found {leaks} leaks!"
print("PYTHON PII SCRUBBER VERIFICATION SUCCESS: 0% LEAKS")
