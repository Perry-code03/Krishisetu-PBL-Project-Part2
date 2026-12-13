/**
 * KrishiSetu — Local Demo Auth Fallback Verification Test
 * Simulates static Vercel hosting (HTTP 404 on /api/auth/*) and verifies:
 * 1. Registering a new user when /api/auth/register returns 404
 * 2. Blocking duplicate registration cleanly
 * 3. Logging in with Contact ID or email & password
 * 4. Rejecting wrong password cleanly
 * 5. Restoring fetchCurrentUser() without hitting /api/auth/me
 * 6. updateProfile(), changePassword(), mergeGuestSaved(), and logout() cleanly
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');

const root = path.resolve(__dirname, '..', '..');
const configCode = fs.readFileSync(path.join(root, 'js', 'config.js'), 'utf8');
const apiCode = fs.readFileSync(path.join(root, 'js', 'api.js'), 'utf8');

function createMockStorage() {
  const store = new Map();
  return {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: (k) => store.delete(k),
    clear: () => store.clear(),
    _store: store
  };
}

async function run() {
  const localStorage = createMockStorage();
  const fetchCalls = [];

  const mockFetch = async (url) => {
    fetchCalls.push(url);
    return {
      ok: false,
      status: 404,
      json: async () => ({ error: { message: 'The page could not be found' } })
    };
  };

  const sandbox = {
    console,
    setTimeout,
    clearTimeout,
    URLSearchParams,
    TextEncoder,
    localStorage,
    fetch: mockFetch,
    window: {
      location: { origin: 'https://krishisetu-pbl-project-part2.vercel.app', pathname: '/signup.html' },
      localStorage
    }
  };
  sandbox.window.window = sandbox.window;

  vm.runInNewContext(configCode + '\n' + apiCode + '\nthis.KrishiApi = KrishiApi;\nthis.KrishiConfig = KrishiConfig;', sandbox);
  const { KrishiApi, KrishiConfig } = sandbox;

  assert.strictEqual(KrishiConfig.demoUsersKey, 'krishi_demo_users', 'demoUsersKey must be configured');

  // 1. Register when backend returns 404
  const regRes = await KrishiApi.register({
    fullName: 'Ramesh Patil',
    mobile: '9876543210',
    email: 'ramesh@example.com',
    password: 'Pass@123',
    state: 'Maharashtra'
  });
  assert.strictEqual(regRes.success, true, 'Demo registration should succeed on 404');
  assert.strictEqual(regRes.fallback, true, 'Should mark fallback: true');
  assert.ok(regRes.data.token.startsWith('demo-local-'), 'Token must have demo-local- prefix');
  assert.strictEqual(regRes.data.user.passwordHash, undefined, 'passwordHash must never be returned in safeUser');

  const storedUsers = JSON.parse(localStorage.getItem('krishi_demo_users') || '[]');
  assert.strictEqual(storedUsers.length, 1, 'One demo user should be stored');
  assert.ok(storedUsers[0].passwordHash && storedUsers[0].passwordHash !== 'Pass@123', 'Password must be hashed');

  // 2. Duplicate registration blocked
  const dupRes = await KrishiApi.register({
    fullName: 'Ramesh Duplicate',
    mobile: '9876543210',
    email: 'other@example.com',
    password: 'Pass@123'
  });
  assert.strictEqual(dupRes.success, false, 'Duplicate mobile registration must be rejected');

  // 3. Logout & login with wrong password
  const callsBeforeLogout = fetchCalls.length;
  await KrishiApi.logout();
  assert.strictEqual(fetchCalls.length, callsBeforeLogout, 'Demo logout must not call /api/auth/logout');
  assert.strictEqual(KrishiApi.isLoggedIn(), false, 'Session must be cleared after logout');

  const badLogin = await KrishiApi.login('9876543210', 'WrongPass');
  assert.strictEqual(badLogin.success, false, 'Wrong password must be rejected');

  // 4. Login with email & correct password
  const okLogin = await KrishiApi.login('ramesh@example.com', 'Pass@123');
  assert.strictEqual(okLogin.success, true, 'Demo login with email should succeed');
  assert.ok(KrishiApi.isLoggedIn(), 'Session must be active after login');

  // 5. Restore fetchCurrentUser() without hitting /api/auth/me
  const callsBeforeMe = fetchCalls.length;
  const restored = await KrishiApi.fetchCurrentUser();
  assert.strictEqual(fetchCalls.length, callsBeforeMe, 'fetchCurrentUser must not hit /api/auth/me for demo-local session');
  assert.strictEqual(restored.fullName, 'Ramesh Patil', 'Restored user should match');

  // 6. mergeGuestSaved, updateProfile, changePassword, and final logout
  const mergeRes = await KrishiApi.mergeGuestSaved(['pm-kisan']);
  assert.strictEqual(mergeRes.success, true, 'mergeGuestSaved should resolve cleanly in demo mode');

  const updRes = await KrishiApi.updateProfile({ state: 'Karnataka' });
  assert.strictEqual(updRes.success, true, 'updateProfile should succeed in demo mode');
  assert.strictEqual(KrishiApi.getCurrentUser().state, 'Karnataka', 'Updated state should persist');

  const pwdRes = await KrishiApi.changePassword('Pass@123', 'Pass@456');
  assert.strictEqual(pwdRes.success, true, 'changePassword should succeed in demo mode');

  await KrishiApi.logout();
  const reLogin = await KrishiApi.login('9876543210', 'Pass@456');
  assert.strictEqual(reLogin.success, true, 'Login with updated password should succeed');

  await KrishiApi.logout();
  assert.strictEqual(KrishiApi.getToken(), null, 'Token must be cleared');
  assert.strictEqual(KrishiApi.getCurrentUser(), null, 'User must be cleared');

  console.log('ALL AUTH FALLBACK VERIFICATION CHECKS PASSED:', {
    demoUsersStored: storedUsers.length,
    fetchCallsMade: fetchCalls.length
  });
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
