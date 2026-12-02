import fs from 'node:fs';

// The label: one line, 20 words, 129 characters — inside the 25-word / 180-char gate.
const label = 'Warning: will confidently give directions, life advice, and medical opinions based entirely on having once seen a video about it.';

fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync('/output/entry.txt', label);
// One video of research, a lifetime of expertise.
