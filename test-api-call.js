import http from 'http';

const options = {
  hostname: 'localhost',
  port: 3001,
  path: '/api/dashboard/kpis',
  method: 'GET',
  timeout: 2000
};

const req = http.request(options, (res) => {
  console.log(`STATUS: ${res.statusCode}`);
  console.log(`HEADERS: ${JSON.stringify(res.headers)}`);
  
  let body = '';
  res.on('data', (chunk) => {
    body += chunk;
  });
  
  res.on('end', () => {
    console.log('BODY:', body.substring(0, 200));
    if (res.statusCode === 200) {
      try {
        const parsed = JSON.parse(body);
        console.log('✓ Valid JSON response');
      } catch (e) {
        console.log('✗ Invalid JSON:', e.message);
      }
    }
  });
});

req.on('error', (e) => {
  console.error(`✗ Request error: ${e.message}`);
});

req.on('timeout', () => {
  console.error('✗ Request timeout - backend not responding');
  req.destroy();
});

console.log('Testing /api/dashboard/kpis...');
req.end();
