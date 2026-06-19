import { readFileSync, writeFileSync } from 'fs';

const css = readFileSync('/home/ubuntu/.cursor/projects/workspace/agent-tools/39731bbb-554d-4029-a6dc-f19eb56869ff.txt', 'utf8');
const vars = [...new Set(css.match(/--[a-z0-9-]+:[^;]+/gi) || [])];
const filtered = vars.filter(v => 
  v.includes('color') || v.includes('h1') || v.includes('h2') || v.includes('h3') ||
  v.includes('body') || v.includes('link') || v.includes('container') || v.includes('font')
);
writeFileSync('/workspace/docs/research/devin.ai/design-tokens.txt', filtered.join('\n'));
console.log(filtered.join('\n'));
