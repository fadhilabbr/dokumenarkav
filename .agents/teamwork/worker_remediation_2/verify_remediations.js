const fs = require('fs');

// 1. Verify PII Scrubber Logic
const WORD_NUM_MAP = {
    'kosong': '0', 'nol': '0', 'satu': '1', 'dua': '2', 'tiga': '3',
    'empat': '4', 'lima': '5', 'enam': '6', 'tujuh': '7', 'delapan': '8', 'sembilan': '9'
};

const TRIGGER_PATTERN = /\b(?:pin|sandi|kode|passcode|rahasia|password|cvv|cvc)\b/i;
const CARD_PATTERN = /\b(?:\d{4}[ -]?){3}\d{4}\b/g;
const CVV_PATTERN = /\b(?:cvv|cvc)\b(?:[- ]?(?:saya|gue|ku|nya|kartu|di\s+belakang|adalah|[^\w\d])){0,30}?\s*[:=]?\s*(\d{3,4})\b/gi;
const PIN_PATTERN = /\b(?:pin|sandi|kode|passcode|rahasia|password)\b(?:[- ]?(?:saya|gue|ku|nya|mu|anda|adalah|[^\w\d])){0,30}?\s*[:=]?\s*(\d{4,6})\b/gi;
const PIN_REVERSE_PATTERN = /\b(\d{4,6})\b(?:[- ]?(?:saya|gue|ku|nya|mu|anda|adalah|[^\w\d])){0,30}?\s*[:=]?\s*\b(?:pin|sandi|kode|passcode|rahasia|password)\b/gi;
const OTP_PATTERN = /\b(?:kode\s+otp|otp\s+anda|rahasia)[:\s]*\d{4,6}\b/gi;

function scrub(text) {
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
    sanitized = sanitized.replace(PIN_PATTERN, 'pin [REDAKSI_PIN_DIRAHSIAKAN]');
    sanitized = sanitized.replace(PIN_REVERSE_PATTERN, '[REDAKSI_PIN_DIRAHSIAKAN] pin');
    return sanitized;
}

const testCases = [
    { name: 'Direct exact match (baseline)', input: 'PIN saya 140892' },
    { name: 'Informal Indonesian suffix -nya', input: 'PIN-nya 140892 ya mbak' },
    { name: 'Spaced suffix pin nya', input: 'pin nya adalah 140892' },
    { name: 'Colloquial pin gue', input: 'pin gue 140892' },
    { name: 'Polite third party tolong masukkan pin', input: 'tolong masukkan pin 140892' },
    { name: 'Whisper word numbers (Indonesian)', input: 'pin saya satu empat kosong delapan sembilan dua' },
    { name: 'Whisper word numbers alternative', input: 'kata sandi satu dua tiga empat lima enam' },
    { name: 'CVV disclosure variation', input: 'nomor cvv di belakang kartu 882' },
    { name: 'Implicit PIN (no keyword)', input: 'masukkan angka rahasia 140892' },
    { name: 'Standard 16-digit card number', input: 'kartu saya 4111 2222 3333 4444' }
];

console.log('=== TEST 1: PII SCRUBBER SUITE (10 CASES) ===');
let leaks = 0;
for (const tc of testCases) {
    const res = scrub(tc.input);
    const leaked = res.includes('140892') || res.includes('satu empat') || res.includes('882') || res.includes('satu dua') || res.includes('123456');
    if (leaked) leaks++;
    console.log(`[${leaked ? 'FAIL' : 'PASS'}] ${tc.name} -> ${res}`);
}
console.log('Total Leaks: ' + leaks + ' / ' + testCases.length);

console.log('\n=== TEST 2: FILE CONTENT AUDIT ===');
const netrafin = fs.readFileSync('plan_netrafin_ai.md', 'utf8');
const medisasih = fs.readFileSync('plan_medisasih_ai.md', 'utf8');
const masterPlan = fs.readFileSync('plan.md', 'utf8');

console.log('NetraFin has RobustOnDevicePIIScrubber:', netrafin.includes('RobustOnDevicePIIScrubber'));
console.log('NetraFin has Tier-1 Primary Defense NMID:', netrafin.includes('Tier-1 Primary Defense') && netrafin.includes('00020101021126'));
console.log('NetraFin has Tier-2 Secondary Heuristic Macro:', netrafin.includes('Tier-2 Secondary Heuristic') && netrafin.includes('1,0 mm'));
console.log('NetraFin has Optimistic Haptic Tick:', netrafin.includes('Navigator.vibrate(30)') && netrafin.includes('t = 50'));
console.log('NetraFin has calibrated 2.500 ms Circuit Breaker:', netrafin.includes('2.500 ms'));

console.log('Master Plan has RobustOnDevicePIIScrubber:', masterPlan.includes('RobustOnDevicePIIScrubber'));
console.log('Master Plan has timeout=2.50:', masterPlan.includes('timeout=2.50'));
console.log('Master Plan has Tier-1 Primary Defense NMID:', masterPlan.includes('Tier-1 Primary Defense') && masterPlan.includes('00020101021126'));
console.log('Master Plan has Optimistic Haptic Tick:', masterPlan.includes('Navigator.vibrate(30)') && masterPlan.includes('t = 50'));

console.log('MedisAsih has 780 ms Whisper VAD:', medisasih.includes('780 ms') && medisasih.includes('VAD 2.8s audio'));
console.log('MedisAsih has async background tasks delivery:', medisasih.includes('asinkron di latar belakang') || medisasih.includes('asyncio background task'));
console.log('MedisAsih has reconciled 1.530 ms total:', medisasih.includes('1.530 ms'));
