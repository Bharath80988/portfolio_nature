import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../lib/api';
import AmbientMeadow from '../components/AmbientMeadow';
import { BotanicalCorner } from '../components/BotanicalDecor';

export default function StudioTrainerPage() {
  const [slm, setSlm] = useState(null);
  const [chunks, setChunks] = useState([]);
  const [banner, setBanner] = useState('');
  const [form, setForm] = useState({ topic: '', keywords: '', answer: '' });
  const [query, setQuery] = useState('');
  const [reply, setReply] = useState(null);

  async function refresh() {
    const res = await api.getStudioStatus();
    setSlm(res.slm);
    setChunks(res.knowledge_chunks || []);
  }

  useEffect(() => {
    refresh().catch(console.error);
  }, []);

  async function retrain() {
    const res = await api.trainSlm();
    setSlm(res.slm);
    setBanner(`Retrained (${res.slm.num_documents} docs, ${res.slm.vocab_size} tokens).`);
  }

  async function addChunk(e) {
    e.preventDefault();
    const keywords = form.keywords
      .split(',')
      .map((k) => k.trim())
      .filter(Boolean);
    const res = await api.addKnowledge({ ...form, keywords, state: 'EXPLAINING' });
    setSlm(res.slm);
    setForm({ topic: '', keywords: '', answer: '' });
    await refresh();
    setBanner(`Saved "${res.chunk.topic}" and retrained SLM.`);
  }

  async function removeChunk(id) {
    const res = await api.deleteKnowledge(id);
    setSlm(res.slm);
    await refresh();
  }

  async function testAsk(e) {
    e.preventDefault();
    if (!query.trim()) return;
    setReply(await api.askAssistant(query));
  }

  return (
    <div className="relative overflow-hidden min-h-screen bg-light-surface text-light-on-surface py-gutter-xl px-gutter-lg md:px-page-margin">
      <AmbientMeadow petalCount={10} includeMotes className="fixed inset-0" />
      <BotanicalCorner side="right" className="top-6" />
      <BotanicalCorner side="left" variant="leaf" className="bottom-0" />
      <div className="relative z-10 max-w-5xl mx-auto flex flex-col gap-gutter-lg">
        <header className="flex flex-wrap items-center justify-between gap-gutter-md px-gutter-lg py-3 rounded-full bg-light-surface-container-lowest border border-light-outline-variant shadow-sm">
          <div className="flex items-center gap-gutter-sm">
            <span className="w-3 h-3 rounded-full bg-light-secondary ring-4 ring-light-secondary-container/30" />
            <h1 className="font-headline text-headline-md text-light-on-surface">
              Python SLM Studio
            </h1>
          </div>
          <Link
            to="/"
            className="pressable px-4 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container"
          >
            ← Portfolio
          </Link>
        </header>

        {banner && (
          <div className="p-gutter-md rounded-xl bg-light-surface-container-low border border-light-primary font-mono text-label-md text-light-primary">
            {banner}
          </div>
        )}

        <div className="p-gutter-lg rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-wrap items-center justify-between gap-gutter-md shadow-sm">
          <div className="font-mono text-body-md flex gap-gutter-lg text-light-on-surface">
            <span>
              Docs: <strong className="text-light-primary">{slm?.num_documents ?? '—'}</strong>
            </span>
            <span>
              Vocab: <strong className="text-light-secondary">{slm?.vocab_size ?? '—'}</strong>
            </span>
          </div>
          <button
            type="button"
            onClick={retrain}
            className="pressable px-5 py-2 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-md hover:bg-light-on-secondary-container"
          >
            Retrain SLM
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          <form
            onSubmit={addChunk}
            className="p-gutter-lg rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-md shadow-sm"
          >
            <h2 className="font-headline text-headline-md text-light-on-surface">Add Knowledge</h2>
            <input
              type="text"
              required
              value={form.topic}
              onChange={(e) => setForm({ ...form, topic: e.target.value })}
              placeholder="Topic"
              className="px-3.5 py-2.5 rounded-md bg-light-surface-container-low/50 border border-light-outline-variant text-body-md focus:outline-none focus:border-light-primary"
            />
            <input
              type="text"
              required
              value={form.keywords}
              onChange={(e) => setForm({ ...form, keywords: e.target.value })}
              placeholder="Keywords (comma-separated)"
              className="px-3.5 py-2.5 rounded-md bg-light-surface-container-low/50 border border-light-outline-variant text-body-md focus:outline-none focus:border-light-primary"
            />
            <textarea
              rows={3}
              required
              value={form.answer}
              onChange={(e) => setForm({ ...form, answer: e.target.value })}
              placeholder="Answer"
              className="px-3.5 py-2.5 rounded-md bg-light-surface-container-low/50 border border-light-outline-variant text-body-md focus:outline-none focus:border-light-primary"
            />
            <button
              type="submit"
              className="pressable self-start px-5 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container"
            >
              Save &amp; Train
            </button>
          </form>

          <div className="p-gutter-lg rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-md shadow-sm">
            <h2 className="font-headline text-headline-md text-light-on-surface">Test SLM</h2>
            <form onSubmit={testAsk} className="flex gap-2">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ask a question..."
                className="flex-1 px-4 py-2 rounded-full bg-light-surface-container-low/50 border border-light-outline-variant text-body-md focus:outline-none focus:border-light-primary"
              />
              <button
                type="submit"
                className="pressable px-5 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md"
              >
                Test
              </button>
            </form>
            {reply && (
              <p className="p-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant text-body-md whitespace-pre-line">
                {reply.text}
              </p>
            )}
            <div className="flex flex-col gap-2 max-h-48 overflow-y-auto pt-gutter-sm border-t border-light-outline-variant/60">
              {chunks.map((c) => (
                <div
                  key={c.id}
                  className="flex items-center justify-between text-body-md bg-light-surface-container-low/50 p-2.5 rounded-md border border-light-outline-variant"
                >
                  <span className="font-medium truncate">{c.topic}</span>
                  <button
                    type="button"
                    onClick={() => removeChunk(c.id)}
                    className="text-light-secondary font-label text-label-md hover:underline"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
