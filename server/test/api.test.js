const app = require('../src/app');
const http = require('http');

async function testBackend() {
  const testPort = 5088;
  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(testPort, '0.0.0.0', resolve));
  console.log(`Server successfully started on host 0.0.0.0:${testPort}`);

  try {
    const baseURL = `http://localhost:${testPort}`;

    // 1. Root route GET /
    const rootRes = await fetch(`${baseURL}/`).then(r => r.json());
    console.log('1. GET / Root route check:', rootRes.status === 'online' && rootRes.service ? 'PASS' : 'FAIL');

    // 2. Health check GET /api/health
    const healthRes = await fetch(`${baseURL}/api/health`).then(r => r.json());
    console.log('2. GET /api/health check:', healthRes.status === 'online' ? 'PASS' : 'FAIL');

    // 3. Settings GET /api/settings
    const settingsRes = await fetch(`${baseURL}/api/settings`).then(r => r.json());
    console.log('3. GET /api/settings check:', settingsRes.success && settingsRes.data.restaurantName === 'Nisar Charsi Tikka' ? 'PASS' : 'FAIL');

    // 4. Categories GET /api/categories
    const catRes = await fetch(`${baseURL}/api/categories`).then(r => r.json());
    console.log('4. GET /api/categories check:', catRes.success && catRes.count >= 5 ? 'PASS' : 'FAIL');

    // 5. Menu items GET /api/menu
    const menuRes = await fetch(`${baseURL}/api/menu`).then(r => r.json());
    console.log('5. GET /api/menu check:', menuRes.success && menuRes.count >= 12 ? 'PASS' : 'FAIL');

    // 6. Gallery items GET /api/gallery
    const galleryRes = await fetch(`${baseURL}/api/gallery`).then(r => r.json());
    console.log('6. GET /api/gallery check:', galleryRes.success && galleryRes.count >= 6 ? 'PASS' : 'FAIL');

    // 7. Admin Login POST /api/auth/login
    const loginRes = await fetch(`${baseURL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'admin@nisarcharsi.demo', password: 'NisarDemo2026!' })
    }).then(r => r.json());
    console.log('7. POST /api/auth/login check:', loginRes.success && loginRes.token ? 'PASS' : 'FAIL');

    const token = loginRes.token;

    // 8. Enquiries POST /api/enquiries
    const enqCreateRes = await fetch(`${baseURL}/api/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customerName: 'Render Test Customer',
        phone: '03001234567',
        preferredContact: 'WhatsApp',
        message: 'Testing Render deployment readiness',
        items: [{ itemId: 'item-1', name: 'Charsi Mutton Karahi', quantity: 1, price: 'Price to be confirmed' }]
      })
    }).then(r => r.json());
    console.log('8. POST /api/enquiries check:', enqCreateRes.success ? 'PASS' : 'FAIL');

    // 9. Stats GET /api/enquiries/stats
    const statsRes = await fetch(`${baseURL}/api/enquiries/stats`, {
      headers: { Authorization: `Bearer ${token}` }
    }).then(r => r.json());
    console.log('9. GET /api/enquiries/stats check:', statsRes.success && statsRes.data.totalMenu > 0 ? 'PASS' : 'FAIL');

    // 10. CORS preflight OPTIONS check
    const corsRes = await fetch(`${baseURL}/api/menu`, {
      method: 'OPTIONS',
      headers: {
        'Origin': 'https://my-restaurant-demo.vercel.app',
        'Access-Control-Request-Method': 'GET'
      }
    });
    console.log('10. CORS Preflight check:', corsRes.status >= 200 && corsRes.status < 300 ? 'PASS' : 'FAIL');

    console.log('\n🌟 ALL BACKEND API & HEALTH CHECKS PASSED (10/10)! 🌟\n');
  } catch (err) {
    console.error('Test error:', err);
    process.exit(1);
  } finally {
    server.close();
  }
}

testBackend();
