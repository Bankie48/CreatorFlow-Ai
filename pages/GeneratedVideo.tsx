import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const GeneratedVideo: React.FC = () => {
    const { state } = useLocation();
    const navigate = useNavigate();
    const { t } = useLanguage();
    const [format, setFormat] = useState('mp4');
    const [upscaling, setUpscaling] = useState(false);
    
    const videoUrl = state?.videoUrl;
    const topic = state?.topic;
    const res = state?.resolution || '720p';

    if (!videoUrl) {
        return (
            <div className="min-h-screen flex items-center justify-center p-6 bg-background">
                <div className="text-center">
                    <p className="text-red-500 mb-4">No video data found.</p>
                    <button onClick={() => navigate('/script-engine')} className="text-primary underline">Go Back</button>
                </div>
            </div>
        );
    }

    const handleDownload = () => {
        const a = document.createElement('a');
        a.href = videoUrl;
        a.download = `creatorflow-ai-video.${format}`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    };

    const handleUpscale = () => {
        setUpscaling(true);
        // Simulate complex AI upscaling process
        setTimeout(() => {
            setUpscaling(false);
            alert("AI Upscale Simulated: Your video has been enhanced to 4K resolution (simulation). In a live environment, this would call an external upscaling engine.");
        }, 3000);
    };

    return (
        <div className="min-h-screen bg-background text-white p-4 pb-24 max-w-lg mx-auto">
             <header className="flex items-center gap-3 mb-6">
                <button onClick={() => navigate(-1)} className="size-10 rounded-full hover:bg-surface flex items-center justify-center">
                    <span className="material-symbols-outlined">arrow_back</span>
                </button>
                <h1 className="font-bold text-lg">AI Studio Result</h1>
            </header>

            <div className="bg-surface rounded-2xl overflow-hidden border border-border shadow-2xl mb-6 relative">
                <video 
                    src={videoUrl} 
                    controls 
                    autoPlay 
                    loop 
                    className="w-full h-auto aspect-[9/16] object-cover"
                />
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur px-3 py-1 rounded-full border border-white/10 text-[10px] font-bold">
                    {res.toUpperCase()}
                </div>
            </div>

            <div className="space-y-4">
                <div className="flex gap-3">
                    <div className="flex-1 bg-surface p-4 rounded-xl border border-border">
                        <h3 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Download Format</h3>
                        <select 
                            value={format} 
                            onChange={(e) => setFormat(e.target.value)}
                            className="w-full bg-transparent font-bold outline-none text-primary"
                        >
                            <option value="mp4" className="bg-surface">MP4 (Standard)</option>
                            <option value="mov" className="bg-surface">MOV (ProRes)</option>
                            <option value="gif" className="bg-surface">GIF (Loop)</option>
                        </select>
                    </div>
                    <button 
                        onClick={handleUpscale}
                        disabled={upscaling}
                        className="flex-1 bg-surface p-4 rounded-xl border border-border flex flex-col items-center justify-center hover:bg-white/5 transition-colors group"
                    >
                        <span className={`material-symbols-outlined text-primary mb-1 ${upscaling ? 'animate-spin' : 'group-hover:scale-110 transition-transform'}`}>
                            {upscaling ? 'sync' : 'high_quality'}
                        </span>
                        <span className="text-[10px] font-bold uppercase">{upscaling ? 'Processing...' : 'Upscale to 4K'}</span>
                    </button>
                </div>

                <button 
                    onClick={handleDownload}
                    className="w-full bg-primary hover:bg-primary-hover text-black font-bold py-4 rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all active:scale-95"
                >
                    <span className="material-symbols-outlined">download</span>
                    Download {format.toUpperCase()}
                </button>
                
                <button 
                    onClick={() => navigate('/dashboard')}
                    className="w-full bg-surface hover:bg-gray-800 text-white font-bold py-4 rounded-xl border border-border flex items-center justify-center gap-2 transition-all"
                >
                    <span className="material-symbols-outlined">home</span>
                    Back to Dashboard
                </button>
            </div>
        </div>
    );
};

export default GeneratedVideo;