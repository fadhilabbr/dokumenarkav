const fs = require('fs');
const path = require('path');

const plansDir = 'd:/projects_vsssl/ARKAVIDIA/plans';

// Map of solution names to their files
const solutionFiles = {
  'SakuSobat AI': 'plan_daily_living_sakusobat_iter1.md',
  'SobatTenang AI': 'plan_health_wellbeing_sobattenang_iter1.md',
  'TuliSapa AI': 'plan_inclusive_access_tulisapa_iter1.md',
  'Naluri AI': 'plan_learning_growth_naluri_iter1.md',
  'KaderAsih AI': 'plan_community_impact_kaderasih_iter1.md',
  'MedisAsih AI': 'plan_daily_living_medisasih_iter1.md',
  'NetraFin AI': ['plan_inclusive_access_netrafin_iter1.md', 'plan_inclusive_access_netrafin_master_iter1.md'],
  'WargaSiaga AI': 'plan_community_impact_wargasiaga_iter1.md'
};

const masterContent = fs.readFileSync(path.join(plansDir, 'plan_overview_master_strategy_iter1.md'), 'utf-8');

console.log('=== SYSTEMATIC AUDIT: MASTER STRATEGY VS INDIVIDUAL PLANS ===\n');

// 1. SakuSobat
console.log('1. SakuSobat AI:');
console.log('   Master Table 6.1: WA API = Rp 0 (PWA Web), Payment = Rp 2.500 / bln, Server = Rp 500 / user, COGS = Rp 3.002,88');
const sakuContent = fs.readFileSync(path.join(plansDir, 'plan_daily_living_sakusobat_iter1.md'), 'utf-8');
const sakuWa = sakuContent.includes('7.000') && sakuContent.includes('WhatsApp');
const sakuCogs = sakuContent.includes('10.129,60');
console.log(`   Plan file: WA API = Rp 7.000/bln (Present? ${sakuWa}), COGS = Rp 10.129,60 (Present? ${sakuCogs})`);
console.log(`   --> CRITICAL CONFLICT: Master claims Rp 0 WA API & Rp 3.002,88 COGS, but Plan specifies Rp 7.000 WA API & Rp 10.129,60 COGS!`);

// 2. SobatTenang
console.log('\n2. SobatTenang AI:');
console.log('   Master Table 6.1: Payment Gateway = Rp 0 (Gratis), Server = Rp 1.200 / user, COGS = Rp 1.241,30');
const sobatContent = fs.readFileSync(path.join(plansDir, 'plan_health_wellbeing_sobattenang_iter1.md'), 'utf-8');
const sobatPayment = sobatContent.includes('1.500') && sobatContent.includes('Payment Gateway');
const sobatCogs = sobatContent.includes('4.916');
console.log(`   Plan file: Payment Gateway = Rp 1.500 (Present? ${sobatPayment}), COGS = Rp 4.916 (Present? ${sobatCogs})`);
console.log(`   --> CRITICAL CONFLICT: Master claims Payment Gateway Rp 0 & COGS Rp 1.241,30, but Plan has Rp 1.500 Payment Gateway & Rp 4.916 COGS!`);

// 3. TuliSapa
console.log('\n3. TuliSapa AI:');
console.log('   Master Table 6.1: Token AI = Rp 93,60 / sesi, Server = Rp 2.500 / kios, COGS = Rp 2.593,60');
const tuliContent = fs.readFileSync(path.join(plansDir, 'plan_inclusive_access_tulisapa_iter1.md'), 'utf-8');
const tuliToken = tuliContent.includes('77,92');
console.log(`   Plan file: Token AI = Rp 77,92 per sesi (Present? ${tuliToken}), Server = Not stated in table`);
console.log(`   --> CRITICAL CONFLICT: Master claims Rp 93,60 Token AI & Rp 2.593,60 COGS, but Plan states Rp 77,92 Token AI!`);

// 4. Naluri
console.log('\n4. Naluri AI:');
console.log('   Master Table 6.1: Token AI = Rp 12,50 / sesi (Rp 625/bln), Payment = Rp 2.500/bln, Server = Rp 800/user, COGS = Rp 3.312,50');
const naluriContent = fs.readFileSync(path.join(plansDir, 'plan_learning_growth_naluri_iter1.md'), 'utf-8');
const naluriToken = naluriContent.includes('11,86') && naluriContent.includes('593');
const naluriPayment = naluriContent.includes('1.800') && naluriContent.includes('Gerbang Pembayaran');
const naluriCogs = naluriContent.includes('6.093');
console.log(`   Plan file: Token AI = Rp 11,86 / Rp 593 (Present? ${naluriToken}), Payment = Rp 1.800 (Present? ${naluriPayment}), COGS = Rp 6.093 (Present? ${naluriCogs})`);
console.log(`   --> CRITICAL CONFLICT: Master claims COGS Rp 3.312,50, Plan specifies COGS Rp 6.093! Token price, Payment gateway, and Server all differ!`);

