// Automated API Test Suite for Royal Krunchh Backend
const http = require('http');

function request(options, data) {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => (body += chunk));
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, headers: res.headers, body: JSON.parse(body) });
        } catch {
          resolve({ status: res.statusCode, headers: res.headers, body });
        }
      });
    });
    req.on('error', reject);
    if (data) {
      req.write(typeof data === 'string' ? data : JSON.stringify(data));
    }
    req.end();
  });
}

async function runTests() {
  if (!process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD) {
    throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD env vars for the login test.');
  }
  console.log('--- Starting API Integration Tests ---');
  let token = null;

  // 1. Test Health API
  console.log('\n1. Testing GET /api/health');
  const healthRes = await request({
    hostname: 'localhost',
    port: 5000,
    path: '/api/health',
    method: 'GET',
  });
  console.log('Status:', healthRes.status, 'Response:', healthRes.body);
  if (healthRes.status !== 200 || !healthRes.body.success) throw new Error('Health check failed');

  // 2. Test Admin Login
  console.log('\n2. Testing POST /api/auth/login');
  const loginRes = await request(
    {
      hostname: 'localhost',
      port: 5000,
      path: '/api/auth/login',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    { email: process.env.ADMIN_EMAIL, password: process.env.ADMIN_PASSWORD }
  );
  console.log('Status:', loginRes.status, 'Message:', loginRes.body.message);
  if (loginRes.status !== 200 || !loginRes.body.data?.token) throw new Error('Login failed');
  token = loginRes.body.data.token;
  console.log('Obtained Admin JWT Token successfully.');

  // 3. Test GET /api/products
  console.log('\n3. Testing GET /api/products');
  const productsRes = await request({
    hostname: 'localhost',
    port: 5000,
    path: '/api/products',
    method: 'GET',
  });
  console.log('Status:', productsRes.status, 'Products Count:', productsRes.body.count);
  if (productsRes.status !== 200 || productsRes.body.count !== 6) throw new Error('Products check failed');

  // 4. Test POST /api/bulk-orders (Public)
  console.log('\n4. Testing POST /api/bulk-orders (Wholesale enquiry)');
  const orderData = {
    businessName: 'Annapoorna Hotel & Sweets',
    phone: '9843417540',
    address: '12, Bus Stand Road, Karur, Tamil Nadu',
    product: 'Samosa Sheets',
    quantity: 150,
    frequency: 'Regular Bulk Supply',
    makingMethod: 'Machine-made',
  };
  const orderRes = await request(
    {
      hostname: 'localhost',
      port: 5000,
      path: '/api/bulk-orders',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    orderData
  );
  console.log('Status:', orderRes.status, 'Enquiry Saved:', orderRes.body.data?.businessName);
  if (orderRes.status !== 201 || !orderRes.body.data?._id) throw new Error('Bulk order submission failed');
  const orderId = orderRes.body.data._id;

  // 5. Test GET /api/bulk-orders (Protected Admin)
  console.log('\n5. Testing GET /api/bulk-orders with Admin Token');
  const adminOrdersRes = await request({
    hostname: 'localhost',
    port: 5000,
    path: '/api/bulk-orders',
    method: 'GET',
    headers: { Authorization: `Bearer ${token}` },
  });
  console.log('Status:', adminOrdersRes.status, 'Total Orders in DB:', adminOrdersRes.body.total);
  if (adminOrdersRes.status !== 200) throw new Error('Admin orders retrieval failed');

  // 6. Test PATCH /api/bulk-orders/:id/status
  console.log('\n6. Testing PATCH /api/bulk-orders/:id/status');
  const patchOrderRes = await request(
    {
      hostname: 'localhost',
      port: 5000,
      path: `/api/bulk-orders/${orderId}/status`,
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    },
    { status: 'contacted', notes: 'Spoke with manager on WhatsApp' }
  );
  console.log('Status:', patchOrderRes.status, 'Updated status:', patchOrderRes.body.data?.status);
  if (patchOrderRes.body.data?.status !== 'contacted') throw new Error('Order status update failed');

  // 7. Test POST /api/contact
  console.log('\n7. Testing POST /api/contact');
  const contactRes = await request(
    {
      hostname: 'localhost',
      port: 5000,
      path: '/api/contact',
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    },
    {
      name: 'Prakash Catering Services',
      phone: '9843417540',
      email: 'prakash@gmail.com',
      enquiryType: 'Sample Request',
      message: 'Need 1 sample pack of Standard Restaurant Samosa Sheets.',
    }
  );
  console.log('Status:', contactRes.status, 'Contact Saved:', contactRes.body.data?.name);
  if (contactRes.status !== 201) throw new Error('Contact submission failed');

  // 8. Test GET /api/faqs
  console.log('\n8. Testing GET /api/faqs');
  const faqsRes = await request({
    hostname: 'localhost',
    port: 5000,
    path: '/api/faqs',
    method: 'GET',
  });
  console.log('Status:', faqsRes.status, 'FAQs count:', faqsRes.body.count);
  if (faqsRes.status !== 200 || faqsRes.body.count !== 8) throw new Error('FAQs check failed');

  // 9. Test GET /api/blogs
  console.log('\n9. Testing GET /api/blogs');
  const blogsRes = await request({
    hostname: 'localhost',
    port: 5000,
    path: '/api/blogs',
    method: 'GET',
  });
  console.log('Status:', blogsRes.status, 'Blogs count:', blogsRes.body.count);
  if (blogsRes.status !== 200 || blogsRes.body.count !== 5) throw new Error('Blogs check failed');

  console.log('\n>>> ALL 9 INTEGRATION TESTS PASSED WITH 100% SUCCESS! <<<');
}

runTests().catch((err) => {
  console.error('Test Suite Failed:', err);
  process.exit(1);
});
