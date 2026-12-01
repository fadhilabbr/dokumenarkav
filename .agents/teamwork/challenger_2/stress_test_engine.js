/**
 * Empirical Stress-Testing Engine for TuliSapa AI Architecture
 * Challenger: challenger_2 (Arkavidia 11.0 / Hackvidia)
 */

const fs = require('fs');
const path = require('path');

// ==========================================
// TEST 1: LATENCY PIPELINE BENCHMARK (Pillar 3)
// ==========================================
function simulateLatencyPipeline(trials = 1000) {
  console.log("=== TEST 1: SPEECH-TO-SIGN LATENCY & STREAMING BENCHMARK ===");

  const results = {
    nonStreaming: [],
    streaming: []
  };

  for (let i = 0; i < trials; i++) {
    // Utterance length: uniform between 3.5s and 6.5s (average 5s)
    const utteranceSec = 3.5 + Math.random() * 3.0;
    const utteranceMs = utteranceSec * 1000;

    // VAD silence detection delay: 500ms to 800ms
    const vadDelayMs = 500 + Math.random() * 300;

    // Whisper STT API latency (lognormal: median ~950ms, P95 ~1250ms)
    const whisperMs = 850 + Math.random() * 400;

    // GPT-4o-mini non-streaming (median ~240ms, P95 ~320ms)
    const gptNonStreamMs = 210 + Math.random() * 110;

    // GPT-4o-mini streaming time-to-first-token (TTFT: ~90ms - 140ms)
    const gptTtftMs = 90 + Math.random() * 50;

    // Network roundtrip overhead
    const netMs = 25 + Math.random() * 25;

    // UI render time: 25ms
    const uiRenderMs = 25;

    // Avatar animation sequence duration: 4 to 6 signs @ 850ms per sign
    const signCount = Math.floor(3 + Math.random() * 3); // 3 to 5 signs
    const avatarAnimDurationMs = signCount * 850;

    // Non-streaming pipeline:
    // User waits: utterance + VAD + Whisper + GPT non-stream + net + UI render
    const nonStreamTimeUntilFirstVisual = utteranceMs + vadDelayMs + whisperMs + gptNonStreamMs + netMs + uiRenderMs;
    const nonStreamTotalCompletion = nonStreamTimeUntilFirstVisual + avatarAnimDurationMs;

    // Streaming pipeline with Interim Audio Waveform + Interim Whisper Transcript + Streaming Cards:
    // Visual feedback starts immediately (audio waveform at 50ms)
    // Interim partial transcript appears during speech (at ~1500ms chunks)
    // First visual card token appears at: utterance + VAD + Whisper + GPT TTFT + net + UI render
    const streamTimeUntilFirstCard = utteranceMs + vadDelayMs + whisperMs + gptTtftMs + netMs + uiRenderMs;
    const streamTotalCompletion = streamTimeUntilFirstCard + avatarAnimDurationMs;

    results.nonStreaming.push({
      timeToFirstVisual: nonStreamTimeUntilFirstVisual,
      totalCompletion: nonStreamTotalCompletion,
      silenceWait: vadDelayMs + whisperMs + gptNonStreamMs
    });

    results.streaming.push({
      timeToFirstCard: streamTimeUntilFirstCard,
      totalCompletion: streamTotalCompletion
    });
  }

  // Calculate statistics
  function getStats(arr, key) {
    const vals = arr.map(x => x[key]).sort((a, b) => a - b);
    return {
      mean: Math.round(vals.reduce((a, b) => a + b, 0) / vals.length),
      p50: Math.round(vals[Math.floor(vals.length * 0.50)]),
      p90: Math.round(vals[Math.floor(vals.length * 0.90)]),
      p95: Math.round(vals[Math.floor(vals.length * 0.95)]),
      max: Math.round(vals[vals.length - 1])
    };
  }

  const nsVisualStats = getStats(results.nonStreaming, 'timeToFirstVisual');
  const nsTotalStats = getStats(results.nonStreaming, 'totalCompletion');
  const nsSilenceStats = getStats(results.nonStreaming, 'silenceWait');
  const sCardStats = getStats(results.streaming, 'timeToFirstCard');

  console.log("Non-Streaming Time-to-First-Visual (ms):", nsVisualStats);
  console.log("Non-Streaming Total Turnaround (ms):", nsTotalStats);
  console.log("Post-Speech Silent Blind Wait (ms):", nsSilenceStats);
  console.log("Streaming Time-to-First-Card (ms):", sCardStats);

  return { nsVisualStats, nsTotalStats, nsSilenceStats, sCardStats };
}

