// Simple API test script
const axios = require("axios");

const API_BASE = "http://localhost:3000";

async function testAPI() {
  console.log("🧪 Testing NyayaMitra API...\n");

  try {
    // Test 1: Get lawyers
    console.log("1. Testing lawyers endpoint...");
    const lawyersResponse = await axios.get(`${API_BASE}/users/lawyers`);
    console.log(`✅ Found ${lawyersResponse.data.lawyers.length} lawyers`);

    // Test 2: Search laws
    console.log("\n2. Testing laws search...");
    const lawsResponse = await axios.get(`${API_BASE}/laws/search?q=property`);
    console.log(`✅ Found ${lawsResponse.data.results.length} law results`);

    // Test 3: Test signup
    console.log("\n3. Testing user signup...");
    const testUser = {
      name: "Test User",
      email: "test@example.com",
      password: "test123",
      role: "user",
      language: "en",
      location: "Mumbai",
    };

    try {
      const signupResponse = await axios.post(
        `${API_BASE}/users/signup`,
        testUser
      );
      console.log("✅ User signup successful");

      // Test 4: Test login
      console.log("\n4. Testing user login...");
      const loginResponse = await axios.post(`${API_BASE}/users/login`, {
        email: testUser.email,
        password: testUser.password,
      });
      console.log("✅ User login successful");
      console.log(
        `   User: ${loginResponse.data.user.name} (${loginResponse.data.user.role})`
      );
    } catch (signupError) {
      if (
        signupError.response?.status === 400 &&
        signupError.response?.data?.message?.includes("already exists")
      ) {
        console.log("⚠️  User already exists, testing login instead...");
        const loginResponse = await axios.post(`${API_BASE}/users/login`, {
          email: testUser.email,
          password: testUser.password,
        });
        console.log("✅ User login successful");
        console.log(
          `   User: ${loginResponse.data.user.name} (${loginResponse.data.user.role})`
        );
      } else {
        throw signupError;
      }
    }

    console.log(
      "\n🎉 All API tests passed! The application is working correctly."
    );
  } catch (error) {
    console.error("❌ API test failed:", error.message);
    if (error.response) {
      console.error("   Response:", error.response.data);
    }
  }
}

testAPI();

