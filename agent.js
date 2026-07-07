const OpenAI = require('openai');
require('dotenv').config();

const openai = new OpenAI({
  baseURL: 'https://openrouter.ai/api/v1',
  apiKey: process.env.OPENROUTER_API_KEY,
});

// async function main() {
//   const completion = await openai.chat.completions.create({
//     model: 'nvidia/nemotron-3-ultra-550b-a55b:free',
//     messages: [{ role: 'user', content: 'Say this is a test' }],
//   });

//   console.log(completion.choices[0].message.content);
// }
// main();

const analyseGoals = async () => {
  const goalText = 'learn copywriting';
  const goalDuration = '3';
  const prompt = `User want ${goalText} within ${goalDuration} days.
  Your task is to giving a execution plan.
  return as JSON with this structure:
  {
   "milestone": ['milestone1', 'milestone2', 'milestone3', ...]
   "dailyTasks"; [{'day': 1, 'title', '...', 'descriptions': '...'}]
  }
  
  `;

  try {
    const completion = await openai.chat.completions.create({
      model: 'nvidia/nemotron-3-ultra-550b-a55b:free',
      messages: [{ role: 'user', content: prompt }],
    });

    console.log(completion.choices[0].message.content);
  } catch (err) {
    console.error(err);
  }
};
analyseGoals();