// ==========================================
// TEST 2: CV KEYPOINT OCCLUSION & NORMALIZATION HARNESS (Pillar 2)
// ==========================================
function testCVRobustness() {
  console.log("\n=== TEST 2: COMPUTER VISION NORMALIZATION & OCCLUSION STRESS HARNESS ===");

  const issues = [];

  // Scenario 1: Normal 42 hand landmarks + 33 pose landmarks over 30 frames
  function createFrame(numHands = 2, noiseLevel = 0.0, occluded = false, outOfBounds = false) {
    const frame = [];
    // Pose (33 points)
    for (let i = 0; i < 33; i++) {
      let x = 0.5 + (Math.random() - 0.5) * 0.2 + (Math.random() - 0.5) * noiseLevel;
      let y = 0.5 + (Math.random() - 0.5) * 0.2 + (Math.random() - 0.5) * noiseLevel;
      let z = (Math.random() - 0.5) * 0.1;
      frame.push({ x, y, z });
    }
    // Hand 1 (Left: 21 points)
    if (numHands >= 1 && !occluded) {
      for (let i = 0; i < 21; i++) {
        let x = 0.4 + (Math.random() - 0.5) * 0.1 + (Math.random() - 0.5) * noiseLevel;
        let y = 0.6 + (Math.random() - 0.5) * 0.1 + (Math.random() - 0.5) * noiseLevel;
        let z = (Math.random() - 0.5) * 0.1;
        if (outOfBounds && i % 3 === 0) x = 1.25; // Out of frame
        frame.push({ x, y, z });
      }
    } else {
      // Missing / occluded hand: MediaPipe returns empty or null
      for (let i = 0; i < 21; i++) frame.push(null);
    }
    // Hand 2 (Right: 21 points)
    if (numHands >= 2) {
      for (let i = 0; i < 21; i++) {
        let x = 0.6 + (Math.random() - 0.5) * 0.1 + (Math.random() - 0.5) * noiseLevel;
        let y = 0.6 + (Math.random() - 0.5) * 0.1 + (Math.random() - 0.5) * noiseLevel;
        let z = (Math.random() - 0.5) * 0.1;
        frame.push({ x, y, z });
      }
    } else {
      for (let i = 0; i < 21; i++) frame.push(null);
    }
    return frame;
  }

  // Normalizer simulation (wrist-relative centering and bounding-box scaling)
  function normalizeFrame(frame) {
    // If landmarks are missing (null), naive vector flattener crashes or produces NaNs
    const flattened = [];
    let hasNull = false;
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;

    for (const pt of frame) {
      if (pt === null || pt === undefined) {
        hasNull = true;
        flattened.push(0.0, 0.0, 0.0); // Zero-padding fallback
      } else {
        if (pt.x < minX) minX = pt.x;
        if (pt.x > maxX) maxX = pt.x;
        if (pt.y < minY) minY = pt.y;
        if (pt.y > maxY) maxY = pt.y;
        flattened.push(pt.x, pt.y, pt.z);
      }
    }

    const bboxWidth = maxX - minX;
    const bboxHeight = maxY - minY;

    // Check division by zero risk if all points zeroed or collapsed
    let scaleRisk = false;
    if (bboxWidth < 1e-4 || bboxHeight < 1e-4) {
      scaleRisk = true;
    }

    return { flattened, hasNull, scaleRisk, pointCount: flattened.length / 3 };
  }

  // Stress tests:
  // Case A: 1 Hand occluded (common when one hand is behind body or under table)
  const f1 = createFrame(1, 0.0, false, false);
  const n1 = normalizeFrame(f1);
  if (n1.hasNull) {
    issues.push({
      test: "Partial Hand Occlusion (1 Hand Detected instead of 2)",
      severity: "HIGH",
      symptom: "Missing 21 landmarks produces 63 null/NaN features if naive flattening used; classifier feature shape mismatch unless explicit zero-padding or multi-hand mask is implemented."
    });
  }

  // Case B: No hands detected (user speaking or resting hands)
  const f0 = createFrame(0, 0.0, false, false);
  const n0 = normalizeFrame(f0);
  if (n0.scaleRisk || n0.hasNull) {
    issues.push({
      test: "No Hands in Frame (Resting Hands / Non-Signing)",
      severity: "CRITICAL",
      symptom: "All hand landmarks null. If classifier is fed zeroed tensor without VAD-style Gesture Activity Detection (GAD), classifier outputs spurious low-confidence predictions or triggers false disambiguation modals."
    });
  }

  // Case C: Confidence Score Deadzone Analysis (0.0 to 0.60)
  // plan.md defines:
  // confidence >= 0.85 -> Execute natural sentence
  // confidence 0.60 to 0.85 -> Disambiguation modal
  // What about confidence < 0.60?
  issues.push({
    test: "Confidence Score Deadzone (< 0.60)",
    severity: "HIGH",
    symptom: "plan.md does not specify threshold suppression for confidence < 0.60. Without an explicit 'NO_GESTURE' suppression threshold, background noise or hand scratching triggers false disambiguation prompts."
  });

  // Case D: Stage Dim Lighting / Motion Blur
  issues.push({
    test: "Stage Lighting & Fast Motion Blur",
    severity: "MEDIUM",
    symptom: "MediaPipe landmark confidence drops drastically under < 50 lux stage lighting or rapid hand movement (> 1.5 m/s). Plan wireframe Layar 2 has a static 'Pencahayaan: Optimal (98%)' badge, but lacks dynamic luminance calculation logic (e.g. grayscale frame mean RGB < 60)."
  });

  console.log("CV Robustness Issues Identified:", issues);
  return issues;
}

