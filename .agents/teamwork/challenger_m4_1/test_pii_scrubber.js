// test_pii_scrubber.js
// Empirical adversarial stress testing of NetraFin AI's On-Device PII Scrubber

class OnDevicePIIScrubberProposal1 {
    // Exact implementation from plan_netrafin_ai.md lines 376-403
    static PIN_PATTERN = /\b\d{6}\b/g;
    static CVV_PATTERN = /\b\d{3,4}\b/g;
    static CARD_16_PATTERN = /\b(?:\d{4}[-\s]?){3}\d{4}\b/g;
    static OTP_PATTERN = /\b(?:kode\s+otp|otp\s+anda|rahasia)[:\s]*\d{4,6}\b/gi;

    static sanitize_transcription(raw_text) {
        let cleaned = raw_text.replace(this.OTP_PATTERN, "[REDAKSI_OTP_TERLINDUNGI]");
        cleaned = cleaned.replace(this.CARD_16_PATTERN, "[REDAKSI_NOMOR_KARTU]");
        // Menolak kalimat yang menyebutkan kata kunci PIN secara eksplisit
        if (raw_text.toLowerCase().includes("pin saya") || raw_text.toLowerCase().includes("kata sandi")) {
            cleaned = cleaned.replace(this.PIN_PATTERN, "[REDAKSI_PIN_DIRAHSIAKAN]");
        }
        return cleaned;
    }
}

class LocalPIIScrubberProposalMaster {
    // Exact implementation from plan.md lines 463-478
    static PIN_PATTERN = /\b(?:pin|sandi|kode|passcode|rahasia)\s*(?:saya|nya|adalah)?\s*[:=]?\s*(\d{4,6})\b/gi;
    static CARD_PATTERN = /\b(?:\d{4}[ -]?){3}\d{4}\b/g;
    static CVV_PATTERN = /\b(?:cvv|cvc)\s*[:=]?\s*(\d{3})\b/gi;

    static scrub_text(text) {
        let sanitized = text.replace(this.PIN_PATTERN, 'pin [REDAKSI_PIN_DIRAHSIAKAN]');
        sanitized = sanitized.replace(this.CARD_PATTERN, '[REDAKSI_NOMOR_KARTU]');
        sanitized = sanitized.replace(this.CVV_PATTERN, 'cvv [REDAKSI_CVV]');
        return sanitized;
    }
}

// Test Suite: Adversarial variations of how users disclose credentials
const testCases = [
    { name: "Direct exact match (baseline)", input: "PIN saya 140892", expectedRedacted: true },
    { name: "Informal Indonesian suffix -nya", input: "PIN-nya 140892 ya mbak", expectedRedacted: true },
    { name: "Spaced suffix 'pin nya'", input: "pin nya adalah 140892", expectedRedacted: true },
    { name: "Colloquial 'pin gue'", input: "pin gue 140892", expectedRedacted: true },
    { name: "Polite third party 'tolong masukkan pin'", input: "tolong masukkan pin 140892", expectedRedacted: true },
    { name: "Whisper word numbers (Indonesian)", input: "pin saya satu empat kosong delapan sembilan dua", expectedRedacted: true },
    { name: "Whisper word numbers alternative", input: "kata sandi satu dua tiga empat lima enam", expectedRedacted: true },
    { name: "CVV disclosure variation", input: "nomor cvv di belakang kartu 882", expectedRedacted: true },
    { name: "Implicit PIN (no keyword)", input: "masukkan angka rahasia 140892", expectedRedacted: true },
    { name: "Standard 16-digit card number", input: "kartu saya 4111 2222 3333 4444", expectedRedacted: true }
];

console.log("=================================================================");
console.log("EMPIRICAL TEST 1: PII SCRUBBER ADVERSARIAL STRESS TEST");
console.log("=================================================================\n");

console.log("--- TESTING IMPLEMENTATION A (plan_netrafin_ai.md:376) ---");
let leaksA = 0;
for (const tc of testCases) {
    const result = OnDevicePIIScrubberProposal1.sanitize_transcription(tc.input);
    const leaked = result.includes("140892") || result.includes("satu empat") || result.includes("882") || result.includes("satu dua");
    if (leaked) leaksA++;
    console.log(`[${leaked ? "FAIL (LEAK)" : "PASS"}] Case: "${tc.name}"`);
    console.log(`   Input : "${tc.input}"`);
    console.log(`   Output: "${result}"`);
}

console.log(`\nImplementation A Leaks: ${leaksA} / ${testCases.length} (${(leaksA/testCases.length*100).toFixed(1)}% leakage rate)`);

console.log("\n--- TESTING IMPLEMENTATION B (plan.md:463) ---");
let leaksB = 0;
for (const tc of testCases) {
    const result = LocalPIIScrubberProposalMaster.scrub_text(tc.input);
    const leaked = result.includes("140892") || result.includes("satu empat") || result.includes("882") || result.includes("satu dua");
    if (leaked) leaksB++;
    console.log(`[${leaked ? "FAIL (LEAK)" : "PASS"}] Case: "${tc.name}"`);
    console.log(`   Input : "${tc.input}"`);
    console.log(`   Output: "${result}"`);
}

console.log(`\nImplementation B Leaks: ${leaksB} / ${testCases.length} (${(leaksB/testCases.length*100).toFixed(1)}% leakage rate)`);
