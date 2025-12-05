/**
 * Smoke test: Health check endpoint
 * Usage: node scripts/smoke/health.js [API_URL]
 */

const API_URL = process.argv[2] || 'http://localhost:3001';

async function testHealth() {
  console.log(`\n🔍 Testing health endpoint: ${API_URL}/health\n`);
  
  try {
    const response = await fetch(`${API_URL}/health`);
    const data = await response.json();
    
    console.log('Response:', JSON.stringify(data, null, 2));
    
    if (response.ok && data.status === 'OK') {
      console.log('\n✅ Health check PASSED');
      
      if (data.database === 'connected') {
        console.log('✅ Database connection PASSED');
      } else {
        console.log('⚠️  Database connection: ' + data.database);
      }
      
      return true;
    } else {
      console.log('\n❌ Health check FAILED');
      return false;
    }
  } catch (error) {
    console.error('\n❌ Health check FAILED:', error.message);
    return false;
  }
}

testHealth().then(success => {
  process.exit(success ? 0 : 1);
});
