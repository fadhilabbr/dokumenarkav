const fs = require('fs');
const path = require('path');

const PLANS_DIR = 'd:\\projects_vsssl\\ARKAVIDIA\\plans';
const files = fs.readdirSync(PLANS_DIR).filter(f => f.endsWith('.md'));

for (const f of files) {
    const text = fs.readFileSync(path.join(PLANS_DIR, f), 'utf-8');
    let idx = -1;
    while ((idx = text.indexOf('100%', idx + 1)) !== -1) {
        const snippet = text.slice(Math.max(0, idx - 60), Math.min(text.length, idx + 60)).replace(/\n/g, ' ');
        console.log(`[100% in ${f}]: ${snippet}`);
    }
}
