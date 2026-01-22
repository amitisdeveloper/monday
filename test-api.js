async function testApi() {
  try {
    const response = await fetch('http://localhost:3001/api/kanban/complaints')
    const data = await response.json()
    console.log('API Response:', JSON.stringify(data.slice(0, 2), null, 2))
  } catch (error) {
    console.error('Error:', error.message)
  }
}

testApi()
