// Quick test script to verify Gemini API key
const { GoogleGenerativeAI } = require('@google/generative-ai');

const apiKey = 'AIzaSyAfEI3Ch9dDb9m8BHKvIqb9LtzIJ6CaK3w';
const genAI = new GoogleGenerativeAI(apiKey);

async function testAPI() {
  try {
    console.log('🧪 Testing Gemini API key...');
    console.log('🔑 API Key:', apiKey.substring(0, 10) + '...');
    
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    
    const result = await model.generateContent('Say "API key works!" in one sentence.');
    const response = await result.response;
    const text = response.text();
    
    console.log('✅ SUCCESS! API Response:', text);
    console.log('\n✅ Your API key is working correctly!');
  } catch (error) {
    console.error('❌ ERROR:', error.message);
    console.error('\n📋 Full error:', error);
    
    if (error.status === 403) {
      console.log('\n🔧 SOLUTION:');
      console.log('1. Go to: https://console.cloud.google.com/apis/library/generativelanguage.googleapis.com');
      console.log('2. Click "Enable" for the Generative Language API');
      console.log('3. Wait 1-2 minutes for it to activate');
      console.log('4. Run this test again');
    }
  }
}

testAPI();
