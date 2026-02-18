
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { generateScript, generateAIVideo, generateImage } from '../services/geminiService';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

const ScriptEngine: React.FC = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const { t } = useLanguage();
  const { consumeCredits, isAdmin } = useAuth();
  
  const [topic, setTopic] = useState('');
  const [platform, setPlatform] = useState('TikTok');
  const [tone, setTone] = useState('Energetic');
  const [length, setLength] = useState('30');
  const [loading, setLoading] = useState(false);
  const [outputMode, setOutputMode] = useState<'script' | 'video' | 'image'>('script');

  useEffect(() => {
    if (state?.topic) setTopic(state.topic);
  }, [state]);

  const handleGenerate = async () => {
    if (!topic) return;
    const costs = { script: 1, image: 2, video: 5 };
    const cost = costs[outputMode];
    
    if (!consumeCredits(cost)) {
        alert(t('dash.insufficient'));
        navigate('/subscription');
        return;
    }

    setLoading(true);
    try {
        if (outputMode === 'script') {
            const script = await generateScript(topic, platform, tone, length);
            setLoading(false);
            navigate('/script-editor', { state: { scriptContent: script } });
        } else if (outputMode === 'image') {
            const imageUrl = await generateImage(topic);
            setLoading(false);
            const newMedia = { id: Date.now(), title: `AI Image - ${topic.substring(0, 10)}`, type: 'image', url: imageUrl, mimeType: 'image/png', size: '1.2MB', date: 'Now' };
            const currentMedia = JSON.parse(localStorage.getItem('cf_vault_media') || '[]');
            localStorage.setItem('cf_vault_media', JSON.stringify([newMedia, ...currentMedia]));
            navigate('/vault');
        } else {
            const videoUrl = await generateAIVideo(`Viral ${platform} video: ${topic}`, '9:16', '720p');
            setLoading(false);
            navigate('/generated-video', { state: { videoUrl, topic } });
        }
    } catch (e: any) {
        setLoading(false);
        alert(`Generation failed: ${e.message}`);
    }
  };

  const SectionLabel = ({ number, text }: { number: string, text: string }) => (
    <div className="flex items-center gap-4 mb-6">
        <span className="size-7 rounded-xl bg-primary text-black flex items-center justify-center text-xs font-black shadow-lg shadow-primary/20">{number}</span>
        <span className="text-primary text-[10px] font-black uppercase tracking-[0.4em]">{text}</span>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white p-6 pb-48 max-w-lg mx-auto selection:bg-primary selection:text-black">
      <header className="flex items-center justify-between mb-12 pt-2">
        <button onClick={() => navigate(-1)} className="size-12 flex items-center justify-center rounded-2xl bg-surface border border-border text-gray-400 hover:text-white transition-all active:scale-90">
            <span className="material-symbols-outlined font-black">arrow_back</span>
        </button>
        <div className="text-center">
            <h1 className="text-3xl font-black tracking-tighter leading-none uppercase">{t('engine.title')}</h1>
            <p className="text-gray-500 text-[9px] font-black uppercase tracking-[0.3em] mt-2">Laboratory Access</p>
        </div>
        <div className="size-12"></div>
      </header>

      {/* MODE SELECTION TABS */}
      <section className="mb-12">
        <div className="bg-surface p-1.5 rounded-2xl border border-border flex relative overflow-hidden">
            <div className={`absolute top-1.5 bottom-1.5 w-[33.33%] bg-white rounded-xl transition-all duration-500 ease-out ${outputMode === 'script' ? 'left-1.5' : (outputMode === 'video' ? 'left-[33.33%]' : 'left-[66.66%]')}`}></div>
            <button onClick={() => setOutputMode('script')} className={`flex-1 relative z-10 py-3 text-[10px] font-black uppercase tracking-widest transition-colors duration-500 ${outputMode === 'script' ? 'text-black' : 'text-gray-500'}`}>SCRIPT</button>
            <button onClick={() => setOutputMode('video')} className={`flex-1 relative z-10 py-3 text-[10px] font-black uppercase tracking-widest transition-colors duration-500 ${outputMode === 'video' ? 'text-black' : 'text-gray-500'}`}>VIDEO</button>
            <button onClick={() => setOutputMode('image')} className={`flex-1 relative z-10 py-3 text-[10px] font-black uppercase tracking-widest transition-colors duration-500 ${outputMode === 'image' ? 'text-black' : 'text-gray-500'}`}>IMAGE</button>
        </div>
      </section>

      <div className="space-y-16">
        <section className="animate-fade-in">
            <SectionLabel number="01" text={t('engine.topic').toUpperCase()} />
            <div className="bg-surface p-8 rounded-[2.5rem] border border-border shadow-2xl focus-within:border-primary transition-colors">
                <textarea 
                    value={topic} 
                    onChange={(e) => setTopic(e.target.value)} 
                    className="w-full bg-transparent border-none text-white font-black focus:ring-0 outline-none min-h-[160px] resize-none placeholder:text-gray-900 leading-relaxed text-2xl tracking-tighter uppercase" 
                    placeholder="DESCRIBE YOUR VIRAL IDEA..." 
                />
            </div>
        </section>

        {outputMode !== 'image' && (
            <section className="animate-fade-in">
                <SectionLabel number="02" text={t('engine.length').toUpperCase()} />
                <div className="grid grid-cols-3 gap-4">
                    {['30', '60', '90'].map((l) => (
                        <button key={l} onClick={() => setLength(l)} className={`py-4 rounded-2xl border-2 transition-all font-black text-[11px] uppercase tracking-widest active:scale-95 ${length === l ? 'border-primary bg-primary/10 text-primary' : 'border-border bg-surface text-gray-500'}`}>
                            {l}S
                        </button>
                    ))}
                </div>
            </section>
        )}

        <section className="animate-fade-in">
            <SectionLabel number={outputMode === 'image' ? '02' : '03'} text={t('engine.platform').toUpperCase()} />
            <div className="grid grid-cols-2 gap-4">
                {['TikTok', 'Instagram', 'YouTube', 'Facebook'].map((p) => (
                    <button key={p} onClick={() => setPlatform(p)} className={`p-6 rounded-[2rem] border-2 transition-all flex items-center justify-center active:scale-95 ${platform === p ? 'border-primary bg-primary/10 text-primary' : 'border-border bg-surface text-gray-500'}`}>
                        <span className="text-[11px] font-black uppercase tracking-widest">{p}</span>
                    </button>
                ))}
            </div>
        </section>
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/95 to-transparent z-40 max-w-lg mx-auto">
        <button
            onClick={handleGenerate}
            disabled={loading || !topic}
            className="w-full bg-primary text-black font-black py-6 rounded-[2.5rem] shadow-[0_15px_40px_rgba(244,157,37,0.4)] flex items-center justify-center gap-5 transition-all disabled:opacity-30 active:scale-95 text-[11px] uppercase tracking-[0.4em] group border-4 border-white/10"
        >
            {loading ? <span className="material-symbols-outlined animate-spin text-4xl">refresh</span> : (
                <>
                    <span className="material-symbols-outlined text-4xl font-black group-hover:rotate-12 transition-transform">auto_awesome</span>
                    <span>{t('engine.generate')} {outputMode.toUpperCase()}</span>
                </>
            )}
        </button>
      </div>
    </div>
  );
};

export default ScriptEngine;