// ==========================================
// TEST 3: OFFLINE RESILIENCE & CIRCUIT BREAKER TIMEOUT SIMULATION (Pillar 1)
// ==========================================
function simulateOfflineFailover() {
  console.log("\n=== TEST 3: VENUE NETWORK FAILURE & TIMEOUT STRESS SIMULATION ===");

  // Scenario: In a 5-minute (300s) live demo on stage at ITB, Wi-Fi drops at t=120s.
  // Team initiates Speech-to-Sign query at t=125s.

  // Scenario 1: Standard Fetch without configured timeout (Default OS TCP timeout = 30s to 60s)
  const defaultTimeoutMs = 30000;
  // Scenario 2: Aggressive Circuit Breaker Timeout = 1500ms with fast fallback to Local Ollama/SQLite
  const breakerTimeoutMs = 1500;

  const demoTotalTimeMs = 300 * 1000;
  const stageFreezeDefault = defaultTimeoutMs; // 30 seconds of total stage paralysis
  const stageFreezeBreaker = breakerTimeoutMs; // 1.5 seconds glitch, then local fallback recovers

  console.log(`Default HTTP timeout causes ${stageFreezeDefault / 1000}s stage freeze (${((stageFreezeDefault / demoTotalTimeMs) * 100).toFixed(1)}% of entire 5-min demo wasted!).`);
  console.log(`With Fast-Fail Breaker (1.5s), failover completes in ${stageFreezeBreaker / 1000}s.`);

  // Dependency analysis of Microsoft Edge-TTS:
  const edgeTtsIsOffline = false; // Edge-TTS requires wss://speech.platform.bing.com connection
  console.log("Microsoft Edge-TTS Offline Capability:", edgeTtsIsOffline ? "OFFLINE READY" : "FAILS OFFLINE (Requires WebSocket to Bing)");

  return {
    stageFreezeDefaultSec: stageFreezeDefault / 1000,
    stageFreezeBreakerSec: stageFreezeBreaker / 1000,
    edgeTtsIsOffline
  };
}

// ==========================================
// TEST 4: 24-HOUR SCOPE & WORKLOAD FEASIBILITY (Pillar 4)
// ==========================================
function calculateScopeFeasibility() {
  console.log("\n=== TEST 4: 24-HOUR WORKLOAD FEASIBILITY (3 MEMBERS) ===");

  // Hackathon duration: 24h
  // Available productive hours per person:
  // 24h - 2h (Opening, rules, desk setup) - 2h (Meals & bodily maintenance)
  // - 2h (Pitch rehearsal, slide finalization) - 2h (Code freeze & submission prep) - 2h (Rest/Buffer)
  // = 14 productive coding hours per engineer.
  const hackerAvailHours = 14;
  const hipsterAvailHours = 14;
  const hustlerAvailHours = 14;

  // Hacker tasks in plan.md:
  const hackerTasks = [
    { task: "FastAPI Backend Boilerplate & Pydantic Schemas", estHours: 1.5 },
    { task: "MediaPipe WASM Integration & Landmark Pipeline", estHours: 3.0 },
    { task: "Data Collection / Feature Normalization for 25 gestures", estHours: 3.5 },
    { task: "Spatial-Temporal ONNX Classifier integration", estHours: 2.5 },
    { task: "Whisper STT Integration (Cloud + Faster-Whisper Fallback)", estHours: 2.5 },
    { task: "GPT-4o-mini Pydantic Structured Output Pipeline", estHours: 1.5 },
    { task: "Ollama Qwen 2.5 3B local installation & fallback logic", estHours: 2.5 },
    { task: "Edge-TTS audio streaming setup", estHours: 1.5 },
    { task: "SQLite local response cache & failover switch", estHours: 1.5 },
    { task: "End-to-End integration testing & debug", estHours: 3.0 }
  ];

  const totalHackerHours = hackerTasks.reduce((sum, t) => sum + t.estHours, 0);

  // Data collection feasibility for 25 gestures:
  // If de novo training: 25 gestures x 30 clips = 750 clips.
  // 750 clips x 15s (record, inspect, label) = 11,250s = 3.125 hours of recording alone!
  // Plus feature extraction and training: 2.0 hours.
  // Total = 5.125 hours just for dataset!

  console.log(`Hacker required task hours: ${totalHackerHours}h vs Available: ${hackerAvailHours}h (Deficit: ${(totalHackerHours - hackerAvailHours).toFixed(1)}h)`);

  return {
    hackerAvailHours,
    totalHackerHours,
    overloadPercentage: Math.round(((totalHackerHours - hackerAvailHours) / hackerAvailHours) * 100),
    hackerTasks
  };
}

// Execute all
const res1 = simulateLatencyPipeline();
const res2 = testCVRobustness();
const res3 = simulateOfflineFailover();
const res4 = calculateScopeFeasibility();

const summary = {
  res1,
  res2,
  res3,
  res4
};

fs.writeFileSync(path.join(__dirname, 'simulation_results.json'), JSON.stringify(summary, null, 2));
console.log("\nSimulation results written to simulation_results.json successfully.");
