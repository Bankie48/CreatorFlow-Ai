
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

const Login: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const { t, language, setLanguage } = useLanguage();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [step, setStep] = useState(1); 

  const handleNext = () => {
    if (!email) return;
    setStep(2);
  };

  const handleLogin = (role: 'user' | 'admin') => {
    login(role, email || (role === 'admin' ? 'admin@creatorflow.ai' : 'user@creatorflow.ai'));
    if (role === 'admin') {
      navigate('/admin');
    } else {
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-[#0a0a0a] selection:bg-primary selection:text-black relative overflow-hidden">
      <div className="absolute top-0 right-0 size-96 bg-primary/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
      
      <div className="absolute top-8 right-8 z-50">
          <button 
            onClick={() => setLanguage(language === 'en' ? 'sw' : 'en')}
            className="flex items-center gap-2 bg-surface/80 backdrop-blur-md border border-border px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:border-primary transition-all shadow-xl"
          >
            <span className="material-symbols-outlined text-sm text-primary">translate</span>
            {language === 'en' ? 'SW' : 'EN'}
          </button>
      </div>

      <div className="w-full max-w-sm space-y-10 animate-fade-in relative z-10">
        <div className="text-center space-y-4">
            <div className="size-20 bg-primary rounded-[2.5rem] mx-auto flex items-center justify-center shadow-[0_0_50px_rgba(244,157,37,0.3)] group border border-white/20">
                <span className="material-symbols-outlined text-5xl text-black font-black group-hover:rotate-12 transition-transform duration-500">bolt</span>
            </div>
            <div>
                <h1 className="text-5xl font-black text-white tracking-tighter leading-tight uppercase">
                    {t('auth.app_name')}
                </h1>
                <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.3em] mt-2 text-center">
                    PREMIUM CONTENT ENGINE
                </p>
            </div>
        </div>

        <div className="space-y-6">
            <div className="bg-surface p-8 rounded-[2.5rem] border border-border shadow-2xl relative">
                 {step === 1 ? (
                    <div className="space-y-6 animate-fade-in">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-primary uppercase tracking-[0.2em] ml-1">{t('auth.email_access')}</label>
                            <input 
                                type="email" 
                                value={email} 
                                onChange={(e) => setEmail(e.target.value)} 
                                className="w-full bg-background border border-border rounded-2xl py-4 px-6 text-white font-bold focus:border-primary outline-none transition-all placeholder:text-gray-700 uppercase" 
                                placeholder="YOUR@EMAIL.COM" 
                            />
                        </div>
                        <button onClick={handleNext} className="w-full bg-primary text-black font-black py-4 rounded-2xl flex items-center justify-center gap-3 shadow-[0_10px_30px_rgba(244,157,37,0.3)] hover:scale-[1.02] active:scale-95 transition-all text-[11px] uppercase tracking-widest">
                            {t('auth.continue')} <span className="material-symbols-outlined font-black">arrow_forward</span>
                        </button>
                        
                        <div className="relative flex items-center justify-center py-4">
                            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/5"></div></div>
                            <span className="relative z-10 px-4 bg-surface text-[9px] font-black text-gray-600 uppercase tracking-widest">{t('auth.or_continue')}</span>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <button onClick={() => handleLogin('user')} className="flex items-center justify-center gap-3 py-4 rounded-2xl border border-border bg-background hover:bg-white hover:text-black transition-all group shadow-xl">
                                <img src="https://www.google.com/s2/favicons?sz=64&domain=google.com" className="size-5 grayscale group-hover:grayscale-0 transition-all" alt="G" />
                                <span className="text-[9px] font-black uppercase tracking-widest">GOOGLE</span>
                            </button>
                            <button onClick={() => handleLogin('user')} className="flex items-center justify-center gap-3 py-4 rounded-2xl border border-border bg-background hover:bg-white hover:text-black transition-all group shadow-xl">
                                <img src="https://www.google.com/s2/favicons?sz=64&domain=facebook.com" className="size-5 grayscale group-hover:grayscale-0 transition-all" alt="F" />
                                <span className="text-[9px] font-black uppercase tracking-widest">FACEBOOK</span>
                            </button>
                        </div>
                    </div>
                 ) : (
                    <div className="space-y-8 animate-fade-in">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-primary uppercase tracking-[0.2em] ml-1">{t('auth.password_creds')}</label>
                            <input 
                                type="password" 
                                value={password} 
                                onChange={(e) => setPassword(e.target.value)} 
                                className="w-full bg-background border border-border rounded-2xl py-4 px-6 text-white font-bold focus:border-primary outline-none transition-all placeholder:text-gray-700" 
                                placeholder="••••••••" 
                            />
                        </div>
                        <div className="flex gap-3">
                            <button onClick={() => setStep(1)} className="size-14 rounded-2xl border border-border bg-background flex items-center justify-center text-gray-400 active:scale-90"><span className="material-symbols-outlined">arrow_back</span></button>
                            <button onClick={() => handleLogin('user')} className="flex-1 bg-primary text-black font-black py-4 rounded-2xl flex items-center justify-center gap-2 shadow-[0_10px_30px_rgba(244,157,37,0.3)] active:scale-95 transition-all text-[11px] uppercase tracking-widest">{t('auth.login_btn')}</button>
                        </div>
                    </div>
                 )}
            </div>
            
            <button 
                onClick={() => handleLogin('admin')}
                className="w-full py-4 bg-white/5 border border-white/10 rounded-2xl text-[10px] font-black text-gray-500 uppercase tracking-[0.3em] hover:bg-primary/10 hover:text-primary hover:border-primary/20 transition-all flex items-center justify-center gap-3 active:scale-95"
            >
                <span className="material-symbols-outlined text-lg">shield_person</span>
                {t('auth.admin_portal')}
            </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
