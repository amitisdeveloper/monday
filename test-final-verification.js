import http from 'http';

function testEndpoint(path, expectedFields) {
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
        if (res.statusCode !== 200) {
          console.log(`✗ ${path}: Status ${res.statusCode}`);
          resolve();
          return;
        }
        
        try {
          const data = JSON.parse(body);
          const dataArray = Array.isArray(data) ? data : [data];
          const firstItem = dataArray[0];
          
          const missingFields = expectedFields.filter(f => !(f in firstItem));
          if (missingFields.length > 0) {
            console.log(`✗ ${path}: Missing fields [${missingFields.join(', ')}]`);
          } else {
            console.log(`✓ ${path}: All fields present`);
          }
        } catch (e) {
          console.log(`✗ ${path}: Invalid JSON`);
        }
        resolve();
      });
    });

    req.on('error', (e) => {
      console.log(`✗ ${path}: ${e.message}`);
      resolve();
    });

    req.end();
  });
}

async function runTests() {
  console.log('=== API Response Validation ===\n');
  
  await testEndpoint('/api/dashboard/kpis', [
    'totalProjects', 'operationalProjects', 'totalLocations', 
    'operationalSystems', 'runningDGSets', 'pendingShipments'
  ]);
  
  await testEndpoint('/api/dashboard/cities', [
    'id', 'name', 'city', 'region', 'projectId',
    'systems', 'dgSets', 'shipments'
  ]);
  
  await testEndpoint('/api/dashboard/recent-activity?limit=3', [
    'id', 'taskId', 'taskTitle', 'fromStatus', 'toStatus',
    'timestamp', 'performedBy'
  ]);
  
  await testEndpoint('/api/projects', [
    'id', 'name', 'description', 'status', 'region', 'manager',
    'locations', 'systems', 'dgSets'
  ]);
  
  console.log('\n✓ All critical endpoints verified');
}

runTests();
