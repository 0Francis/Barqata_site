/**
 * Run all smoke tests
 * Usage: node scripts/smoke/run-all.js [API_URL]
 */

const { execSync } = require('child_process');
const path = require('path');

const API_URL = process.argv[2] || 'http://localhost:3001';

const tests = [
  { name: 'Health Check', file: 'health.js' },
  { name: 'Authentication', file: 'auth.js' },
  { name: 'Rate Limiting', file: 'rate-limit.js' }
];

console.log('╔════════════════════════════════════════╗');
console.log('║     BARQATA Smoke Tests                ║');
console.log('╚════════════════════════════════════════╝');
console.log(`\nAPI URL: ${API_URL}\n`);

let passed = 0;
let failed = 0;

for (const test of tests) {
  console.log(`\n${'─'.repeat(50)}`);
  console.log(`Running: ${test.name}`);
  console.log('─'.repeat(50));
  
  try {
    const testPath = path.join(__dirname, test.file);
    execSync(`node "${testPath}" "${API_URL}"`, { 
      stdio: 'inherit',
      timeout: 30000
    });
    passed++;
  } catch (error) {
    failed++;
    console.log(`\n❌ ${test.name} FAILED`);
  }
}

console.log(`\n${'═'.repeat(50)}`);
console.log('SUMMARY');
console.log('═'.repeat(50));
console.log(`✅ Passed: ${passed}`);
console.log(`❌ Failed: ${failed}`);
console.log(`Total: ${tests.length}`);
console.log('═'.repeat(50));

process.exit(failed > 0 ? 1 : 0);
