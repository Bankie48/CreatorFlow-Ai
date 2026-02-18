
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

type SecurityTab = 'health' | 'mfa' | 'phishing' | 'password' | 'sessions' | 'tips' | 'logs';
type MFAStep = 'choose' | 'setup' | 'verify' | 'success';

const Security: React.FC = () => {
  const { t, language, setLanguage } = useLanguage();
  const { user, updateSecurity, addSecurityLog, revokeSession, changePassword } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<SecurityTab>('health');
  const [phishingCode, setPhishingCode] = useState(user?.antiPhishingCode || '');
  const [isUpdating, setIsUpdating] = useState(false);
  const [passwords, setPasswords] = useState({ old: '', new: '', confirm: '' });
  
  // MFA Wizard State
  const [mfaStep, setMfaStep] = useState<MFAStep>('choose');
  const [mfaType, setMfaType] = useState<'app' | 'sms' | null>(null);
  const [mfaCode, setMfaCode] = useState('');

  const securityScore = user ? (
    (user.mfaEnabled ? 50 : 0) + 
    (user.antiPhishingCode ? 50 : 0)
  ) : 0;

  const handleStartMFA = (type: 'app' | 'sms') => {
    setMfaType(type);
    setMfaStep('setup');
  };

  const handleVerifyMFA = () => {
    setIsUpdating(true);
    setTimeout(() => {
      updateSecurity({ mfaEnabled: true });
      addSecurityLog('2FA Enabled via ' + (mfaType?.toUpperCase()), 'success');
      setIsUpdating(false);
      setMfaStep('success');
    }, 1500);
  };

  const handleSavePhishingCode = () => {
    setIsUpdating(true);
    setTimeout(() => {
      updateSecurity({ antiPhishingCode: phishingCode });
      addSecurityLog('Anti-Phishing Code Updated', 'success');
      setIsUpdating(false);
      alert("Code Saved! Next time you login, check for this phrase to ensure site authenticity.");
    }, 1000);
  };

  const handlePassUpdate = async (e: React.FormEvent) => {
      e.preventDefault();
      if (passwords.new !== passwords.confirm) {
          alert("PASSWORDS DO NOT MATCH");
          return;
      }
      setIsUpdating(true);
      await changePassword(passwords.old, passwords.new);
      setIsUpdating(false);
      alert("PASSWORD UPDATED SUCCESSFULLY");
      setPasswords({ old: '', new: '', confirm: '' });
  };

  return (
    <div className="min-h-screen bg-background text-white p-4 pb-24 max-w-lg mx-auto selection:bg-primary">
        <header className="flex items-center justify-between mb-8 pt-4">
            <div className="flex items-center gap-4">
                <button onClick={() => navigate(-1)} className="size-10 rounded-xl bg-surface border border-border flex items-center justify-center text-gray-400 active:scale-90">
                    <span className="material-symbols-outlined">arrow_back</span>
                </button>
                <h1 className="text-2xl font-black uppercase tracking-tighter leading-none">SAFE CENTER</h1>
            </div>
            <div className="flex bg-surface p-1 rounded-lg border border-border">
                <button 
                  onClick={() => setLanguage(language === 'en' ? 'sw' : 'en')}
                  className="px-3 py-1 text-[10px] font-black uppercase tracking-widest hover:text-primary transition-colors"
                >
                  {language}
                </button>
            </div>
        </header>
        
        {/* Score Header */}
        <div className="bg-surface border border-border rounded-[2.5rem] p-8 mb-8 relative overflow-hidden shadow-2xl">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-lg font-black uppercase tracking-tight">SECURITY HEALTH</h2>
                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mt-1">PROTECTION LEVEL</p>
                </div>
                <div className={`size-16 rounded-2xl border-2 flex items-center justify-center font-black text-xl shadow-inner ${
                    securityScore === 100 ? 'border-green-500 text-green-500 bg-green-500/5' : 'border-primary text-primary bg-primary/5'
                }`}>
                    {securityScore}%
                </div>
            </div>
            <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                <div 
                  className={`h-full transition-all duration-1000 ${securityScore === 100 ? 'bg-green-500 shadow-[0_0_10px_#22c55e]' : 'bg-primary shadow-[0_0_10px_#f49d25]'}`}
                  style={{ width: `${securityScore}%` }}
                ></div>
            </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar mb-8 pb-4">
            {[
                { id: 'health', icon: 'verified_user', label: 'Safety' },
                { id: 'mfa', icon: 'key', label: 'MFA' },
                { id: 'password', icon: 'lock', label: 'Pass' },
                { id: 'sessions', icon: 'devices', label: 'Devices' },
                { id: 'phishing', icon: 'phishing', label: 'Anti-Phish' },
                { id: 'logs', icon: 'history', label: 'Logs' }
            ].map(tab => (
                <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as SecurityTab)}
                    className={`flex items-center gap-2 px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest border-2 transition-all whitespace-nowrap ${
                        activeTab === tab.id ? 'bg-primary border-primary text-black shadow-lg shadow-primary/20' : 'bg-surface border-border text-gray-500'
                    }`}
                >
                    <span className="material-symbols-outlined text-lg">{tab.icon}</span>
                    {tab.label}
                </button>
            ))}
        </div>

        {/* Tab Content */}
        <div className="space-y-6">
            {activeTab === 'health' && (
                <div className="space-y-4 animate-fade-in">
                    <div className="bg-surface p-8 rounded-[2.5rem] border border-border shadow-2xl">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="size-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                                <span className="material-symbols-outlined text-4xl">security</span>
                            </div>
                            <h3 className="font-black text-lg uppercase tracking-tight">Active Shield</h3>
                        </div>
                        <p className="text-xs text-gray-500 font-medium leading-relaxed mb-8 uppercase tracking-wide">
                            CreatorFlow AI is actively monitoring your account for suspicious logins and unusual API activity. Your data is encrypted with 256-bit AES protocol.
                        </p>
                        <button className="w-full py-4 bg-white/5 border-2 border-border rounded-2xl text-[10px] font-black uppercase tracking-widest hover:border-primary hover:text-primary transition-all active:scale-95">
                            Run Full System Audit
                        </button>
                    </div>
                </div>
            )}

            {activeTab === 'password' && (
                <form onSubmit={handlePassUpdate} className="bg-surface p-8 rounded-[2.5rem] border border-border shadow-2xl animate-fade-in space-y-8">
                    <div>
                        <h3 className="font-black text-lg uppercase tracking-tight">Update Credentials</h3>
                        <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mt-2">SECURE YOUR ACCESS</p>
                    </div>
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-primary uppercase tracking-widest ml-1">OLD PASSWORD</label>
                            <input 
                                type="password"
                                value={passwords.old}
                                onChange={(e) => setPasswords({...passwords, old: e.target.value})}
                                className="w-full bg-background border-2 border-border rounded-2xl p-4 text-sm font-bold focus:border-primary outline-none transition-all"
                                placeholder="••••••••"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-primary uppercase tracking-widest ml-1">NEW PASSWORD</label>
                            <input 
                                type="password"
                                value={passwords.new}
                                onChange={(e) => setPasswords({...passwords, new: e.target.value})}
                                className="w-full bg-background border-2 border-border rounded-2xl p-4 text-sm font-bold focus:border-primary outline-none transition-all"
                                placeholder="••••••••"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-primary uppercase tracking-widest ml-1">CONFIRM NEW PASSWORD</label>
                            <input 
                                type="password"
                                value={passwords.confirm}
                                onChange={(e) => setPasswords({...passwords, confirm: e.target.value})}
                                className="w-full bg-background border-2 border-border rounded-2xl p-4 text-sm font-bold focus:border-primary outline-none transition-all"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>
                    <button type="submit" className="w-full bg-white text-black font-black py-5 rounded-2xl shadow-xl active:scale-95 transition-all uppercase text-[11px] tracking-widest">
                        {isUpdating ? 'UPDATING...' : 'SAVE NEW PASSWORD'}
                    </button>
                </form>
            )}

            {activeTab === 'mfa' && (
                <div className="bg-surface p-8 rounded-[2.5rem] border border-border shadow-2xl animate-fade-in">
                    {mfaStep === 'choose' && !user?.mfaEnabled && (
                        <div className="space-y-8">
                            <div>
                                <h3 className="font-black text-xl uppercase tracking-tight">Set up 2FA</h3>
                                <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mt-2">Protect your account with an extra layer of security.</p>
                            </div>
                            <div className="space-y-4">
                                <button onClick={() => handleStartMFA('app')} className="w-full p-6 bg-background border-2 border-border rounded-[2rem] flex items-center gap-5 hover:border-primary transition-all group active:scale-95">
                                    <span className="material-symbols-outlined text-primary text-4xl font-black group-hover:scale-110 transition-transform">smartphone</span>
                                    <div className="text-left">
                                        <p className="text-sm font-black uppercase">Authenticator App</p>
                                        <p className="text-[9px] text-gray-500 font-black uppercase tracking-widest mt-1">Google/Microsoft Authenticator</p>
                                    </div>
                                </button>
                                <button onClick={() => handleStartMFA('sms')} className="w-full p-6 bg-background border-2 border-border rounded-[2rem] flex items-center gap-5 hover:border-primary transition-all group active:scale-95">
                                    <span className="material-symbols-outlined text-primary text-4xl font-black group-hover:scale-110 transition-transform">sms</span>
                                    <div className="text-left">
                                        <p className="text-sm font-black uppercase">SMS Verification</p>
                                        <p className="text-[9px] text-gray-500 font-black uppercase tracking-widest mt-1">Fast Global Delivery</p>
                                    </div>
                                </button>
                            </div>
                        </div>
                    )}

                    {mfaStep === 'setup' && (
                        <div className="space-y-8 animate-fade-in text-center">
                            <h3 className="font-black text-xl uppercase tracking-tight">{mfaType === 'app' ? 'Scan Protocol' : 'Identity Phone'}</h3>
                            {mfaType === 'app' ? (
                                <div className="size-48 bg-white mx-auto rounded-3xl p-6 flex items-center justify-center shadow-inner">
                                    <span className="material-symbols-outlined text-black text-7xl font-black">qr_code_2</span>
                                </div>
                            ) : (
                                <input type="tel" placeholder="+255 XXX XXX XXX" className="w-full bg-background border-2 border-border rounded-2xl p-5 text-lg font-black tracking-widest outline-none focus:border-primary transition-all" />
                            )}
                            <button onClick={() => setMfaStep('verify')} className="w-full bg-primary text-black font-black py-5 rounded-2xl shadow-xl uppercase tracking-widest text-xs">Verify Protocol</button>
                            <button onClick={() => setMfaStep('choose')} className="w-full text-[10px] font-black text-gray-600 uppercase tracking-widest">Cancel Action</button>
                        </div>
                    )}

                    {mfaStep === 'verify' && (
                        <div className="space-y-8 animate-fade-in text-center">
                            <h3 className="font-black text-xl uppercase tracking-tight">Enter Secure Code</h3>
                            <input 
                                type="text" 
                                maxLength={6}
                                value={mfaCode}
                                onChange={(e) => setMfaCode(e.target.value)}
                                placeholder="000000" 
                                className="w-48 bg-background border-2 border-border rounded-2xl p-5 text-4xl text-center font-black tracking-[0.2em] focus:border-primary outline-none transition-all" 
                            />
                            <button onClick={handleVerifyMFA} disabled={mfaCode.length < 6 || isUpdating} className="w-full bg-primary text-black font-black py-5 rounded-2xl shadow-xl disabled:opacity-50 uppercase tracking-widest text-xs">
                                {isUpdating ? 'SYNCING...' : 'ENABLE SHIELD'}
                            </button>
                        </div>
                    )}

                    {(mfaStep === 'success' || user?.mfaEnabled) && (
                        <div className="text-center py-10 animate-fade-in">
                            <div className="size-20 bg-green-500/10 border-2 border-green-500/30 rounded-[2rem] mx-auto flex items-center justify-center mb-8 shadow-inner shadow-green-500/5">
                                <span className="material-symbols-outlined text-green-500 text-4xl font-black">verified</span>
                            </div>
                            <h3 className="text-2xl font-black mb-2 uppercase tracking-tight">2FA IS ACTIVE</h3>
                            <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest mb-10 leading-relaxed">Your account is now protected by enterprise-grade MFA protocol.</p>
                            <button 
                                onClick={() => {
                                    updateSecurity({ mfaEnabled: false });
                                    setMfaStep('choose');
                                }}
                                className="text-[10px] font-black text-red-500 border-2 border-red-500/20 px-6 py-3 rounded-xl hover:bg-red-500 hover:text-white transition-all active:scale-95"
                            >
                                DISABLE SHIELD
                            </button>
                        </div>
                    )}
                </div>
            )}

            {activeTab === 'sessions' && (
                <div className="space-y-6 animate-fade-in">
                    <div className="flex justify-between items-center px-4">
                        <h3 className="font-black text-sm uppercase tracking-tight">Active Sessions</h3>
                        <button className="text-[10px] font-black text-primary uppercase tracking-widest border-b border-primary/30 pb-1">KILL ALL OTHERS</button>
                    </div>
                    <div className="space-y-4">
                        {user?.sessions.map(session => (
                            <div key={session.id} className="bg-surface p-6 rounded-[2.5rem] border border-border flex items-center justify-between shadow-xl group">
                                <div className="flex items-center gap-5">
                                    <div className="size-14 rounded-2xl bg-white/5 flex items-center justify-center text-primary border border-white/5 shadow-inner">
                                        <span className="material-symbols-outlined text-3xl">
                                            {session.device.includes('iPhone') ? 'smartphone' : 'laptop'}
                                        </span>
                                    </div>
                                    <div className="text-left">
                                        <div className="flex items-center gap-3">
                                            <p className="text-sm font-black uppercase">{session.device} • {session.browser}</p>
                                            {session.isCurrent && <span className="text-[9px] bg-primary text-black px-2 py-0.5 rounded-full font-black uppercase tracking-tighter">THIS</span>}
                                        </div>
                                        <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mt-1">{session.location} • {session.lastActive}</p>
                                    </div>
                                </div>
                                {!session.isCurrent && (
                                    <button 
                                        onClick={() => revokeSession(session.id)}
                                        className="size-12 rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white flex items-center justify-center transition-all active:scale-90"
                                    >
                                        <span className="material-symbols-outlined text-2xl font-black">logout</span>
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {activeTab === 'logs' && (
                <div className="space-y-3 animate-fade-in">
                    {user?.securityLogs.map(log => (
                        <div key={log.id} className="bg-surface p-6 rounded-2xl border border-border flex items-center justify-between hover:bg-white/2 transition-all group">
                            <div className="flex items-center gap-5">
                                <div className={`size-12 rounded-xl flex items-center justify-center border ${
                                    log.status === 'success' ? 'bg-green-500/10 text-green-500 border-green-500/20' : 'bg-primary/10 text-primary border-primary/20'
                                }`}>
                                    <span className="material-symbols-outlined text-2xl font-black">
                                        {log.status === 'success' ? 'verified' : 'priority_high'}
                                    </span>
                                </div>
                                <div>
                                    <p className="text-xs font-black uppercase tracking-tight">{log.event}</p>
                                    <p className="text-[9px] text-gray-500 font-black uppercase tracking-widest mt-1">{log.time} • IP: {log.ip}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    </div>
  );
};

export default Security;
