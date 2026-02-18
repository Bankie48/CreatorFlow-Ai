
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const Onboarding: React.FC = () => {
  const navigate = useNavigate();
  const { t, language, setLanguage } = useLanguage();
  const [selectedGoal, setSelectedGoal] = useState<string>('Grow audience');

  const goals = [
    { icon: 'trending_up', title: t('goal.grow'), desc: t('goal.grow.desc'), key: 'Grow audience', color: 'primary' },
    { icon: 'shopping_bag', title: t('goal.sell'), desc: t('goal.sell.desc'), key: 'Sell products', color: 'blue' },
    { icon: 'person_celebrate', title: t('goal.brand'), desc: t('goal.brand.desc'), key: 'Build brand', color: 'primary' },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex flex-col p-8 max-w-lg mx-auto pb-48 relative overflow-hidden selection:bg-primary selection:text-black">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 size-96 bg-primary/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 size-96 bg-blue-500/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2"></div>

      {/* Language Toggle */}
      <div className="absolute top-10 right-8 z-50">
        <button 
          onClick={() => setLanguage(language === 'en' ? 'sw' : 'en')}
          className="flex items-center gap-2 bg-surface/80 backdrop-blur-md border border-border rounded-2xl px-5 py-2.5 text-[10px] font-black uppercase tracking-widest hover:border-primary transition-all shadow-xl"
        >
          <span className="material-symbols-outlined text-sm text-primary">translate</span>
          {language === 'en' ? 'SW' : 'EN'}
        </button>
      </div>

      {/* Header Info */}
      <header className="mb-14 pt-6 relative z-10">
        <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
                <div className="size-10 bg-primary rounded-xl flex items-center justify-center text-black shadow-lg">
                    <span className="material-symbols-outlined font-black">bolt</span>
                </div>
                <span className="font-black text-xs tracking-widest uppercase">CREATORFLOW</span>
            </div>
            <p className="text-gray-600 text-[10px] font-black uppercase tracking-[0.3em]">{t('onboarding.step')}</p>
        </div>
        
        <div className="w-full bg-white/5 rounded-full h-1 overflow-hidden border border-white/5">
            <div className="bg-primary h-full rounded-full w-1/3 shadow-[0_0_15px_#f49d25]"></div>
        </div>
      </header>

      {/* Titles */}
      <div className="mb-14 relative z-10">
          <h1 className="text-6xl font-black tracking-tighter leading-[0.9] text-white uppercase mb-6">
            {t('onboarding.title_start')} <br/>
            <span className="text-primary italic">{t('onboarding.title_end')}</span>
          </h1>
          <p className="text-gray-500 text-xs font-black uppercase tracking-widest leading-relaxed pr-10">
            {t('onboarding.desc')}
          </p>
      </div>

      {/* Goal Cards */}
      <div className="space-y-6 flex-1 relative z-10">
        {goals.map((goal) => (
          <button
            key={goal.key}
            onClick={() => setSelectedGoal(goal.key)}
            className={`w-full text-left p-8 rounded-[2.5rem] border-2 transition-all duration-500 flex items-center gap-6 group relative overflow-hidden ${
              selectedGoal === goal.key
                ? 'border-primary bg-primary/5 shadow-2xl shadow-primary/10'
                : 'border-border bg-surface/50 backdrop-blur-sm hover:border-primary/40'
            }`}
          >
            {/* Active Glow Effect inside card */}
            {selectedGoal === goal.key && (
                <div className="absolute -right-4 -bottom-4 size-32 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
            )}

            <div className={`size-16 rounded-[1.5rem] flex items-center justify-center shrink-0 border transition-transform duration-500 ${
                 selectedGoal === goal.key 
                 ? 'bg-primary text-black border-primary scale-110 shadow-lg' 
                 : 'bg-[#0a0a0a] text-gray-400 border-white/5 group-hover:text-primary'
            }`}>
              <span className="material-symbols-outlined text-3xl font-black">{goal.icon}</span>
            </div>
            
            <div className="flex-1 relative z-10">
              <p className={`text-xl font-black tracking-tighter uppercase mb-1 transition-colors ${selectedGoal === goal.key ? 'text-white' : 'text-gray-400'}`}>
                {goal.title}
              </p>
              <p className="text-[9px] text-gray-500 font-black uppercase tracking-widest opacity-60">
                {goal.desc}
              </p>
            </div>

            {selectedGoal === goal.key && (
                <div className="size-10 rounded-full bg-primary/20 flex items-center justify-center border border-primary/20 animate-fade-in">
                    <span className="material-symbols-outlined text-primary font-black">check_circle</span>
                </div>
            )}
          </button>
        ))}
      </div>

      {/* Continue Action */}
      <div className="fixed bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a] to-transparent z-40 max-w-lg mx-auto">
          <button
            onClick={() => navigate('/dashboard')}
            className="w-full bg-primary hover:bg-primary-hover text-black font-black py-6 rounded-[2.5rem] flex items-center justify-center gap-4 shadow-[0_20px_50px_rgba(244,157,37,0.4)] transition-all active:scale-95 group text-xs uppercase tracking-[0.4em] border-4 border-white/10"
          >
            {t('onboarding.continue')} 
            <span className="material-symbols-outlined font-black group-hover:translate-x-2 transition-transform">arrow_forward</span>
          </button>
      </div>
    </div>
  );
};

export default Onboarding;
