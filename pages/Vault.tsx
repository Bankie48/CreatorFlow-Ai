
import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

interface ScriptItem {
    id: number;
    title: string;
    platform: string;
    edited: string;
    status: string;
    type: 'script';
}

interface MediaItem {
    id: number;
    title: string;
    type: 'image' | 'video' | 'audio';
    url: string;
    size: string;
    date: string;
    mimeType: string;
}

const Vault: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [viewMode, setViewMode] = useState<'scripts' | 'media'>('scripts');
  
  const [scripts, setScripts] = useState<ScriptItem[]>(() => {
      const saved = localStorage.getItem('cf_vault_scripts');
      return saved ? JSON.parse(saved) : [
        { id: 1, title: 'Growth Hack #1', platform: 'TikTok', edited: '2 hours ago', status: 'synced', type: 'script' },
        { id: 2, title: 'Tech Review 2024', platform: 'YouTube', edited: '1 day ago', status: 'offline', type: 'script' },
      ];
  });

  const [media, setMedia] = useState<MediaItem[]>(() => {
      const saved = localStorage.getItem('cf_vault_media');
      return saved ? JSON.parse(saved) : [
        { id: 101, title: 'B-Roll Nature', type: 'video', url: 'https://picsum.photos/seed/v1/400/225', size: '12MB', date: 'Oct 24', mimeType: 'video/mp4' },
        { id: 102, title: 'Background Loop', type: 'image', url: 'https://picsum.photos/seed/i2/400/400', size: '2.4MB', date: 'Oct 23', mimeType: 'image/jpeg' },
      ];
  });

  useEffect(() => {
      localStorage.setItem('cf_vault_scripts', JSON.stringify(scripts));
  }, [scripts]);

  useEffect(() => {
      localStorage.setItem('cf_vault_media', JSON.stringify(media));
  }, [media]);
  
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleDeleteScript = (id: number) => {
      if(window.confirm('Futa muswada huu?')) {
          setScripts(scripts.filter(s => s.id !== id));
      }
  };

  const handleDownloadScript = (script: ScriptItem) => {
    const blob = new Blob([`Script: ${script.title}\nPlatform: ${script.platform}\n\n[Content placeholder]`], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${script.title}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadMedia = (item: MediaItem) => {
    const a = document.createElement('a');
    a.href = item.url;
    a.download = `${item.title}.${item.mimeType.split('/')[1] || 'bin'}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      setIsUploading(true);
      const reader = new FileReader();
      reader.onloadend = () => {
          const type = file.type.split('/')[0] as 'image' | 'video' | 'audio';
          const newMedia: MediaItem = {
              id: Date.now(),
              title: file.name.split('.')[0],
              type: ['image', 'video', 'audio'].includes(type) ? type : 'image',
              url: reader.result as string,
              mimeType: file.type,
              size: `${(file.size / (1024 * 1024)).toFixed(1)}MB`,
              date: 'Leo'
          };
          setMedia([newMedia, ...media]);
          setIsUploading(false);
          setViewMode('media');
      };
      reader.readAsDataURL(file);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] p-6 pb-32 max-w-lg mx-auto selection:bg-primary">
        <input type="file" ref={fileInputRef} className="hidden" accept="image/*,video/*,audio/*" onChange={handleFileChange} />

        <header className="flex items-center justify-between mb-12 pt-2">
            <div>
                <h1 className="text-4xl font-black tracking-tighter leading-tight uppercase">GHALA</h1>
                <p className="text-primary text-[10px] font-black uppercase tracking-[0.3em] mt-2">Vault Storage V2</p>
            </div>
            <div className="flex items-center gap-3">
                <div className="size-12 rounded-2xl bg-surface border border-border flex items-center justify-center text-primary shadow-2xl">
                    <span className="material-symbols-outlined font-black">inventory_2</span>
                </div>
            </div>
        </header>

        <div className="bg-surface p-1.5 rounded-2xl border border-border flex relative mb-10">
            <div className={`absolute top-1.5 bottom-1.5 w-[calc(50%-6px)] bg-primary rounded-xl transition-all duration-500 ease-out ${viewMode === 'media' ? 'left-[calc(50%+3px)]' : 'left-1.5'}`}></div>
            <button onClick={() => setViewMode('scripts')} className={`flex-1 relative z-10 py-3 text-[10px] font-black uppercase tracking-[0.2em] transition-colors ${viewMode === 'scripts' ? 'text-black' : 'text-gray-500'}`}>Scripts</button>
            <button onClick={() => setViewMode('media')} className={`flex-1 relative z-10 py-3 text-[10px] font-black uppercase tracking-[0.2em] transition-colors ${viewMode === 'media' ? 'text-black' : 'text-gray-500'}`}>Media</button>
        </div>

        <div className="space-y-6 animate-fade-in">
            {viewMode === 'scripts' ? (
                scripts.map((script) => (
                    <div key={script.id} className="bg-surface border border-border p-8 rounded-[2.5rem] flex flex-col gap-6 relative overflow-hidden shadow-2xl group">
                        <div className="flex items-start gap-5 relative z-10">
                            <div className="size-16 rounded-2xl bg-[#0a0a0a] flex items-center justify-center text-primary border border-white/5 shadow-inner">
                                <span className="material-symbols-outlined text-3xl font-black">edit_note</span>
                            </div>
                            <div className="flex-1">
                                <div className="flex items-center justify-between mb-3">
                                    <h3 className="text-xl font-black tracking-tight uppercase">{script.title}</h3>
                                </div>
                                <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest">{script.platform} • {script.edited}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 pt-6 border-t border-white/5 relative z-10">
                            <button onClick={() => handleDownloadScript(script)} className="flex-1 py-4 text-[10px] font-black uppercase tracking-widest rounded-xl bg-white/5 hover:bg-primary hover:text-black flex items-center justify-center gap-3 transition-all">
                                <span className="material-symbols-outlined text-xl">download</span> Download
                            </button>
                            <button onClick={() => handleDeleteScript(script.id)} className="size-14 rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white flex items-center justify-center transition-all">
                                <span className="material-symbols-outlined font-black">delete</span>
                            </button>
                        </div>
                    </div>
                ))
            ) : (
                <div className="grid grid-cols-2 gap-5">
                    {media.map((item) => (
                        <div key={item.id} className="bg-surface border border-border rounded-[2rem] overflow-hidden group hover:border-primary transition-all shadow-2xl relative">
                            <div className="aspect-square bg-background relative overflow-hidden">
                                <img src={item.url} alt={item.title} className="w-full h-full object-cover opacity-50 group-hover:opacity-100 transition-all duration-700" />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center gap-3 transition-opacity">
                                    <button onClick={() => handleDownloadMedia(item)} className="size-12 rounded-2xl bg-primary text-black flex items-center justify-center shadow-2xl active:scale-90 transition-transform">
                                        <span className="material-symbols-outlined font-black">download</span>
                                    </button>
                                    <button onClick={() => { if(window.confirm('Delete?')) setMedia(media.filter(m => m.id !== item.id)) }} className="size-12 rounded-2xl bg-red-500 text-white flex items-center justify-center shadow-2xl active:scale-90 transition-transform">
                                        <span className="material-symbols-outlined font-black">delete</span>
                                    </button>
                                </div>
                                <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-primary text-black text-[8px] font-black uppercase tracking-[0.2em] z-20">
                                    {item.type}
                                </div>
                            </div>
                            <div className="p-5">
                                <h3 className="text-xs font-black truncate uppercase tracking-tight">{item.title}</h3>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>

        <div className="fixed bottom-28 right-8 z-40">
             <button onClick={() => fileInputRef.current?.click()} className="size-16 rounded-[1.8rem] bg-white text-black shadow-2xl flex items-center justify-center hover:rotate-12 transition-all active:scale-90 group">
                <span className="material-symbols-outlined text-4xl font-black">add</span>
             </button>
        </div>
    </div>
  );
};

export default Vault;
