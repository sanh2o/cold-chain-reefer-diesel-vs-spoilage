import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { netColdChainCo2 } from '../web/js/model.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'web/data/study.json'), 'utf8'));
const rows = data.foods.map(f=>({ ...f, ...netColdChainCo2(1000, f.avoid_spoil, f.fp) }));
const milk = rows.find(r=>r.id==='milk'), onion = rows.find(r=>r.id==='onion');
fs.writeFileSync(path.join(root, 'results/results.csv'), ['food,reefer_kg_t,avoided_kg_t,net_saved_kg_t,ratio', ...rows.map(r=>`${r.id},${r.reefer.toFixed(2)},${r.avoided.toFixed(1)},${r.netSaved.toFixed(1)},${r.ratio.toFixed(1)}`)].join('\n') + '\n');
fs.writeFileSync(path.join(root, 'results/RESULTS.md'), [
  '# Results — Reefer Diesel vs. Spoilage Carbon', '',
  `Running a refrigerated truck **1,000 km** emits just **${milk.reefer.toFixed(1)} kg CO₂/tonne**. Saving 20% of fresh milk avoids **${milk.avoided.toFixed(0)} kg CO₂e/tonne** — a **${milk.ratio.toFixed(0)}× payback** (whereas dry onions yield only **${onion.ratio.toFixed(1)}×**).`, '',
  '## What This Calculation Cannot Say',
  '- Refrigerant HFC leakage (high GWP) can double effective reefer emissions if maintenance is poor.',
  '- Landfill methane from rotting food further increases the penalty of spoilage beyond farm-gate CO₂.', ''
].join('\n'));
console.log('Wrote reefer diesel results');
