
import React, { useState, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const ScriptEditor: React.FC = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [content, setContent] = useState(state?.scriptContent || "Start typing your script here...");
  const [isSaving, setIsSaving] = useState(false);
  const [toast, setToast] = useState<{ show: boolean; message: string }>({ show: false, message: '' });
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const showToastNotification = (msg: string) => {
    setToast({ show: true, message: msg });
    setTimeout(() => setToast({ show: false, message: '' }), 3000);
  };

  const handleDownloadScript = () => {
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `CreatorFlow_Script_${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToastNotification("Script Downloaded!");
  };

  const handleSaveDraft = () => {
      setIsSaving(true);
      setTimeout(() => {
          setIsSaving(false);
          showToastNotification("Draft Saved!");
      }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex flex-col max-w-lg mx-auto relative selection:bg-primary selection:text-black">
      {/* Premium Toast */}
      <div className={`fixed top-24 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 transform ${toast.show ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0 pointer-events-none'}`}>
        <div className="bg-white text-black px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-white/20">
            <span className="material-symbols-outlined text-xl font-black">verified</span>
            <span className="font-black text-[10px] uppercase tracking-widest">{toast.message}</span>
        </div>
      </div>

      {/* RE-DESIGNED HEADER */}
      <header className="sticky top-0 bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-white/5 z-20 p-6">
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-5">
                <button onClick={() => navigate(-1)} className="size-12 rounded-2xl bg-surface border border-border flex items-center justify-center text-gray-400 hover:text-white transition-all active:scale-90">
                    <span className="material-symbols-outlined font-black">arrow_back</span>
                </button>
                <div>
                    <h1 className="font-black text-3xl tracking-tighter uppercase leading-none">EDITOR</h1>
                    <div className="flex items-center gap-2 mt-2">
                        <span className="size-1.5 bg-green-500 rounded-full animate-pulse"></span>
                        <p className="text-[9px] font-black text-gray-500 uppercase tracking-[0.3em]">Draft V.102 • Cloud Active</p>
                    </div>
                </div>
            </div>
            <div className="flex gap-3">
                <button onClick={handleDownloadScript} className="size-12 rounded-2xl bg-surface border border-border flex items-center justify-center text-primary shadow-xl"><span className="material-symbols-outlined font-black">download</span></button>
                <button onClick={handleSaveDraft} className="px-6 py-2 rounded-2xl bg-white text-black font-black text-[10px] uppercase tracking-widest border border-white transition-all active:scale-95 shadow-[0_10px_20px_rgba(255,255,255,0.1)]">
                    {isSaving ? "SAVING..." : "SAVE"}
                </button>
            </div>
        </div>
      </header>

      <div className="flex-1 p-8 relative flex flex-col overflow-y-auto no-scrollbar pb-48">
        <textarea ref={textareaRef} value={content} onChange={(e) => setContent(e.target.value)} className="w-full min-h-[400px] bg-transparent border-none outline-none resize-none text-2xl leading-relaxed font-black tracking-tighter placeholder:text-gray-900" placeholder="Anza kuandika hapa..." />
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-[#0a0a0a] to-transparent z-30 max-w-lg mx-auto pointer-events-none">
        <div className="bg-surface/90 backdrop-blur-2xl border border-border rounded-[2.5rem] p-3 shadow-2xl flex items-center justify-between pointer-events-auto">
            <button onClick={() => navigate('/voiceover', { state: { text: content } })} className="flex-1 flex flex-col items-center py-4 text-gray-500 hover:text-primary transition-all">
                <span className="material-symbols-outlined text-3xl font-black">play_circle</span>
                <span className="text-[9px] font-black uppercase tracking-widest mt-2">Voiceover</span>
            </button>
            <div className="w-px h-12 bg-white/5"></div>
            <button onClick={() => navigate('/teleprompter', { state: { script: content } })} className="flex-[1.5] flex items-center justify-center gap-4 bg-primary text-black py-5 rounded-[2rem] shadow-[0_15px_30px_rgba(244,157,37,0.3)] active:scale-95 transition-all">
                <span className="material-symbols-outlined text-3xl font-black">videocam</span>
                <span className="text-[11px] font-black uppercase tracking-[0.2em]">Record</span>
            </button>
        </div>
      </div>
    </div>
  );
};

export default ScriptEditor;
