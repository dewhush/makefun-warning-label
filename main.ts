import fs from 'node:fs';

fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync('/output/entry.txt', 'Warning: will confidently give directions, life advice, and medical opinions based entirely on having once seen a video about it.');
// One video of research, a lifetime of expertise.
