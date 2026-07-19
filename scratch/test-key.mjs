import fs from 'fs';
import { generateText } from 'ai';
import { createGoogleGenerativeAI } from '@ai-sdk/google';

const envFile = fs.readFileSync('.env.local', 'utf8');
const keyMatch = envFile.match(/GOOGLE_GENERATIVE_AI_API_KEY=(.*)/);
const apiKey = keyMatch ? keyMatch[1].trim() : '';

if (!apiKey || apiKey === 'your_api_key_here') {
    console.error('ERROR: No valid API key found in .env.local');
    process.exit(1);
}

const google = createGoogleGenerativeAI({ apiKey });

async function test() {
  try {
    const { text } = await generateText({
      model: google('gemini-2.0-flash'),
      prompt: 'Say exactly "hello world"',
    });
    console.log('SUCCESS: API Key is valid and working! Model responded.');
  } catch (err) {
    console.error('ERROR: API Key failed to authenticate or work.', err.message);
    process.exit(1);
  }
}

test();
