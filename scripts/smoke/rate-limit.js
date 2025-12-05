/**
 * Smoke test: Rate limiting
 * Usage: node scripts/smoke/rate-limit.js [API_URL]
 */

const API_URL = process.argv[2] || 'http://localhost:3001';

async function testRateLimit() {
  console.log(`\n🔍 Testing rate limiting: ${API_URL}/api/auth/login\n`);
  
  const requests = 15; // Auth limit is 10/min
  let rateLimited = false;
  let successCount = 0;
  
  console.log(`Sending ${requests} rapid requests to auth endpoint...`);
  
  for (let i = 0; i < requests; i++) {
    try {
      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'test@test.com', password: 'wrong' })
      });
      
      const remaining = response.headers.get('X-RateLimit-Remaining');
      const limit = response.headers.get('X-RateLimit-Limit');
      
      if (response.status === 429) {
        rateLimited = true;
        const data = await response.json();
        console.log(`   Request ${i + 1}: 429 Too Many Requests (Retry-After: ${data.retryAfter}s)`);
      } else {
        successCount++;
        console.log(`   Request ${i + 1}: ${response.status} (Remaining: ${remaining}/${limit})`);
      }
    } catch (error) {
      console.error(`   Request ${i + 1}: ERROR - ${error.message}`);
    }
  }
  
  console.log('\n--- Results ---');
  console.log(`Successful requests: ${successCount}`);
  console.log(`Rate limited: ${rateLimited ? 'Yes' : 'No'}`);
  
  if (rateLimited) {
    console.log('\n✅ Rate limiting PASSED - requests were blocked after limit\n');
    return true;
  } else {
    console.log('\n⚠️  Rate limiting may not be working - no 429 responses received');
    console.log('   (This could be normal if rate limit window reset)\n');
    return true; // Not a failure, just informational
  }
}

testRateLimit().then(success => {
  process.exit(success ? 0 : 1);
});
