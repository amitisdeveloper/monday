import http from 'http';

const endpoints = [
  '/api/dashboard/kpis',
  '/api/dashboard/cities',
  '/api/dashboard/recent-activity?limit=3',
  '/api/projects'
];

async function testEndpoint(path) {
  return new Promise((resolve) => {
    const options = {
      hostname: 'localhost',
      port: 3001,
      path,
      method: 'GET',
      timeout: 2000
    };

    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => { body += chunk; });
      res.on('end', () => {
        const status = res.statusCode === 200 ? '✓' : '✗';
        const contentType = res.headers['content-type'] || 'unknown';
        const isJson = contentType.includes('application/json');
        const jsonStatus = isJson ? '✓ JSON' : '✗ ' + contentType;
        console.log(`${status} ${res.statusCode} ${jsonStatus} ${path}`);
        if (res.statusCode !== 200 || !isJson) {
          console.log(`  Body preview: ${body.substring(0, 100)}`);
        }
        resolve();
      });
    });

    req.on('error', (e) => {
      console.log(`✗ ERROR ${path}: ${e.message}`);
      resolve();
    });

    req.on('timeout', () => {
      console.log(`✗ TIMEOUT ${path}`);
      req.destroy();
      resolve();
    });

    req.end();
  });
}

async function testAll() {
  console.log('Testing API endpoints...\n');
  for (const endpoint of endpoints) {
    await testEndpoint(endpoint);
  }
}

testAll();
