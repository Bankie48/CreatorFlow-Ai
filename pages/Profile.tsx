
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

type ProfileTab = 'info' | 'security' | 'password' | 'logs';

const Profile: React.FC = () => {
  const { t } = useLanguage();
  const { user, isAdmin, updateProfile, updateAvatar, logout, changePassword } = useAuth();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [activeTab, setActiveTab] = useState<ProfileTab>('info');
  const [isUpdating, setIsUpdating] = useState(false);
  const [toast, setToast] = useState<{ show: boolean; message: string }>({ show: false, message: '' });

  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [passwords, setPasswords] = useState({ old: '', new: '', confirm: '' });

  useEffect(() => {
    if (user) {
        setName(user.name);
        setEmail(user.email);
    }
  }, [user]);

  const showToast = (message: string) => {
      setToast({ show: true, message });
      setTimeout(() => setToast({ show: false, message: '' }), 3000);
  };

  const handleAvatarClick = () => {
      fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
          const reader = new FileReader();
          reader.onloadend = () => {
              const base64 = reader.result as string;
              updateAvatar(base64);
              showToast('VISUAL PROFILE UPDATED');
          };
          reader.readAsDataURL(file);
      }
  };

  const handleUpdateInfo = (e: React.FormEvent) => {
      e.preventDefault();
      setIsUpdating(true);
      setTimeout(() => {
          updateProfile({ name, email });
          setIsUpdating(false);
          showToast('ACCOUNT INFO SAVED');
      }, 800);
  };

  const handleChangePassword = async (e: React.FormEvent) => {
      e.preventDefault();
      if (passwords.new !== passwords.confirm) {
          alert('Passwords do not match!');
          return;
      }
      setIsUpdating(true);
      const success = await changePassword(passwords.old, passwords.new);
      setIsUpdating(false);
      if (success) {
          showToast('PASSWORD UPDATED SUCCESSFULLY');
          setPasswords({ old: '', new: '', confirm: '' });
      }
  };

  const securityScore = user ? (
    (user.mfaEnabled ? 50 : 0) + 
    (user.antiPhishingCode ? 50 : 0) +
    (user.role === 'admin' ? 100 : 0)
  ) : 0;

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white p-6 pb-24 max-w-lg mx-auto selection:bg-primary selection:text-black">
        <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileChange} />

        {/* Toast Notification */}
        <div className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 transform ${toast.show ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0 pointer-events-none'}`}>
            <div className="bg-white text-black px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-3">
                <span className="material-symbols-outlined text-lg font-black">check_circle</span>
                <span className="font-black text-[10px] uppercase tracking-widest">{toast.message}</span>
            </div>
        </div>

        <header className="flex items-center justify-between mb-10 pt-4">
            <div>
                <h1 className="text-4xl font-black tracking-tighter leading-tight uppercase">{t('profile.title')}</h1>
                <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.2em] mt-1">CREATOR SETTINGS</p>
            </div>
            <button onClick={() => { logout(); navigate('/login'); }} className="size-12 bg-red-500/10 text-red-500 rounded-2xl flex items-center justify-center hover:bg-red-500 hover:text-white transition-all active:scale-90">
                <span className="material-symbols-outlined text-2xl font-black">logout</span>
            </button>
        </header>

        {/* Profile Card */}
        <div className="bg-surface border border-border rounded-[2.5rem] p-8 mb-8 relative overflow-hidden shadow-2xl">
            <div className="flex flex-col items-center gap-6">
                <div onClick={handleAvatarClick} className="relative group cursor-pointer active:scale-90 transition-transform">
                    <div className="size-28 rounded-[2rem] overflow-hidden border-4 border-primary ring-8 ring-primary/5">
                        <img src={user?.avatar || "https://picsum.photos/200"} alt="Avatar" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    </div>
                    <div className="absolute -bottom-2 -right-2 size-10 bg-white text-black rounded-xl flex items-center justify-center shadow-xl border border-border">
                         <span className="material-symbols-outlined text-xl font-black">photo_camera</span>
                    </div>
                </div>
                <div className="text-center">
                    <h2 className="text-2xl font-black tracking-tighter uppercase">{user?.name}</h2>
                    <p className="text-primary text-[10px] font-black uppercase tracking-[0.2em] mt-1">
                        {isAdmin ? 'PLATFORM ADMINISTRATOR' : 'PRO CREATOR TIER'}
                    </p>
                </div>
            </div>

            <div className="mt-8 pt-8 border-t border-white/5 space-y-4">
                <div className="flex justify-between items-center">
                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">ACCOUNT HEALTH</p>
                    <span className="text-[10px] font-black text-green-500">{Math.min(100, securityScore)}% SECURE</span>
                </div>
                <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                    <div className="h-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.4)] transition-all duration-1000" style={{ width: `${Math.min(100, securityScore)}%` }}></div>
                </div>
            </div>
        </div>

        {/* Admin Access Button (if applicable) - Prominently Placed */}
        {isAdmin && (
            <button 
                onClick={() => navigate('/admin')}
                className="w-full mb-8 bg-primary text-black p-6 rounded-[2.5rem] flex items-center justify-between hover:scale-[1.02] transition-all group active:scale-95 shadow-[0_15px_30px_rgba(244,157,37,0.4)] border-4 border-white/10"
            >
                <div className="flex items-center gap-4 text-left">
                    <div className="size-12 rounded-2xl bg-black/10 flex items-center justify-center">
                        <span className="material-symbols-outlined text-3xl font-black">settings_input_component</span>
                    </div>
                    <div>
                        <h3 className="font-black text-sm uppercase tracking-tight">OPEN ADMIN CONTROL</h3>
                        <p className="text-[9px] font-black uppercase opacity-60">System Root Management</p>
                    </div>
                </div>
                <span className="material-symbols-outlined font-black">arrow_forward</span>
            </button>
        )}

        {/* Tab Selection */}
        <div className="flex bg-surface p-1.5 rounded-2xl border border-border mb-8 overflow-x-auto no-scrollbar">
            {[
                { id: 'info', icon: 'person', label: t('profile.identity').toUpperCase() },
                { id: 'password', icon: 'lock', label: t('profile.password').toUpperCase() },
                { id: 'security', icon: 'verified_user', label: t('profile.safe').toUpperCase() },
                { id: 'logs', icon: 'history', label: t('profile.logs').toUpperCase() }
            ].map(tab => (
                <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as ProfileTab)}
                    className={`flex-1 min-w-[100px] flex items-center justify-center gap-2 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                        activeTab === tab.id ? 'bg-primary text-black shadow-xl shadow-primary/20' : 'text-gray-500 hover:text-white'
                    }`}
                >
                    <span className="material-symbols-outlined text-lg">{tab.icon}</span>
                    {tab.label}
                </button>
            ))}
        </div>

        <div className="animate-fade-in">
            {activeTab === 'info' && (
                <form onSubmit={handleUpdateInfo} className="space-y-6">
                    <div className="bg-surface p-8 rounded-[2.5rem] border border-border space-y-6 shadow-2xl">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-primary uppercase tracking-[0.2em] ml-1">JINA KAMILI</label>
                            <input 
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full bg-background border border-border rounded-2xl py-4 px-6 text-sm font-bold focus:border-primary outline-none transition-all uppercase"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-primary uppercase tracking-[0.2em] ml-1">BARUA PEPE</label>
                            <input 
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-background border border-border rounded-2xl py-4 px-6 text-sm font-bold focus:border-primary outline-none transition-all"
                            />
                        </div>
                    </div>
                    <button type="submit" className="w-full bg-white text-black font-black py-4 rounded-2xl shadow-xl hover:bg-primary transition-all active:scale-95 uppercase tracking-widest text-xs">
                        {t('profile.save')}
                    </button>
                </form>
            )}

            {activeTab === 'password' && (
                <form onSubmit={handleChangePassword} className="space-y-6">
                    <div className="bg-surface p-8 rounded-[2.5rem] border border-border space-y-6 shadow-2xl">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-primary uppercase tracking-[0.2em] ml-1">CURRENT PASSWORD</label>
                            <input 
                                type="password"
                                value={passwords.old}
                                onChange={(e) => setPasswords({...passwords, old: e.target.value})}
                                className="w-full bg-background border border-border rounded-2xl py-4 px-6 text-sm font-bold focus:border-primary outline-none transition-all"
                                placeholder="••••••••"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-primary uppercase tracking-[0.2em] ml-1">NEW PASSWORD</label>
                            <input 
                                type="password"
                                value={passwords.new}
                                onChange={(e) => setPasswords({...passwords, new: e.target.value})}
                                className="w-full bg-background border border-border rounded-2xl py-4 px-6 text-sm font-bold focus:border-primary outline-none transition-all"
                                placeholder="••••••••"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-primary uppercase tracking-[0.2em] ml-1">CONFIRM NEW PASSWORD</label>
                            <input 
                                type="password"
                                value={passwords.confirm}
                                onChange={(e) => setPasswords({...passwords, confirm: e.target.value})}
                                className="w-full bg-background border border-border rounded-2xl py-4 px-6 text-sm font-bold focus:border-primary outline-none transition-all"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>
                    <button type="submit" className="w-full bg-primary text-black font-black py-4 rounded-2xl shadow-xl hover:scale-[1.02] transition-all active:scale-95 uppercase tracking-widest text-xs">
                        {isUpdating ? 'UPDATING...' : t('profile.change_pass')}
                    </button>
                </form>
            )}

            {activeTab === 'security' && (
                <div className="space-y-4">
                    <button onClick={() => navigate('/security')} className="w-full bg-surface border border-border p-6 rounded-[2rem] flex items-center justify-between hover:border-primary transition-all group">
                        <div className="flex items-center gap-4">
                            <div className="size-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                                <span className="material-symbols-outlined text-3xl font-black">verified_user</span>
                            </div>
                            <div className="text-left">
                                <h3 className="font-black text-sm tracking-tight uppercase">SECURITY COMMAND</h3>
                                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">MFA & ANTI-PHISH</p>
                            </div>
                        </div>
                        <span className="material-symbols-outlined text-gray-600 group-hover:text-primary transition-colors">chevron_right</span>
                    </button>
                </div>
            )}

            {activeTab === 'logs' && (
                <div className="space-y-3">
                    {user?.securityLogs.map(log => (
                        <div key={log.id} className="bg-surface p-5 rounded-2xl border border-border flex items-center justify-between group hover:border-white/20 transition-all">
                            <div className="flex items-center gap-4">
                                <div className={`size-10 rounded-xl flex items-center justify-center ${log.status === 'success' ? 'bg-green-500/10 text-green-500' : 'bg-primary/10 text-primary'}`}>
                                    <span className="material-symbols-outlined text-xl font-black">{log.status === 'success' ? 'verified' : 'priority_high'}</span>
                                </div>
                                <div>
                                    <p className="text-xs font-black tracking-tight uppercase">{log.event}</p>
                                    <p className="text-[9px] text-gray-500 font-bold uppercase tracking-widest">{log.time}</p>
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

export default Profile;
