
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const ResetPassword: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [passwords, setPasswords] = useState({ new: '', confirm: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [apc, setApc] = useState('');

  useEffect(() => {
      // Mocking context: if it was a real link, we'd fetch the user's Anti-Phishing code 
      // based on a token in the URL to prove site authenticity.
      setApc('Blue Simba 255');
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwords.new !== passwords.confirm) {
        alert(t('profile.error_mismatch'));
        return;
    }
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => navigate('/login'), 2500);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 max-w-lg mx-auto bg-background">
      <div className="w-full max-w-md space-y-8 animate-fade-in">
        {!success ? (
            <>
                <div className="text-center">
                    <div className="size-16 bg-surface border border-border rounded-xl mx-auto flex items-center justify-center mb-6 shadow-xl">
                        <span className="material-symbols-outlined text-4xl text-primary">shield_person</span>
                    </div>
                    <h2 className="text-3xl font-extrabold text-white">{t('auth.new_password_title')}</h2>
                    <p className="mt-2 text-gray-400">{t('auth.new_password_desc')}</p>
                </div>

                <form onSubmit={handleSubmit} className="bg-surface p-6 rounded-2xl border border-border shadow-2xl space-y-6">
                    {/* Security Handshake */}
                    <div className="p-4 bg-primary/5 border border-primary/20 rounded-xl">
                        <div className="flex items-center gap-2 mb-1">
                            <span className="material-symbols-outlined text-primary text-sm">handshake</span>
                            <span className="text-[10px] font-bold uppercase text-gray-400">Security Handshake</span>
                        </div>
                        <p className="text-[10px] text-gray-500 mb-1">Confirming authenticity with your private code:</p>
                        <p className="text-sm font-black text-white tracking-widest uppercase">{apc || 'NO CODE SET'}</p>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label className="text-xs font-bold uppercase text-primary tracking-widest block mb-2">{t('profile.new_password')}</label>
                            <div className="relative">
                                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">lock</span>
                                <input 
                                    type="password" 
                                    required
                                    value={passwords.new}
                                    onChange={(e) => setPasswords({...passwords, new: e.target.value})}
                                    className="w-full bg-background border border-border rounded-xl p-3 pl-12 text-white focus:border-primary outline-none transition-colors" 
                                    placeholder="••••••••" 
                                />
                            </div>
                        </div>
                        <div>
                            <label className="text-xs font-bold uppercase text-primary tracking-widest block mb-2">{t('profile.confirm_password')}</label>
                            <div className="relative">
                                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">lock_open</span>
                                <input 
                                    type="password" 
                                    required
                                    value={passwords.confirm}
                                    onChange={(e) => setPasswords({...passwords, confirm: e.target.value})}
                                    className="w-full bg-background border border-border rounded-xl p-3 pl-12 text-white focus:border-primary outline-none transition-colors" 
                                    placeholder="••••••••" 
                                />
                            </div>
                        </div>
                    </div>
                    
                    <button 
                        type="submit"
                        disabled={loading}
                        className="w-full bg-primary hover:bg-primary-hover text-black font-bold py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg transition-all active:scale-95 disabled:opacity-50"
                    >
                        {loading ? <span className="material-symbols-outlined animate-spin">refresh</span> : t('auth.update_password')}
                        {!loading && <span className="material-symbols-outlined text-sm">vpn_key</span>}
                    </button>
                </form>
            </>
        ) : (
            <div className="animate-fade-in text-center space-y-6">
                <div className="size-24 bg-green-500/10 border border-green-500/30 rounded-full mx-auto flex items-center justify-center mb-8 relative">
                    <span className="material-symbols-outlined text-5xl text-green-500 relative z-10">verified</span>
                </div>
                <h2 className="text-3xl font-extrabold text-white">{t('profile.password_success')}</h2>
                <p className="text-gray-400 text-lg leading-relaxed">Your account is now secure. Redirecting to login...</p>
                <div className="w-16 h-1 bg-gray-800 mx-auto rounded-full overflow-hidden">
                    <div className="h-full bg-green-500 animate-[loading_2.5s_linear]"></div>
                </div>
            </div>
        )}
      </div>
      <style>{`
        @keyframes loading {
            from { width: 0% }
            to { width: 100% }
        }
      `}</style>
    </div>
  );
};

export default ResetPassword;
