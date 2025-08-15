import { useState } from 'react';

export default function Home() {
  const [topic, setTopic] = useState('');
  const [ideas, setIdeas] = useState([]);
  const [loading, setLoading] = useState(false);

  const generateIdeas = async () => {
    setLoading(true);
    const res = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topic })
    });
    const data = await res.json();
    setIdeas(data.ideas);
    setLoading(false);
  };

  return (
    <div style={{ fontFamily: 'sans-serif', padding: 40 }}>
      <h1>Conversation Starter</h1>
      <input
        type="text"
        placeholder="Enter a topic..."
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
        style={{ padding: 8, width: 300 }}
      />
      <button onClick={generateIdeas} disabled={loading} style={{ marginLeft: 8 }}>
        {loading ? 'Generating...' : 'Generate'}
      </button>
      <ul>
        {ideas.map((idea, i) => <li key={i}>{idea}</li>)}
      </ul>
    </div>
  );
}
