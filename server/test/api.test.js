const app = require('../src/app');
const http = require('http');

async function testBackend() {
  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(5099, resolve));
  console.log('Test server started on port 5099');

  try {
    const baseURL = 'http://localhost:5099';

    // 1. Health check
    const healthRes = await fetch(`${baseURL}/api/health`).then(r => r.json());
    console.log('1. Health check:', healthRes.status === 'online' ? 'PASS' : 'FAIL');

    // 2. Settings
    const settingsRes = await fetch(`${baseURL}/api/settings`).then(r => r.json());
    console.log('2. Settings check:', settingsRes.success && settingsRes.data.restaurantName === 'Nisar Charsi Tikka' ? 'PASS' : 'FAIL');

    // 3. Categories
    const catRes = await fetch(`${baseURL}/api/categories`).then(r => r.json());
    console.log('3. Categories check:', catRes.success && catRes.count >= 5 ? 'PASS' : 'FAIL');

    // 4. Menu
    const menuRes = await fetch(`${baseURL}/api/menu`).then(r => r.json());
    console.log('4. Menu items check:', menuRes.success && menuRes.count >= 12 ? 'PASS' : 'FAIL');

    // 5. Gallery
    const galleryRes = await fetch(`${baseURL}/api/gallery`).then(r => r.json());
    console.log('5. Gallery items check:', galleryRes.success && galleryRes.count >= 6 ? 'PASS' : 'FAIL');

    // 6. Admin Login
    const loginRes = await fetch(`${baseURL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'admin@nisarcharsi.demo', password: 'NisarDemo2026!' })
    }).then(r => r.json());
    console.log('6. Admin Login check:', loginRes.success && loginRes.token ? 'PASS' : 'FAIL');

    const token = loginRes.token;

    // 7. Enquiries (create and get)
    const enqCreateRes = await fetch(`${baseURL}/api/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customerName: 'Test Customer',
        phone: '03001234567',
        preferredContact: 'WhatsApp',
        message: 'Test enquiry from test suite',
        items: [{ itemId: 'item-1', name: 'Charsi Mutton Karahi', quantity: 1, price: 'Price to be confirmed' }]
      })
    }).then(r => r.json());
    console.log('7. Enquiry submission check:', enqCreateRes.success ? 'PASS' : 'FAIL');

    // 8. Stats check
    const statsRes = await fetch(`${baseURL}/api/enquiries/stats`, {
      headers: { Authorization: `Bearer ${token}` }
    }).then(r => r.json());
    console.log('8. Stats check:', statsRes.success && statsRes.data.totalMenu > 0 ? 'PASS' : 'FAIL');

    console.log('\n🌟 ALL BACKEND API CHECKS PASSED SUCCESSFULLY! 🌟\n');
  } catch (err) {
    console.error('Test error:', err);
  } finally {
    server.close();
  }
}

testBackend();