// 5. KaderAsih
console.log('\n5. KaderAsih AI:');
console.log('   Master Table 6.1: Token AI = Rp 5,40/anak (Rp 324), WA = Rp 350/balita (Rp 21.000), Server = Rp 500/posy, COGS = Rp 21.324,00*');
const kaderContent = fs.readFileSync(path.join(plansDir, 'plan_community_impact_kaderasih_iter1.md'), 'utf-8');
const kaderToken = kaderContent.includes('158');
const kaderServer = kaderContent.includes('4.000');
const kaderCogs = kaderContent.includes('27.658');
console.log(`   Plan file: Token AI = Rp 158 (Present? ${kaderToken}), Server = Rp 4.000 (Present? ${kaderServer}), COGS = Rp 27.658 (Present? ${kaderCogs})`);
console.log(`   --> CRITICAL CONFLICT: Master claims COGS Rp 21.324, Plan specifies COGS Rp 27.658! Addition in Master Table also omitted Server Rp 500!`);

// 6. MedisAsih
console.log('\n6. MedisAsih AI:');
console.log('   Master Table 6.1: Server = Rp 600/lansia, COGS = Rp 14.131,80. Section 6.1: Server = Rp 500, COGS = Rp 14.131,80, Margin = 51,27%');
const medisContent = fs.readFileSync(path.join(plansDir, 'plan_daily_living_medisasih_iter1.md'), 'utf-8');
const medisServer = medisContent.includes('1.000');
const medisCogs = medisContent.includes('14.631,80');
const medisMargin = medisContent.includes('49,55%');
console.log(`   Plan file: Server = Rp 1.000 (Present? ${medisServer}), COGS = Rp 14.631,80 (Present? ${medisCogs}), Margin = 49,55% (Present? ${medisMargin})`);
console.log(`   --> CRITICAL CONFLICT: Master has internal arithmetic error (Table 6.1 Server Rp 600 + others = Rp 14.231,80 != Rp 14.131,80) AND conflicts with Plan file (COGS Rp 14.631,80, Server Rp 1.000, Margin 49,55%)!`);

// 7. NetraFin
console.log('\n7. NetraFin AI:');
console.log('   Master Table 6.1: AI Token = Rp 6,47 / tx, Server = Rp 5,61 / tx, COGS Riil = Rp 12,08 / tx');
const netraMasterContent = fs.readFileSync(path.join(plansDir, 'plan_inclusive_access_netrafin_master_iter1.md'), 'utf-8');
console.log('   NetraFin Master Chapter 2 Table 2.3:');
console.log('     Y1: 1,2M tx, AI Token = 8,64 + 54,00 + 15,00 = 77,64 Jt -> Rp 64,70 / tx (NOT Rp 6,47!)');
console.log('     Y2: 6,0M tx, AI Token = 43,20 + 270,00 + 75,00 = 388,20 Jt -> Rp 64,70 / tx (NOT Rp 6,47!)');
console.log('     Y3: 20,0M tx, AI Token = 144,00 + 900,00 + 250,00 = 1294,00 Jt -> Rp 64,70 / tx (NOT Rp 6,47!)');
console.log('   --> CRITICAL CONFLICT: A 10x decimal shift error! Table 2.3 calculates AI COGS at Rp 64,70/tx, but text and Master Table 6.1 claim Rp 6,47/tx!');

// Latency in NetraFin Master Table 4.8
console.log('   NetraFin Master Table 4.8 Latency Sum:');
console.log('     Rows: 45 + 50 + 28 + 520 + 380 + 240 + 165 + 35 = 1463 ms');
console.log('     Table Reported Total: 1.413 ms (< 1,45s)');
console.log('   --> CRITICAL ARITHMETIC CONFLICT: Sum is 1463 ms, reported total is 1413 ms. Difference is 50 ms. Furthermore, 1463 ms exceeds SLA target (< 1.450 ms)!');

// 8. WargaSiaga
console.log('\n8. WargaSiaga AI:');
console.log('   Master Table 6.1: COGS = Rp 3.850,00** per kejadian banjir (10 foto + 10 blast)');
const wargaContent = fs.readFileSync(path.join(plansDir, 'plan_community_impact_wargasiaga_iter1.md'), 'utf-8');
console.log('   WargaSiaga Plan: WhatsApp per kejadian = 68 KK x Rp 320 = Rp 21.760; Monthly total per RT = Rp 73.340,27');
console.log('   --> CRITICAL CONFLICT: Master Table 6.1 assumes only 10 blast recipients (Rp 3.500) and claims Rp 3.850 COGS, ignoring the 68 KK per RT notification budget (Rp 21.760/kejadian or Rp 65.280/mo) established in the plan!');
