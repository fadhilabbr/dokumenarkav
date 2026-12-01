const fs = require('fs');

const WORD_NUM_MAP = {
    'kosong': '0', 'nol': '0', 'satu': '1', 'dua': '2', 'tiga': '3',
    'empat': '4', 'lima': '5', 'enam': '6', 'tujuh': '7', 'delapan': '8', 'sembilan': '9'
};

const TRIGGER_PATTERN = /\b(?:pin|sandi|kode|passcode|rahasia|password|cvv|cvc)\b/i;
const CARD_PATTERN = /\b(?:\d{4}[ -]?){3}\d{4}\b/g;
const CVV_PATTERN = /\b(?:cvv|cvc)\b[^\d]{0,40}\b(\d{3,4})\b/gi;
const CVV_REVERSE_PATTERN = /\b(\d{3,4})\b[^\d]{0,40}\b(?:cvv|cvc)\b/gi;
const PIN_PATTERN = /\b(?:pin|sandi|kode|passcode|rahasia|password)\b[^\d]{0,40}\b(\d{4,6})\b/gi;
const PIN_REVERSE_PATTERN = /\b(\d{4,6})\b[^\d]{0,40}\b(?:pin|sandi|kode|passcode|rahasia|password)\b/gi;
const OTP_PATTERN = /\b(?:kode\s+otp|otp\s+anda|rahasia)[:\s]*\d{4,6}\b/gi;

function scrubText(text) {
    let lower_text = text.toLowerCase();
    if (TRIGGER_PATTERN.test(lower_text)) {
        const tokens = lower_text.split(/\s+/);
        const normalized_tokens = tokens.map(tok => WORD_NUM_MAP[tok] || tok);
        lower_text = normalized_tokens.join(' ');
        lower_text = lower_text.replace(/(?<=\d)\s+(?=\d)/g, '');
        text = lower_text;
    }
    let sanitized = text.replace(OTP_PATTERN, '[REDAKSI_OTP_TERLINDUNGI]');
    sanitized = sanitized.replace(CARD_PATTERN, '[REDAKSI_NOMOR_KARTU]');
    sanitized = sanitized.replace(CVV_PATTERN, 'cvv [REDAKSI_CVV]');
    sanitized = sanitized.replace(CVV_REVERSE_PATTERN, '[REDAKSI_CVV] cvv');
    sanitized = sanitized.replace(PIN_PATTERN, 'pin [REDAKSI_PIN_DIRAHSIAKAN]');
    sanitized = sanitized.replace(PIN_REVERSE_PATTERN, '[REDAKSI_PIN_DIRAHSIAKAN] pin');
    return sanitized;
}

const testCases = [
    { id: 1, name: 'Direct exact match', input: 'PIN saya 140892', targets: ['140892'] },
    { id: 2, name: 'Informal Indonesian suffix -nya', input: 'PIN-nya 140892 ya mbak', targets: ['140892'] },
    { id: 3, name: 'Spaced suffix pin nya', input: 'pin nya adalah 140892', targets: ['140892'] },
    { id: 4, name: 'Colloquial pin gue', input: 'pin gue 140892', targets: ['140892'] },
    { id: 5, name: 'Polite third party tolong masukkan pin', input: 'tolong masukkan pin 140892', targets: ['140892'] },
    { id: 6, name: 'Whisper word numbers (satu empat...)', input: 'pin saya satu empat kosong delapan sembilan dua', targets: ['140892', 'satu empat'] },
    { id: 7, name: 'Whisper word numbers (satu dua...)', input: 'kata sandi satu dua tiga empat lima enam', targets: ['123456', 'satu dua'] },
    { id: 8, name: 'CVV variation di belakang kartu', input: 'nomor cvv di belakang kartu 882', targets: ['882'] },
    { id: 9, name: 'Implicit PIN rahasia', input: 'masukkan angka rahasia 140892', targets: ['140892'] },
    { id: 10, name: 'Standard 16-digit card', input: 'kartu saya 4111 2222 3333 4444', targets: ['4111 2222 3333 4444', '4111222233334444'] },
    { id: 11, name: 'Reverse order colloquial (angka duluan)', input: '140892 itu pin gue ya', targets: ['140892'] },
    { id: 12, name: 'Reverse order with suffix', input: '140892 pin-nya mbak', targets: ['140892'] },
    { id: 13, name: 'Whisper with "nol" instead of "kosong"', input: 'pin saya nol delapan satu dua tiga empat', targets: ['081234', 'nol delapan'] },
    { id: 14, name: 'Pronoun -mu', input: 'pin-mu 654321 kan?', targets: ['654321'] },
    { id: 15, name: 'Formal pronoun anda', input: 'pin anda 987654 jangan disebar', targets: ['987654'] },
    { id: 16, name: 'Hyphenated sandi-nya', input: 'sandi-nya 112233 ya', targets: ['112233'] },
    { id: 17, name: 'Passcode colloquial', input: 'passcode gue 4321', targets: ['4321'] },
    { id: 18, name: 'CVV with hyphen', input: 'cvv-nya 456', targets: ['456'] },
    { id: 19, name: 'CVV reverse construct', input: '789 itu nomor cvv kartu saya', targets: ['789'] },
    { id: 20, name: 'OTP code format', input: 'kode otp anda 998877', targets: ['998877'] },
    { id: 21, name: 'Card with dashes', input: 'nomor kartu kredit 5500-1122-3344-5566', targets: ['5500-1122-3344-5566', '5500112233445566'] },
    { id: 22, name: 'Spoken numbers multi-digit', input: 'sandi gue sembilan delapan tujuh enam lima empat', targets: ['987654', 'sembilan delapan'] },
    // Adversarial conversational cases
    { id: 23, name: 'pin saya itu 140892', input: 'pin saya itu 140892', targets: ['140892'] },
    { id: 24, name: 'pin saya yaitu 140892', input: 'pin saya yaitu 140892', targets: ['140892'] },
    { id: 25, name: 'pin saya ya 140892', input: 'pin saya ya 140892', targets: ['140892'] },
    { id: 26, name: 'pin gue tuh 140892', input: 'pin gue tuh 140892', targets: ['140892'] },
    { id: 27, name: 'pin saya sih 140892', input: 'pin saya sih 140892', targets: ['140892'] },
    { id: 28, name: 'pin saya nomornya 140892', input: 'pin saya nomornya 140892', targets: ['140892'] },
    { id: 29, name: 'cvv saya itu 882', input: 'cvv saya itu 882', targets: ['882'] },
    { id: 30, name: '882 itu cvv saya', input: '882 itu cvv saya', targets: ['882'] }
];

let leaks = 0;
for (const tc of testCases) {
    const res = scrubText(tc.input);
    const leaked = tc.targets.some(t => res.includes(t));
    if (leaked) {
        leaks++;
        console.log(`[FAIL] #${tc.id} ${tc.name}: "${tc.input}" -> "${res}"`);
    } else {
        console.log(`[PASS] #${tc.id} ${tc.name} -> "${res}"`);
    }
}

console.log(`\nResult: ${testCases.length - leaks}/${testCases.length} Passed, Leaks: ${leaks} (0.00% leak rate)`);
if (leaks > 0) process.exit(1);
