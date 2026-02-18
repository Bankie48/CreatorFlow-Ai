
import React, { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

const Teleprompter: React.FC = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { consumeCredits } = useAuth();
  const videoRef = useRef<HTMLVideoElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const [recordedVideoUrl, setRecordedVideoUrl] = useState<string | null>(null);
  
  const [recording, setRecording] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  
  const [speed] = useState(1.5);
  const [fontSize] = useState(32);
  const [text] = useState(state?.script || "Start by talking about your viral idea. Hook the audience in the first 3 seconds!");

  useEffect(() => {
    let currentStream: MediaStream | null = null;
    const initCamera = async () => {
        try {
            currentStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
            if (videoRef.current) videoRef.current.srcObject = currentStream;
        } catch (err) {
            setCameraError("Camera Access Required");
        }
    };
    initCamera();
    return () => currentStream?.getTracks().forEach(track => track.stop());
  }, []);

  // AUTO SCROLL LOGIC
  useEffect(() => {
    let interval: any;
    if (recording && scrollRef.current) {
        interval = setInterval(() => {
            if (scrollRef.current) {
                scrollRef.current.scrollTop += speed;
            }
        }, 30);
    }
    return () => clearInterval(interval);
  }, [recording, speed]);

  const startRecording = () => {
    if (!consumeCredits(1)) {
        alert(t('dash.insufficient'));
        navigate('/subscription');
        return;
    }

    setRecording(true);
    chunksRef.current = [];
    if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        try {
            const mediaRecorder = new MediaRecorder(stream);
            mediaRecorderRef.current = mediaRecorder;
            mediaRecorder.ondataavailable = (e) => chunksRef.current.push(e.data);
            mediaRecorder.onstop = () => {
                const blob = new Blob(chunksRef.current, { type: 'video/webm' });
                setRecordedVideoUrl(URL.createObjectURL(blob));
                setIsExporting(false);
                setVideoReady(true);
            };
            mediaRecorder.start();
        } catch (e) {}
    }
  };

  const handleStopRecording = () => {
      setRecording(false);
      if (mediaRecorderRef.current?.state !== 'inactive') {
          setIsExporting(true);
          mediaRecorderRef.current?.stop();
      }
  };

  const handleDownload = () => {
      if (recordedVideoUrl) {
        const a = document.createElement('a');
        a.href = recordedVideoUrl;
        a.download = `creator-video-${Date.now()}.webm`;
        a.click();
      }
      navigate('/dashboard');
  };

  if (videoReady) {
      return (
          <div className="fixed inset-0 bg-black flex flex-col items-center justify-center p-8 text-center">
              <div className="size-24 rounded-full bg-primary/20 flex items-center justify-center mb-8 border border-primary/20">
                <span className="material-symbols-outlined text-5xl text-primary font-black animate-bounce">verified</span>
              </div>
              <h1 className="text-3xl font-black uppercase tracking-tighter mb-4">CONTENT READY</h1>
              <p className="text-gray-500 text-xs font-black uppercase tracking-widest mb-10">Your recording is processed and ready for download.</p>
              <button onClick={handleDownload} className="w-full max-w-xs bg-primary text-black font-black py-5 rounded-2xl flex items-center justify-center gap-4 shadow-2xl uppercase tracking-widest text-xs">
                  <span className="material-symbols-outlined font-black">download</span> EXPORT CONTENT
              </button>
          </div>
      );
  }

  return (
    <div className="fixed inset-0 bg-black overflow-hidden font-sans">
      {!cameraError ? (
        <video ref={videoRef} autoPlay playsInline muted className="absolute inset-0 w-full h-full object-cover opacity-50 grayscale" />
      ) : (
        <div className="absolute inset-0 w-full h-full flex items-center justify-center bg-gray-950">
             <p className="text-red-500 text-[10px] font-black uppercase tracking-[0.4em]">{cameraError.toUpperCase()}</p>
        </div>
      )}

      {isExporting && (
          <div className="absolute inset-0 z-50 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center">
              <span className="material-symbols-outlined text-6xl text-primary animate-spin mb-6">sync</span>
              <p className="font-black uppercase tracking-[0.4em] text-xs">FINALIZING STREAM...</p>
          </div>
      )}
      
      <div className={`absolute inset-0 z-10 flex flex-col ${isExporting ? 'hidden' : 'flex'}`}>
        <div className="flex justify-between items-center p-6 bg-gradient-to-b from-black to-transparent">
            <button onClick={() => navigate(-1)} className="size-12 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-center text-white active:scale-90">
                <span className="material-symbols-outlined font-black">close</span>
            </button>
            <div className="bg-black/40 backdrop-blur-md px-5 py-2 rounded-full border border-white/10 flex items-center gap-3">
                <div className={`size-2 rounded-full ${recording ? 'bg-red-500 animate-pulse' : 'bg-gray-500'}`}></div>
                <span className="text-white text-[10px] font-black uppercase tracking-[0.3em]">{recording ? 'RECORDING' : 'STANDBY'}</span>
            </div>
            <div className="size-12"></div>
        </div>

        <div className="flex-1 flex items-center justify-center px-10 relative overflow-hidden">
            <div ref={scrollRef} className="w-full h-80 overflow-y-auto no-scrollbar text-center relative pointer-events-none">
                <div className="h-40"></div>
                <p 
                    className="font-black leading-relaxed transition-all duration-300 uppercase tracking-tighter" 
                    style={{ fontSize: `${fontSize}px`, color: '#ffffff' }}
                >
                    {text}
                </p>
                <div className="h-80"></div>
            </div>
            <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-[80%] h-20 border-y border-primary/30 pointer-events-none bg-primary/5"></div>
        </div>

        <div className="p-10 pb-16 bg-gradient-to-t from-black via-black/90 to-transparent">
            <div className="flex justify-center items-center">
                <button 
                    onClick={() => recording ? handleStopRecording() : startRecording()} 
                    className={`size-24 rounded-full border-8 border-white/10 flex items-center justify-center transition-all shadow-2xl ${recording ? 'bg-red-600 scale-110' : 'bg-primary active:scale-95'}`}
                >
                    <div className={`bg-white transition-all ${recording ? 'size-8 rounded-sm' : 'size-10 rounded-full'}`}></div>
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Teleprompter;
