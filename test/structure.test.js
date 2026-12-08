// structure.test.js: checks every function stack and every intertype relation
// against Model A's own rules, no test framework required.
// Run with: node test/structure.test.js
//
// The approach follows the structural tests in Tim Stephenson's tetratypes-core
// (https://github.com/Timstephenson68/tetratypes-core, MIT licence).

'use strict';

const { data } = require('../index.js');

const types = Object.values(data.types);
const codes = types.map(t => t.code);
const byType = data.relations.byType;

let passed = 0;
let failed = 0;

// Failures are listed one by one; passes are counted and summarised per group.
function assert(label, condition) {
  if (condition) {
    passed++;
  } else {
    console.error(`  ✗  ${label}`);
    failed++;
  }
  return condition;
}

function section(name) {
  console.log(`\n${name}`);
}

function summary(label, results) {
  const ok = results.every(Boolean);
  console.log(`  ${ok ? '✓' : '✗'}  ${label}`);
}

// An element code is a letter for the domain (N, S, T, F) and one for the
// attitude (e, i). flip keeps the domain and changes the attitude; partner
// keeps the attitude and swaps to the other element of its pair (N and S,
// T and F).
const flip = e => e[0] + (e[1] === 'e' ? 'i' : 'e');
const partner = e => ({ N: 'S', S: 'N', T: 'F', F: 'T' })[e[0]] + e[1];
const rational = e => ['Logic', 'Ethics'].includes(data.functions[e].domain);
const stack = t => t.functions.map(f => f.code);

const BLOCKS = ['Ego', 'Ego', 'Super-ego', 'Super-ego', 'Super-id', 'Super-id', 'Id', 'Id'];
const ROLES = ['Leading', 'Creative', 'Role', 'Vulnerable', 'Suggestive', 'Mobilising', 'Ignoring', 'Demonstrative'];

// ─── Stacks ──────────────────────────────────────────────────────────────────
section('Stacks follow from the leading and creative elements');
const stackResults = types.map(t => {
  const s = stack(t);
  const c = t.code;
  const d = t.dichotomies;
  const checks = [
    assert(`${c}: eight distinct elements`, s.length === 8 && new Set(s).size === 8),
    assert(`${c}: positions 1 to 8 once each, in order`,
      t.functions.map(f => f.position).join() === '1,2,3,4,5,6,7,8'),
    assert(`${c}: block labels in order`, t.functions.map(f => f.block).join() === BLOCKS.join()),
    assert(`${c}: role labels in order`, t.functions.map(f => f.role).join() === ROLES.join()),
    assert(`${c}: creative opposite to leading in attitude`, s[0][1] !== s[1][1]),
    assert(`${c}: creative opposite to leading in rationality`, rational(s[0]) !== rational(s[1])),
    assert(`${c}: role (3) is the leading's partner`, s[2] === partner(s[0])),
    assert(`${c}: vulnerable (4) is the creative's partner`, s[3] === partner(s[1])),
    assert(`${c}: suggestive (5) is the role flipped`, s[4] === flip(s[2])),
    assert(`${c}: mobilising (6) is the vulnerable flipped`, s[5] === flip(s[3])),
    assert(`${c}: ignoring (7) is the leading flipped`, s[6] === flip(s[0])),
    assert(`${c}: demonstrative (8) is the creative flipped`, s[7] === flip(s[1])),
    assert(`${c}: leading attitude matches extraversionIntroversion`,
      (s[0][1] === 'e') === (d.extraversionIntroversion === 'Extraverted')),
    assert(`${c}: leading rationality matches rationalityIrrationality`,
      rational(s[0]) === (d.rationalityIrrationality === 'Rational')),
  ];
  return checks.every(Boolean);
});
summary(`${types.length} stacks follow from positions 1 and 2`, stackResults);

// ─── Relations from stacks ───────────────────────────────────────────────────
// Where B's leading and creative elements sit in A's stack fixes A's relation
// to B. The value is the byType key under which A lists B. For the asymmetric
// relations that key names the role B plays for A, so positions 6,7 (A is B's
// benefactor) give 'beneficiary', and 2,3 (A is B's supervisor) give 'supervisee'.
const BY_POSITION = {
  '1,2': 'identity',
  '5,6': 'dual',
  '6,5': 'activation',
  '2,1': 'mirror',
  '1,4': 'kindred',
  '5,8': 'semidual',
  '3,2': 'business',
  '8,7': 'quasiIdentity',
  '6,7': 'beneficiary',
  '8,5': 'benefactor',
  '2,3': 'supervisee',
  '4,1': 'supervisor',
  '3,4': 'superEgo',
  '7,8': 'extinguishment',
  '7,6': 'mirage',
  '4,3': 'conflict',
};
const KEYS = Object.values(BY_POSITION);

section('Relations follow from the stacks');
const relationResults = [];
for (const a of types) {
  const sa = stack(a);
  for (const b of types) {
    const sb = stack(b);
    const pos = [sa.indexOf(sb[0]) + 1, sa.indexOf(sb[1]) + 1].join();
    const expected = BY_POSITION[pos];
    const found = Object.keys(byType[a.code] || {}).filter(k => byType[a.code][k] === b.code);
    relationResults.push(assert(
      `${a.code} -> ${b.code}: positions ${pos} give ${expected || 'no relation'}, byType has ${found.join(', ') || 'none'}`,
      expected !== undefined && found.length === 1 && found[0] === expected));
  }
}
summary(`${relationResults.length} relations follow from the stacks`, relationResults);

// ─── Both directions ─────────────────────────────────────────────────────────
section('Relations agree in both directions');
const CONVERSE = {
  benefactor: 'beneficiary',
  beneficiary: 'benefactor',
  supervisor: 'supervisee',
  supervisee: 'supervisor',
};
const symmetricResults = [];
const asymmetricResults = [];
for (const a of codes) {
  for (const key of KEYS) {
    const b = byType[a] && byType[a][key];
    if (b === undefined) continue; // reported under completeness
    const back = CONVERSE[key] || key;
    const ok = assert(
      `${a} lists ${b} as ${key}, so ${b} should list ${a} as ${back}; it lists ${byType[b] && byType[b][back]}`,
      byType[b] !== undefined && byType[b][back] === a);
    (CONVERSE[key] ? asymmetricResults : symmetricResults).push(ok);
  }
}
summary(`${symmetricResults.length} symmetric entries are mutual`, symmetricResults);
summary(`${asymmetricResults.length} asymmetric entries pair correctly (supervisor and supervisee, benefactor and beneficiary)`,
  asymmetricResults);

// ─── Completeness ────────────────────────────────────────────────────────────
section('Each type has one relation to every type');
const completeResults = codes.map(c => {
  const rels = byType[c] || {};
  const keys = Object.keys(rels);
  const targets = Object.values(rels);
  return [
    assert(`${c}: exactly 16 relation entries`, keys.length === 16),
    assert(`${c}: the 16 expected relation keys`, keys.slice().sort().join() === KEYS.slice().sort().join()),
    assert(`${c}: covers all 16 types once`,
      new Set(targets).size === 16 && codes.every(x => targets.includes(x))),
    assert(`${c}: identity is itself`, rels.identity === c),
  ].every(Boolean);
});
assert('byType has an entry for each of the 16 types and no others',
  Object.keys(byType).sort().join() === codes.slice().sort().join());
summary(`${codes.length} types each have 16 relations covering all 16 types`, completeResults);

// ─── Summary ─────────────────────────────────────────────────────────────────
console.log(`\n${'─'.repeat(40)}`);
console.log(`${passed} passed, ${failed} failed`);
if (failed > 0) process.exit(1);
