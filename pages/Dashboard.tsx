
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { user, isAdmin } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');

  const creditPercentage = user ? (user.credits.remaining / user.credits.total) * 100 : 0;
  const isLowCredits = !isAdmin && (user?.credits.remaining || 0) <= 2;

  return (
    <div className="min-h-screen pb-32 p-6 max-w-lg mx-auto bg-[#0a0a0a]">
      {/* Admin Floating Control Button - Only visible to Admins */}
      {isAdmin && (
        <button 
          onClick={() => navigate('/admin')}
          className="fixed bottom-24 right-6 z-[60] size-16 bg-primary text-black rounded-2xl shadow-[0_0_30px_rgba(244,157,37,0.5)] flex items-center justify-center group active:scale-90 transition-all border-4 border-black"
        >
            <span className="material-symbols-outlined text-4xl font-black group-hover:rotate-90 transition-transform">settings_input_component</span>
        </button>
      )}

      {/* Top Floating Header */}
      <div className="flex items-center justify-between mb-8 pt-2">
        <div className="flex items-center gap-3">
          <div 
            onClick={() => navigate('/settings')}
            className="w-12 h-12 rounded-2xl bg-surface border-2 border-primary/20 overflow-hidden cursor-pointer active:scale-90 transition-transform"
          >
              <img src={user?.avatar || "https://picsum.photos/100"} alt="Profile" className="w-full h-full object-cover" />
          </div>
          <div>
            <h1 className="font-black text-xl tracking-tighter leading-none uppercase">{user?.name.split(' ')[0]}</h1>
            <p className="text-primary text-[10px] font-black uppercase tracking-widest mt-1">
                {isAdmin ? 'SYSTEM ROOT' : 'CREATOR HUB'}
            </p>
          </div>
        </div>
        
        <button 
          onClick={() => navigate(isAdmin ? '/admin' : '/subscription')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl border transition-all active:scale-95 ${
            isLowCredits 
            ? 'bg-red-500 text-white border-red-400 animate-pulse shadow-lg shadow-red-500/20' 
            : 'bg-primary/10 text-primary border-primary/20 hover:bg-primary hover:text-black'
          }`}
        >
          <span className="material-symbols-outlined text-lg font-black">{isAdmin ? 'shield' : 'add_circle'}</span>
          <span className="text-[10px] font-black uppercase tracking-widest">
            {isAdmin ? 'ADMIN ACCESS' : `${user?.credits.remaining} CREDITS`}
          </span>
        </button>
      </div>

      {/* Global Search Bar */}
      <div className="relative mb-8 group">
          <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
              <span className="material-symbols-outlined text-gray-500 group-focus-within:text-primary transition-colors font-black">search</span>
          </div>
          <input 
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('dash.search').toUpperCase()}
            className="w-full bg-surface border border-border rounded-[2rem] py-5 pl-16 pr-8 text-xs font-black tracking-widest focus:border-primary outline-none transition-all placeholder:text-gray-800 uppercase"
          />
      </div>

      {/* Main Credit Gauge */}
      <div className="bg-surface rounded-[2.5rem] p-8 border border-border mb-8 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 p-6 opacity-5">
              <span className="material-symbols-outlined text-8xl">{isAdmin ? 'command_key' : 'account_balance_wallet'}</span>
          </div>
          <div className="relative z-10">
              <div className="flex justify-between items-end mb-6">
                  <div>
                      <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.2em] mb-2">
                        {isAdmin ? 'SYSTEM ACCESS' : t('dash.credits').toUpperCase()}
                      </p>
                      <h3 className="text-4xl font-black tracking-tighter uppercase">
                        {isAdmin ? 'UNLIMITED' : <>{user?.credits.remaining}<span className="text-gray-600 text-lg">/{user?.credits.total}</span></>}
                      </h3>
                  </div>
                  {!isLowCredits && (
                    <button 
                        onClick={() => navigate(isAdmin ? '/admin' : '/subscription')}
                        className="text-primary text-[10px] font-black uppercase tracking-widest border-b-2 border-primary/30 pb-1 hover:border-primary transition-all"
                    >
                        {isAdmin ? t('dash.admin_btn').toUpperCase() : t('dash.upgrade').toUpperCase()}
                    </button>
                  )}
              </div>
              <div className="w-full bg-white/5 h-3 rounded-full overflow-hidden border border-white/5">
                  <div 
                    className={`h-full transition-all duration-1000 ${isLowCredits ? 'bg-red-500' : 'bg-primary'} shadow-[0_0_15px_rgba(244,157,37,0.4)]`}
                    style={{ width: `${isAdmin ? 100 : creditPercentage}%` }}
                  ></div>
              </div>
          </div>
      </div>

      {/* Today's Mission */}
      <section className="mb-10">
        <h2 className="text-xs font-black uppercase tracking-[0.2em] text-gray-500 mb-6 flex items-center gap-3">
          <span className="h-px flex-1 bg-border"></span>
          {t('dash.today').toUpperCase()}
          <span className="h-px flex-1 bg-border"></span>
        </h2>
        <div className="bg-surface rounded-[2.5rem] border border-border overflow-hidden shadow-2xl group cursor-pointer" onClick={() => navigate(isAdmin ? '/admin' : '/teleprompter')}>
            <div className="h-44 bg-gray-900 relative">
                <img src="https://picsum.photos/500/300?grayscale" alt="Task" className="w-full h-full object-cover opacity-40 group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent"></div>
                <div className="absolute bottom-4 left-6 bg-primary text-black text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full">
                    {isAdmin ? 'ADMIN CONTROL' : 'DAILY SUGGESTION'}
                </div>
            </div>
            <div className="p-8 pt-2">
                <h3 className="text-2xl font-black tracking-tighter mb-2 uppercase">{t('dash.record')}</h3>
                <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest leading-relaxed mb-6">
                    {isAdmin ? 'MONITOR GLOBAL PLATFORM VITALS' : 'START YOUR CONTENT JOURNEY TODAY'}
                </p>
                <button className="w-full bg-white text-black font-black py-4 rounded-2xl flex items-center justify-center gap-3 hover:bg-primary transition-all active:scale-95 shadow-xl uppercase text-xs tracking-widest">
                    {isAdmin ? 'OPEN CONSOLE' : t('dash.start_rec')}
                </button>
            </div>
        </div>
      </section>

      {/* Navigation Quick Actions */}
      <section className="grid grid-cols-2 gap-4">
          <button onClick={() => navigate('/script-engine')} className="p-6 bg-surface border border-border rounded-[2rem] flex flex-col items-center gap-3 hover:border-primary/50 transition-all shadow-xl">
              <div className="size-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-3xl font-black">edit_note</span>
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest">{t('nav.create')}</span>
          </button>
          <button onClick={() => navigate('/trends')} className="p-6 bg-surface border border-border rounded-[2rem] flex flex-col items-center gap-3 hover:border-primary/50 transition-all shadow-xl">
              <div className="size-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-400">
                  <span className="material-symbols-outlined text-3xl font-black">trending_up</span>
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest">{t('dash.trends')}</span>
          </button>
      </section>
    </div>
  );
};

export default Dashboard;
