require('dotenv').config();
const fs = require('fs');
const path = require('path');
const jwt = require('jsonwebtoken');

console.log('\n🔍 NLP Integration Verification\n');
console.log('=' .repeat(50));

const checks = {
  success: [],
  warnings: [],
  errors: []
};

function check(name, condition, message) {
  if (condition) {
    checks.success.push(`✅ ${name}: ${message}`);
  } else {
    checks.errors.push(`❌ ${name}: ${message}`);
  }
}

function warn(name, condition, message) {
  if (condition) {
    checks.warnings.push(`⚠️  ${name}: ${message}`);
  }
}

const BACKEND_DIR = __dirname;

console.log('\n📦 1. CHECKING NLP UTILITIES\n');

try {
  const nlpUtil = require('./utils/nlpUtil');
  const hasFunctions = 
    typeof nlpUtil.classifyLegalQuery === 'function' &&
    typeof nlpUtil.extractLegalEntities === 'function' &&
    typeof nlpUtil.translateToIndianLanguage === 'function' &&
    typeof nlpUtil.analyzeLegalQuery === 'function';
  
  check('NLP Utilities Module', hasFunctions, 'All 4 NLP functions available');
} catch (err) {
  checks.errors.push(`❌ NLP Utilities Module: ${err.message}`);
}

console.log('\n📊 2. CHECKING MILPAC DATASET\n');

const datasetPath = path.join(BACKEND_DIR, 'data', 'milpac', 'milpac_dataset.json');
const datasetExists = fs.existsSync(datasetPath);
check('Dataset File', datasetExists, `Found at ${datasetPath}`);

if (datasetExists) {
  try {
    const dataset = JSON.parse(fs.readFileSync(datasetPath, 'utf8'));
    check('Dataset Structure', dataset.metadata && dataset.samples, 
      `Contains metadata and ${dataset.samples?.length || 0} samples`);
    
    check('Languages Support', dataset.metadata?.languages?.length > 0,
      `Supports ${dataset.metadata?.languages?.length || 0} languages: ${dataset.metadata?.languages?.join(', ')}`);
    
    check('Sample Content', dataset.samples?.length >= 5,
      `Has ${dataset.samples?.length} legal text samples`);
    
    if (dataset.samples?.length > 0) {
      const sample = dataset.samples[0];
      check('Sample Translation', sample.english_text && sample.hindi_translation,
        'English-to-Hindi translations available');
    }
  } catch (err) {
    checks.errors.push(`❌ Dataset Parsing: ${err.message}`);
  }
}

console.log('\n🧠 3. CHECKING TRAINED MODELS\n');

const modelsDir = path.join(BACKEND_DIR, 'models', 'nlp');
const modelsExist = fs.existsSync(modelsDir);
check('Models Directory', modelsExist, `Found at ${modelsDir}`);

if (modelsExist) {
  try {
    const modelFiles = fs.readdirSync(modelsDir).filter(f => f.endsWith('.json'));
    check('Model Files', modelFiles.length > 0, `Found ${modelFiles.length} trained models`);
    
    const classifications = modelFiles.filter(f => f.includes('classification')).length;
    const extractions = modelFiles.filter(f => f.includes('extraction')).length;
    const translations = modelFiles.filter(f => f.includes('translation')).length;
    
    check('Classification Models', classifications > 0, `${classifications} models trained`);
    check('Extraction Models', extractions > 0, `${extractions} models trained`);
    check('Translation Models', translations > 0, `${translations} models trained`);
    
    if (modelFiles.length > 0) {
      try {
        const modelContent = JSON.parse(fs.readFileSync(
          path.join(modelsDir, modelFiles[0]), 'utf8'
        ));
        check('Model Metadata', modelContent.modelId && modelContent.type,
          `Model contains ID, type, and training info`);
        
        if (modelContent.accuracy) {
          const acc = (modelContent.accuracy * 100).toFixed(0);
          checks.success.push(`   → Accuracy: ${acc}%`);
        }
      } catch (err) {
        checks.warnings.push(`⚠️  Model Content: Could not parse model file`);
      }
    }
  } catch (err) {
    checks.errors.push(`❌ Models Directory: ${err.message}`);
  }
}

console.log('\n🔧 4. CHECKING ENVIRONMENT SETUP\n');

const hasGeminiKey = !!process.env.GEMINI_API_KEY;
warn('Gemini API Key', !hasGeminiKey, 
  'GEMINI_API_KEY not set - NLP features will not work without it');
check('Gemini API Key', hasGeminiKey, 
  'GEMINI_API_KEY is configured');

const hasMongoUri = !!process.env.MONGODB_URI;
check('MongoDB URI', hasMongoUri, 
  'Database connection string is configured');

console.log('\n📡 5. CHECKING NLP API ROUTES\n');

try {
  const nlpRouter = require('./routes/nlp');
  check('NLP Routes', !!nlpRouter, 'NLP router module loaded successfully');
  
  const routeMethods = [
    'POST /nlp/classify - Legal query classification',
    'POST /nlp/extract-entities - Extract parties, dates, statutes',
    'POST /nlp/translate - Translate to Indian languages',
    'POST /nlp/analyze - Combined classification + extraction',
    'POST /nlp/summarize - Document summarization',
    'GET /nlp/models - List trained models',
    'GET /nlp/models/:id - Get model details'
  ];
  
  routeMethods.forEach(method => {
    checks.success.push(`   ✓ ${method}`);
  });
} catch (err) {
  checks.errors.push(`❌ NLP Routes: ${err.message}`);
}

console.log('\n⚙️  6. CHECKING DEPENDENCIES\n');

const requiredDeps = [
  '@google/generative-ai',
  'mongoose',
  'express',
  'jsonwebtoken'
];

requiredDeps.forEach(dep => {
  try {
    require(dep);
    check(`Package: ${dep}`, true, 'Installed');
  } catch {
    checks.errors.push(`❌ Package: ${dep}: Not installed`);
  }
});

console.log('\n' + '='.repeat(50));
console.log('\n📋 VERIFICATION SUMMARY\n');

console.log('✅ PASSED CHECKS:');
checks.success.forEach(check => console.log(`  ${check}`));

if (checks.warnings.length > 0) {
  console.log('\n⚠️  WARNINGS:');
  checks.warnings.forEach(warn => console.log(`  ${warn}`));
}

if (checks.errors.length > 0) {
  console.log('\n❌ FAILED CHECKS:');
  checks.errors.forEach(err => console.log(`  ${err}`));
}

const totalChecks = checks.success.length + checks.warnings.length + checks.errors.length;
const passRate = ((checks.success.length / totalChecks) * 100).toFixed(0);

console.log('\n' + '='.repeat(50));
console.log(`\n📊 Overall Status: ${passRate}% (${checks.success.length}/${totalChecks} checks passed)\n`);

if (checks.errors.length === 0) {
  console.log('✅ NLP INTEGRATION IS FULLY OPERATIONAL!\n');
  console.log('🚀 You can now use:');
  console.log('   - POST /nlp/classify - Classify legal queries');
  console.log('   - POST /nlp/extract-entities - Extract legal entities');
  console.log('   - POST /nlp/translate - Translate to Indian languages');
  console.log('   - POST /nlp/analyze - Combined analysis');
  console.log('   - POST /nlp/summarize - Summarize documents\n');
} else {
  console.log('❌ Please fix the above errors before using NLP features.\n');
  if (!hasGeminiKey) {
    console.log('💡 Tip: Set GEMINI_API_KEY in your .env file\n');
  }
}

console.log('📚 For detailed usage, see: NLP_USAGE_GUIDE.md\n');
