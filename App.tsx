
import React, { useState, useCallback } from 'react';
import { Topic, PostType, SoftSellContent } from './types';
import { TOPICS, POST_TYPES } from './constants';
import { generateTopicIdeas, generateSoftSellCopy } from './services/geminiService';
import SelectInput from './components/SelectInput';
import TextInput from './components/TextInput';
import TextAreaInput from './components/TextAreaInput';
import Button from './components/Button';
import OptionCard from './components/OptionCard';

export default function App() {
  const [topic, setTopic] = useState<Topic | ''>('');
  const [postType, setPostType] = useState<PostType>(PostType.Topik);
  const [softSellContent, setSoftSellContent] = useState<SoftSellContent>({
    hook: '',
    problem: '',
    solution: '',
    cta: '',
  });
  const [generatedContent, setGeneratedContent] = useState<string>('');
  const [topicOptions, setTopicOptions] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [copySuccess, setCopySuccess] = useState<boolean>(false);

  const handleSoftSellChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setSoftSellContent((prev) => ({ ...prev, [id]: value }));
  };
  
  const handleGenerate = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setTopicOptions([]);
    setGeneratedContent('');

    try {
      if (postType === PostType.Topik) {
        if (!topic) {
          setError('Sila pilih tajuk dahulu!');
          setIsLoading(false);
          return;
        }
        const ideas = await generateTopicIdeas(topic);
        setTopicOptions(ideas);
      } else {
        const copy = await generateSoftSellCopy(softSellContent);
        setGeneratedContent(copy);
      }
    } catch (err) {
      setError('Gagal menghasilkan kandungan. Sila cuba lagi.');
    } finally {
      setIsLoading(false);
    }
  }, [postType, topic, softSellContent]);

  const handleCopy = () => {
    if (!generatedContent.trim()) {
      return;
    }
    navigator.clipboard.writeText(generatedContent);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  const isGenerateDisabled = isLoading || (postType === PostType.Topik && !topic);

  return (
    <div className="bg-slate-100 min-h-screen flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 w-full max-w-2xl border-t-8 border-purple-600">
        <header className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-purple-800">
            Status Updater AI 💜
          </h1>
          <p className="text-gray-500 mt-2">AI untuk hasilkan status media sosial anda.</p>
        </header>

        <main className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <SelectInput
              id="topic"
              label="Tajuk Berkaitan"
              value={topic}
              onChange={(e) => setTopic(e.target.value as Topic)}
              options={TOPICS}
            />
            <SelectInput
              id="postType"
              label="Jenis Post"
              value={postType}
              onChange={(e) => setPostType(e.target.value as PostType)}
              options={POST_TYPES}
            />
          </div>

          {postType === PostType.SoftSelling && (
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 space-y-4">
              <h3 className="font-semibold text-lg text-gray-800">Isi Maklumat Soft Selling</h3>
              <TextInput id="hook" label="Hook" value={softSellContent.hook} onChange={handleSoftSellChange} placeholder="Cth: Ramai tak sedar..." />
              <TextInput id="problem" label="Masalah" value={softSellContent.problem} onChange={handleSoftSellChange} placeholder="Cth: Susah nak konsisten..." />
              <TextInput id="solution" label="Solusi" value={softSellContent.solution} onChange={handleSoftSellChange} placeholder="Cth: Gunakan cara ni..." />
              <TextInput id="cta" label="CTA (Call to Action)" value={softSellContent.cta} onChange={handleSoftSellChange} placeholder="Cth: Klik link di bio!" />
            </div>
          )}

          <div>
            <Button onClick={handleGenerate} isLoading={isLoading} disabled={isGenerateDisabled}>
              {isLoading ? 'Menjana...' : 'Auto Generate'}
            </Button>
            {error && <p className="text-red-500 text-sm mt-2 text-center">{error}</p>}
          </div>

          {topicOptions.length > 0 && (
            <div className="space-y-2">
              <h3 className="font-semibold text-lg text-gray-800">Pilih Satu Idea:</h3>
              {topicOptions.map((opt, i) => (
                <OptionCard key={i} index={i} text={opt} onClick={() => setGeneratedContent(opt)} />
              ))}
            </div>
          )}

          {(generatedContent || topicOptions.length > 0) && (
            <div className="space-y-4">
              <TextAreaInput
                id="content"
                label="Isi Post"
                value={generatedContent}
                onChange={(e) => setGeneratedContent(e.target.value)}
                placeholder="AI akan isi automatik atau pilih dari senarai di atas..."
              />
              <Button onClick={handleCopy} variant="secondary" disabled={!generatedContent.trim()}>
                {copySuccess ? '✅ Teks Disalin!' : 'Copy Text'}
              </Button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
