require('dotenv').config();
const { HfInference } = require('@huggingface/inference');

async function testHF() {
  console.log('🧪 Diagnostic: Finding a working model on Hugging Face Free Tier...');
  
  const key = process.env.HUGGINGFACE_API_KEY;
  if (!key) {
    console.error('❌ HUGGINGFACE_API_KEY is missing');
    return;
  }

  const hf = new HfInference(key);
  
  // List of models to try in order of preference
  const models = [
    "Qwen/Qwen2.5-7B-Instruct",
    "microsoft/Phi-3-mini-4k-instruct",
    "meta-llama/Llama-3.2-1B-Instruct",
    "google/gemma-2-2b-it"
  ];

  let workingModel = null;

  for (const model of models) {
    try {
      console.log(`⏳ Trying ${model}...`);
      const response = await hf.chatCompletion({
        model: model,
        messages: [{ role: "user", content: "Hi" }],
        max_tokens: 10,
        requestOptions: { timeout: 60000 }
      });
      
      console.log(`✅ ${model} is WORKING!`);
      console.log(`🤖 Response: ${response.choices[0].message.content}`);
      workingModel = model;
      break; 
    } catch (err) {
      console.log(`⚠️  ${model} failed: ${err.message.split('\n')[0]}`);
    }
  }

  if (workingModel) {
    console.log(`\n🎉 SUCCESS! Please use "${workingModel}" in your routes.`);
  } else {
    console.error('\n❌ All tested models failed. This might be a regional issue or API key issue.');
    console.log('Check your key at: https://huggingface.co/settings/tokens (Must be a "Read" token)');
  }
}

testHF();
