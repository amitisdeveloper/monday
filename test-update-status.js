async function testUpdateStatus() {
  try {
    const response = await fetch('http://localhost:3001/api/kanban/complaint/1/status', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ status: 'inProgress' }),
    })
    const data = await response.json()
    console.log('Update Response:', JSON.stringify(data, null, 2))
  } catch (error) {
    console.error('Error:', error.message)
  }
}

testUpdateStatus()
