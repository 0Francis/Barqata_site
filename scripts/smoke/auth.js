/**
 * Smoke test: Authentication flow
 * Usage: node scripts/smoke/auth.js [API_URL]
 */

const API_URL = process.argv[2] || 'http://localhost:3001';

const testUser = {
  email: `test-${Date.now()}@example.com`,
  password: 'TestPassword123!',
  name: 'Test User',
  farmName: 'Test Farm',
  farmSize: 10
};

async function testAuth() {
  console.log(`\n🔍 Testing auth flow: ${API_URL}/api/auth\n`);
  
  let accessToken = null;
  let refreshToken = null;
  
  // Test 1: Register
  console.log('1. Testing registration...');
  try {
    const registerRes = await fetch(`${API_URL}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(testUser)
    });
    const registerData = await registerRes.json();
    
    if (registerRes.ok && registerData.success) {
      console.log('   ✅ Registration PASSED');
      accessToken = registerData.data.token;
      refreshToken = registerData.data.refreshToken;
    } else {
      console.log('   ❌ Registration FAILED:', registerData.error);
      return false;
    }
  } catch (error) {
    console.error('   ❌ Registration FAILED:', error.message);
    return false;
  }
  
  // Test 2: Login
  console.log('2. Testing login...');
  try {
    const loginRes = await fetch(`${API_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: testUser.email, password: testUser.password })
    });
    const loginData = await loginRes.json();
    
    if (loginRes.ok && loginData.success) {
      console.log('   ✅ Login PASSED');
      accessToken = loginData.data.token;
      refreshToken = loginData.data.refreshToken;
    } else {
      console.log('   ❌ Login FAILED:', loginData.error);
      return false;
    }
  } catch (error) {
    console.error('   ❌ Login FAILED:', error.message);
    return false;
  }
  
  // Test 3: Access protected route
  console.log('3. Testing protected route...');
  try {
    const profileRes = await fetch(`${API_URL}/api/auth/profile`, {
      headers: { 'Authorization': `Bearer ${accessToken}` }
    });
    const profileData = await profileRes.json();
    
    if (profileRes.ok && profileData.success) {
      console.log('   ✅ Protected route PASSED');
    } else {
      console.log('   ❌ Protected route FAILED:', profileData.error);
      return false;
    }
  } catch (error) {
    console.error('   ❌ Protected route FAILED:', error.message);
    return false;
  }
  
  // Test 4: Refresh token
  console.log('4. Testing token refresh...');
  try {
    const refreshRes = await fetch(`${API_URL}/api/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken })
    });
    const refreshData = await refreshRes.json();
    
    if (refreshRes.ok && refreshData.success) {
      console.log('   ✅ Token refresh PASSED');
      accessToken = refreshData.data.accessToken;
      refreshToken = refreshData.data.refreshToken;
    } else {
      console.log('   ❌ Token refresh FAILED:', refreshData.error);
      return false;
    }
  } catch (error) {
    console.error('   ❌ Token refresh FAILED:', error.message);
    return false;
  }
  
  // Test 5: Logout
  console.log('5. Testing logout...');
  try {
    const logoutRes = await fetch(`${API_URL}/api/auth/logout`, {
      method: 'POST',
      headers: { 
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ refreshToken })
    });
    const logoutData = await logoutRes.json();
    
    if (logoutRes.ok && logoutData.success) {
      console.log('   ✅ Logout PASSED');
    } else {
      console.log('   ❌ Logout FAILED:', logoutData.error);
      return false;
    }
  } catch (error) {
    console.error('   ❌ Logout FAILED:', error.message);
    return false;
  }
  
  console.log('\n✅ All auth tests PASSED\n');
  return true;
}

testAuth().then(success => {
  process.exit(success ? 0 : 1);
});
