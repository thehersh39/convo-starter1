import OpenAI from 'openai';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const { topic } = req.body;

  const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

  const completion = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      { role: 'system', content: 'You are a helpful assistant who generates LinkedIn and email post ideas.' },
      { role: 'user', content: `Generate 5 engaging LinkedIn or email content ideas about: ${topic}` }
    ]
  });

  const ideas = completion.choices[0].message.content.split('\n').filter(Boolean);
  res.status(200).json({ ideas });
}
