const fs = require('fs');
const path = require('path');

const files = [
  'plan_daily_living.md',
  'plan_health_wellbeing.md',
  'plan_inclusive_access.md',
  'plan_learning_growth.md',
  'plan_community_impact.md',
  'plan_overview.md',
  'plan.md'
];

const dir = 'd:\\projects_vsssl\\ARKAVIDIA';

const aiKeywords = [
  'gpt', 'gemini', 'mediapipe', 'whisper', 'ollama', 'qwen', 'tts', 'edge-tts',
  'claude', 'llama', 'opencv', 'tesseract', 'paddleocr', 'easyocr', 'yolo',
  'bert', 'bge', 'chromadb', 'faiss', 'weaviate', 'pinecone', 'hugging face',
  'tensorflow', 'pytorch', 'onnx', 'kokoro', 'piper', 'elevenlabs', 'deepseek',
  'mistral', 'posenet', 'openpose', 'vllm'
];

console.log('=== AI MODEL / API AUDIT EXTRACTION ===\n');

files.forEach(file => {
  const filePath = path.join(dir, file);
  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split('\n');

  console.log(`\n================== ${file} ==================`);
  const found = new Map();

  lines.forEach((line, idx) => {
    const lower = line.toLowerCase();
    aiKeywords.forEach(kw => {
      if (lower.includes(kw)) {
        if (!found.has(kw)) found.set(kw, []);
        found.get(kw).push({ lineNo: idx + 1, text: line.trim() });
      }
    });
  });

  for (const [kw, matches] of found.entries()) {
    console.log(`\n--- Keyword: [${kw}] (${matches.length} matches) ---`);
    matches.slice(0, 5).forEach(m => {
      console.log(`  L${m.lineNo}: ${m.text.substring(0, 140)}`);
    });
  }
});
