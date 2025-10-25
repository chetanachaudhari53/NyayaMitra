const http = require('http');

const BASE_URL = 'http://localhost:3000';
const JWT_TOKEN = 'test_jwt_token';

function makeRequest(path, method, data) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, BASE_URL);
    const options = {
      method,
      headers: {
        'Content-Type': 'application/json',
        'Cookie': `token=${JWT_TOKEN}`,
      },
    };

    const req = http.request(url, options, (res) => {
      let body = '';
      res.on('data', (chunk) => body += chunk);
      res.on('end', () => {
        try {
          resolve({
            status: res.statusCode,
            body: JSON.parse(body),
          });
        } catch (e) {
          resolve({
            status: res.statusCode,
            body: body,
          });
        }
      });
    });

    req.on('error', reject);

    if (data) {
      req.write(JSON.stringify(data));
    }

    req.end();
  });
}

async function runTests() {
  console.log('🚀 NLP API Tests\n');
  console.log('Base URL:', BASE_URL);
  console.log('JWT Token:', JWT_TOKEN);
  console.log('\n' + '='.repeat(60) + '\n');

  try {
    console.log('Test 1: Classify Legal Query');
    console.log('-'.repeat(60));
    const classifyResult = await makeRequest('/nlp/classify', 'POST', {
      text: 'The accused is charged with theft under IPC 379',
      candidates: ['civil law', 'criminal law', 'family law', 'corporate law'],
      language: 'en',
    });
    console.log('Status:', classifyResult.status);
    console.log('Response:', JSON.stringify(classifyResult.body, null, 2));
    console.log('\n');

    console.log('Test 2: Extract Legal Entities');
    console.log('-'.repeat(60));
    const extractResult = await makeRequest('/nlp/extract-entities', 'POST', {
      text: 'On 01-01-2024, Mr. Sharma and Ms. Patel signed a contract under Section 2(d) of Contract Act',
      language: 'en',
    });
    console.log('Status:', extractResult.status);
    console.log('Response:', JSON.stringify(extractResult.body, null, 2));
    console.log('\n');

    console.log('Test 3: Translate to Hindi');
    console.log('-'.repeat(60));
    const translateResult = await makeRequest('/nlp/translate', 'POST', {
      text: 'The contract shall be valid for one year',
      targetLanguage: 'hi',
    });
    console.log('Status:', translateResult.status);
    console.log('Response:', JSON.stringify(translateResult.body, null, 2));
    console.log('\n');

    console.log('Test 4: Complete Legal Analysis');
    console.log('-'.repeat(60));
    const analyzeResult = await makeRequest('/nlp/analyze', 'POST', {
      text: 'The accused is charged under sections 420 and 406 of IPC',
      language: 'en',
    });
    console.log('Status:', analyzeResult.status);
    console.log('Response:', JSON.stringify(analyzeResult.body, null, 2));
    console.log('\n');

    console.log('Test 5: Get Trained Models');
    console.log('-'.repeat(60));
    const modelsResult = await makeRequest('/nlp/models', 'GET');
    console.log('Status:', modelsResult.status);
    console.log('Response:', JSON.stringify(modelsResult.body, null, 2));
    console.log('\n');

    console.log('Test 6: Summarize Legal Text');
    console.log('-'.repeat(60));
    const summarizeResult = await makeRequest('/nlp/summarize', 'POST', {
      text: 'The contract between the parties shall be governed by the laws of India. All disputes arising out of this agreement shall be resolved through arbitration. The parties agree to maintain confidentiality of all information exchanged.',
      language: 'en',
      maxSentences: 3,
    });
    console.log('Status:', summarizeResult.status);
    console.log('Response:', JSON.stringify(summarizeResult.body, null, 2));
    console.log('\n');

    console.log('Test 7: Extract Entities (Legacy Endpoint)');
    console.log('-'.repeat(60));
    const entitiesResult = await makeRequest('/nlp/entities', 'POST', {
      text: 'The plaintiff, Mr. Khan, filed a case on 15-03-2024 under Article 226 of the Constitution',
      language: 'en',
    });
    console.log('Status:', entitiesResult.status);
    console.log('Response:', JSON.stringify(entitiesResult.body, null, 2));
    console.log('\n');

    console.log('='.repeat(60));
    console.log('✅ All tests completed!\n');

  } catch (error) {
    console.error('❌ Test Error:', error.message);
  }
}

console.log('\nNOTE: Make sure MongoDB is running and backend is started with:');
console.log('  npm start\n');

setTimeout(runTests, 2000);
