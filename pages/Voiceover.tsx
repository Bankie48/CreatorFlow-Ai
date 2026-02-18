
import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { generateVoiceover } from '../services/geminiService';
import { useLanguage } from '../context/LanguageContext';

const Voiceover: React.FC = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [tone, setTone] = useState('Professional');
  const [generating, setGenerating] = useState(false);
  const [audioBuffer, setAudioBuffer] = useState<AudioBuffer | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    return () => {
        if (audioContextRef.current) {
            audioContextRef.current.close();
        }
    };
  }, []);

  const handleGenerate = async () => {
    setGenerating(true);
    const buffer = await generateVoiceover(state?.text || "Hello world", tone);
    setGenerating(false);

    if (buffer) {
        setAudioBuffer(buffer);
        playBuffer(buffer);
    }
  };

  const playBuffer = (buffer: AudioBuffer) => {
      if (!audioContextRef.current) {
          audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({sampleRate: 24000});
      }
      const source = audioContextRef.current.createBufferSource();
      source.buffer = buffer;
      source.connect(audioContextRef.current.destination);
      source.start();
  };

  const handleDownload = () => {
    if (!audioBuffer) return;
    
    // Simple WAV Encoder for AudioBuffer
    const length = audioBuffer.length * 2;
    const buffer = new ArrayBuffer(44 + length);
    const view = new DataView(buffer);
    const sampleRate = audioBuffer.sampleRate;
    const channels = audioBuffer.numberOfChannels;

    const writeString = (offset: number, string: string) => {
      for (let i = 0; i < string.length; i++) {
        view.setUint8(offset + i, string.charCodeAt(i));
      }
    };

    writeString(0, 'RIFF');
    view.setUint32(4, 32 + length, true);
    writeString(8, 'WAVE');
    writeString(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, channels, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * channels * 2, true);
    view.setUint16(32, channels * 2, true);
    view.setUint16(34, 16, true);
    writeString(36, 'data');
    view.setUint32(40, length, true);

    const channelData = audioBuffer.getChannelData(0);
    let offset = 44;
    for (let i = 0; i < channelData.length; i++, offset += 2) {
      const s = Math.max(-1, Math.min(1, channelData[i]));
      view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7FFF, true);
    }

    const blob = new Blob([view], { type: 'audio/wav' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `CreatorFlow_Audio_${Date.now()}.wav`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white p-6 pb-24 max-w-lg mx-auto selection:bg-primary">
      <header className="flex items-center justify-between mb-12 pt-2">
        <button onClick={() => navigate(-1)} className="size-12 rounded-2xl bg-surface border border-border flex items-center justify-center text-gray-400">
             <span className="material-symbols-outlined font-black">arrow_back</span>
        </button>
        <h1 className="text-2xl font-black tracking-tighter uppercase">{t('voice.title')}</h1>
        <div className="size-12"></div>
      </header>

      <div className="bg-surface rounded-[2.5rem] p-10 border border-border flex flex-col items-center justify-center mb-10 shadow-2xl">
        <div className="flex items-center gap-2 h-20 mb-6">
            {[...Array(12)].map((_, i) => (
                <div key={i} className={`w-2 bg-primary rounded-full ${audioBuffer ? 'animate-pulse' : 'opacity-20'}`} style={{ height: `${Math.random() * 80 + 20}%`, animationDelay: `${i * 0.1}s` }}></div>
            ))}
        </div>
        <p className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">{audioBuffer ? "AUDIO READY" : "SELECT VOICE"}</p>
      </div>

      <div className="space-y-4 mb-12">
        {['Professional', 'Casual', 'Energetic'].map((item) => (
            <button key={item} onClick={() => setTone(item)} className={`w-full p-6 rounded-[2rem] border-2 transition-all flex items-center justify-between ${tone === item ? 'border-primary bg-primary/10 text-primary' : 'border-border bg-surface text-gray-500'}`}>
                <span className="font-black text-xs uppercase tracking-widest">{item} Voiceover</span>
                {tone === item && <span className="material-symbols-outlined">check_circle</span>}
            </button>
        ))}
      </div>

      <div className="flex gap-4">
          <button onClick={handleGenerate} disabled={generating} className="flex-[2] bg-white text-black font-black py-5 rounded-[2rem] shadow-xl active:scale-95 transition-all flex items-center justify-center gap-3">
              {generating ? <span className="material-symbols-outlined animate-spin">refresh</span> : <span className="material-symbols-outlined font-black">auto_awesome</span>}
              {generating ? "GENERATING..." : "GENERATE AUDIO"}
          </button>
          
          {audioBuffer && (
              <button onClick={handleDownload} className="flex-1 bg-surface border border-border text-primary font-black py-5 rounded-[2rem] flex items-center justify-center hover:bg-primary hover:text-black transition-all">
                  <span className="material-symbols-outlined text-3xl">download</span>
              </button>
          )}
      </div>
    </div>
  );
};

export default Voiceover;
