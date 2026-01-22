import http from 'http';

function testEndpoint(path) {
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
        if (res.statusCode === 200) {
          try {
            const data = JSON.parse(body);
            console.log(`\n=== ${path} ===`);
            console.log(JSON.stringify(data, null, 2).substring(0, 500));
            console.log('...');
          } catch (e) {
            console.log(`✗ Invalid JSON: ${e.message}`);
          }
        } else {
          console.log(`✗ Status ${res.statusCode}`);
        }
        resolve();
      });
    });

    req.on('error', (e) => {
      console.log(`✗ Error: ${e.message}`);
      resolve();
    });

    req.end();
  });
}

async function testAll() {
  await testEndpoint('/api/dashboard/kpis');
  await testEndpoint('/api/dashboard/cities');
  await testEndpoint('/api/dashboard/recent-activity?limit=1');
}

testAll();
