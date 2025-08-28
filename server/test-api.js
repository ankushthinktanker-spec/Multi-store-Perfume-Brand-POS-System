const axios = require('axios');

async function testLoginAPI() {
  try {
    console.log('Testing login API...');
    
    const loginData = {
      email: 'admin@perfumepos.com',
      password: 'admin123'
    };
    
    const response = await axios.post('http://localhost:5000/api/auth/login', loginData, {
      headers: {
        'Content-Type': 'application/json'
      }
    });
    
    console.log('✅ Login successful!');
    console.log('Response:', response.data);
    
  } catch (error) {
    console.error('❌ Login failed:');
    console.error('Status:', error.response?.status);
    console.error('Message:', error.response?.data?.message);
    console.error('Full error:', error.response?.data);
  }
}

testLoginAPI(); 