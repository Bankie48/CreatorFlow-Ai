
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const ForgotPassword: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [isSent, setIsSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setIsSent(true);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 max-w-lg mx-auto bg-background">
      <div className="w-full max-w-md space-y-8 animate-fade-in">
        {!isSent ? (
            <>
                <div className="text-center">
                    <div className="size-16 bg-surface border border-border rounded-xl mx-auto flex items-center justify-center mb-6 shadow-xl">
                        <span className="material-symbols-outlined text-4xl text-primary">lock_reset</span>
                    </div>
                    <h2 className="text-3xl font-extrabold text-white">{t('auth.reset_title')}</h2>
                    <p className="mt-2 text-gray-400">{t('auth.reset_desc')}</p>
                </div>

                <form onSubmit={handleSubmit} className="bg-surface p-6 rounded-2xl border border-border shadow-2xl space-y-6">
                    <div>
                        <label className="text-xs font-bold uppercase text-primary tracking-widest block mb-2">{t('auth.email')}</label>
                        <div className="relative">
                            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">mail</span>
                            <input 
                                type="email" 
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-background border border-border rounded-xl p-3 pl-12 text-white focus:border-primary outline-none transition-colors" 
                                placeholder="user@creatorflow.ai" 
                            />
                        </div>
                    </div>
                    
                    <button 
                        type="submit"
                        disabled={loading}
                        className="w-full bg-primary hover:bg-primary-hover text-black font-bold py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg transition-all active:scale-95 disabled:opacity-50"
                    >
                        {loading ? <span className="material-symbols-outlined animate-spin">refresh</span> : t('auth.send_link')}
                        {!loading && <span className="material-symbols-outlined">send</span>}
                    </button>

                    <Link to="/login" className="w-full py-3 rounded-xl border border-border text-xs font-bold text-gray-400 flex items-center justify-center gap-2 hover:bg-white/5 transition-colors">
                        <span className="material-symbols-outlined text-sm">arrow_back</span>
                        {t('auth.back_to_login')}
                    </Link>
                </form>
            </>
        ) : (
            <div className="animate-fade-in text-center space-y-6">
                <div className="size-24 bg-primary/10 border border-primary/30 rounded-full mx-auto flex items-center justify-center mb-8 relative">
                    <div className="absolute inset-0 bg-primary/20 rounded-full animate-ping"></div>
                    <span className="material-symbols-outlined text-5xl text-primary relative z-10">mark_email_read</span>
                </div>
                <h2 className="text-3xl font-extrabold text-white">{t('auth.check_email')}</h2>
                <p className="text-gray-400 text-lg leading-relaxed">{t('auth.check_email_desc')}</p>
                
                <div className="pt-8 space-y-4">
                    <p className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">Demo Shortcut</p>
                    <button 
                        onClick={() => navigate('/reset-password')}
                        className="w-full bg-white/5 border border-border text-primary font-bold py-3 rounded-xl hover:bg-white/10 transition-colors"
                    >
                        Simulate Email Link Click
                    </button>
                    <Link to="/login" className="block text-sm font-bold text-gray-400 hover:text-white transition-colors">
                        {t('auth.back_to_login')}
                    </Link>
                </div>
            </div>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;
