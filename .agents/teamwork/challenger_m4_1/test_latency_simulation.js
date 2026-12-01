// test_latency_simulation.js
// Monte Carlo Latency & Circuit Breaker Sensitivity Analysis for NetraFin AI & MedisAsih AI

function sampleLogNormal(mean, stdDev) {
    // Box-Muller transform
    const u1 = Math.random();
    const u2 = Math.random();
    const z = Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(2.0 * Math.PI * u2);
    // Convert to log-normal parameters
    const var_val = stdDev * stdDev;
    const mu = Math.log((mean * mean) / Math.sqrt(var_val + mean * mean));
    const sigma = Math.sqrt(Math.log(var_val / (mean * mean) + 1));
    return Math.exp(mu + sigma * z);
}

function simulateNetraFinTransaction(networkCondition = "4g_indoor") {
    // 1. Client-side alignment & local preprocessing
    const t_client = sampleLogNormal(40, 10); // ms

    // 2. Network uplink (140 KB image upload + handshake)
    let t_uplink;
    if (networkCondition === "5g_ideal") {
        t_uplink = sampleLogNormal(80, 20);
    } else if (networkCondition === "4g_indoor") {
        t_uplink = sampleLogNormal(220, 80); // typical indoor warung 4G
    } else { // congested_venue_itb
        t_uplink = sampleLogNormal(550, 250); // crowded ITB hall
    }

    // 3. Gemini 1.5 Flash Vision API call
    // Benchmark: p50 = 680ms, p90 = 1100ms, p99 = 1900ms
    const t_gemini_vision = sampleLogNormal(720, 220);

    // 4. Whisper STT API call (3s audio)
    // Benchmark: p50 = 420ms, p90 = 750ms
    const t_whisper = sampleLogNormal(450, 150);

    // If Whisper and Gemini run concurrently vs sequentially:
    // Sequential: t_whisper + t_gemini
    // Concurrent: max(t_whisper, t_gemini)
    const t_ai_concurrent = Math.max(t_whisper, t_gemini_vision);
    const t_ai_sequential = t_whisper + t_gemini_vision;

    // 5. Reasoning & Pydantic validation (gpt-4o-mini if separate)
    const t_reasoning = sampleLogNormal(180, 50);

    // 6. Edge-TTS synthesis
    const t_tts = sampleLogNormal(180, 40);

    // 7. Network downlink (Audio payload ~25 KB)
    const t_downlink = sampleLogNormal(60, 20);

    return {
        total_concurrent: t_client + t_uplink + t_ai_concurrent + t_reasoning + t_tts + t_downlink,
        total_sequential: t_client + t_uplink + t_ai_sequential + t_reasoning + t_tts + t_downlink,
        components: { t_client, t_uplink, t_gemini_vision, t_whisper, t_reasoning, t_tts, t_downlink }
    };
}

const N = 10000;
const conditions = ["5g_ideal", "4g_indoor", "congested_venue_itb"];
const CIRCUIT_BREAKER_LIMIT = 1500; // ms

console.log("=================================================================");
console.log(`EMPIRICAL TEST 2: MONTE CARLO LATENCY SIMULATION (N = ${N})`);
console.log(`Circuit Breaker Threshold: ${CIRCUIT_BREAKER_LIMIT} ms`);
console.log("=================================================================\n");

for (const cond of conditions) {
    let trippedConcurrent = 0;
    let trippedSequential = 0;
    let sumConcurrent = 0;
    let sumSequential = 0;
    let maxConc = 0;
    let minConc = 999999;
    const latenciesConc = [];

    for (let i = 0; i < N; i++) {
        const sim = simulateNetraFinTransaction(cond);
        const tc = sim.total_concurrent;
        const ts = sim.total_sequential;

        latenciesConc.push(tc);
        sumConcurrent += tc;
        sumSequential += ts;
        if (tc > CIRCUIT_BREAKER_LIMIT) trippedConcurrent++;
        if (ts > CIRCUIT_BREAKER_LIMIT) trippedSequential++;
        if (tc > maxConc) maxConc = tc;
        if (tc < minConc) minConc = tc;
    }

    latenciesConc.sort((a, b) => a - b);
    const p50 = latenciesConc[Math.floor(N * 0.50)];
    const p90 = latenciesConc[Math.floor(N * 0.90)];
    const p95 = latenciesConc[Math.floor(N * 0.95)];
    const p99 = latenciesConc[Math.floor(N * 0.99)];

    console.log(`ENVIRONMENT: ${cond.toUpperCase()}`);
    console.log(`  Concurrent Pipeline (Gemini || Whisper):`);
    console.log(`    Mean Latency   : ${(sumConcurrent / N).toFixed(1)} ms`);
    console.log(`    Median (P50)   : ${p50.toFixed(1)} ms`);
    console.log(`    P90 Latency    : ${p90.toFixed(1)} ms`);
    console.log(`    P95 Latency    : ${p95.toFixed(1)} ms`);
    console.log(`    P99 Latency    : ${p99.toFixed(1)} ms`);
    console.log(`    Min / Max      : ${minConc.toFixed(1)} ms / ${maxConc.toFixed(1)} ms`);
    console.log(`    Circuit Breaker Trigger Rate (<1500ms SLA breach): ${(trippedConcurrent / N * 100).toFixed(2)}%`);
    console.log(`  Sequential Pipeline (if Whisper precedes Gemini):`);
    console.log(`    Mean Latency   : ${(sumSequential / N).toFixed(1)} ms`);
    console.log(`    Circuit Breaker Trigger Rate: ${(trippedSequential / N * 100).toFixed(2)}%\n`);
}
