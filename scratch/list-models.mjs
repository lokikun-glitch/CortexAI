import fs from 'fs';

const envFile = fs.readFileSync('.env.local', 'utf8');
const keyMatch = envFile.match(/GOOGLE_GENERATIVE_AI_API_KEY=(.*)/);
const apiKey = keyMatch ? keyMatch[1].trim() : '';

if (!apiKey || apiKey === 'your_api_key_here') {
  console.error('ERROR: No valid API key found in .env.local');
  process.exit(1);
}

const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;

async function listModels() {
  try {
    const res = await fetch(url);
    if (!res.ok) {
      console.error('Failed to fetch models:', res.status, res.statusText);
      const text = await res.text();
      console.error(text);
      process.exit(1);
    }
    const data = await res.json();
    console.log('Available Models:');
    data.models.forEach(model => {
      console.log(`- ${model.name} (${model.displayName})`);
    });
  } catch (err) {
    console.error('Error listing models:', err);
  }
}

listModels();
