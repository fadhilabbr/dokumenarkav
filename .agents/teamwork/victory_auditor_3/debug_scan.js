const fs = require('fs');
const path = require('path');

const PLANS_DIR = 'd:\\projects_vsssl\\ARKAVIDIA\\plans';
const files = fs.readdirSync(PLANS_DIR);

for (const f of files) {
    const text = fs.readFileSync(path.join(PLANS_DIR, f), 'utf-8');
    const terms = [
        "zero leakage",
        "nol halusinasi",
        "tanpa risiko",
        "tak tertandingi",
        "solusi pertama di indonesia",
        "belum pernah ada",
        "tidak ada kompetitor",
        "rekomendasi juara",
        "juara #1",
        "100% patuh",
        "100% aman"
    ];
    for (const t of terms) {
        if (text.toLowerCase().includes(t)) {
            console.log(`MATCH: file=${f}, term='${t}'`);
            // print context
            const idx = text.toLowerCase().indexOf(t);
            console.log("Context:", text.slice(Math.max(0, idx - 50), Math.min(text.length, idx + 50)));
        }
    }
}
