import fs from 'fs';

const envFile = fs.readFileSync('.env.local', 'utf8');
const keyMatch = envFile.match(/GOOGLE_GENERATIVE_AI_API_KEY=(.*)/);
const apiKey = keyMatch ? keyMatch[1].trim() : '';

fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`)
  .then(res => res.json())
  .then(data => {
    if (data.models) {
      console.log('Available Models:', data.models.map(m => m.name).join(', '));
    } else {
      console.log('Error listing models:', data);
    }
  })
  .catch(err => console.error(err));
