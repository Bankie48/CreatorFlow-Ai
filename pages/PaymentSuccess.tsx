
import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const PaymentSuccess: React.FC = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const { t } = useLanguage();
  const plan = state?.plan || { nameKey: 'sub.pro', price: 'TZS 50,000' };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center max-w-lg mx-auto bg-background selection:bg-primary selection:text-black">
        <div className="relative mb-12">
            <div className="size-32 rounded-[2.5rem] bg-primary/10 flex items-center justify-center shadow-[0_0_50px_rgba(244,157,37,0.2)] border border-primary/20 rotate-12">
                <div className="size-20 rounded-2xl bg-primary flex items-center justify-center text-black shadow-xl -rotate-12">
                    <span className="material-symbols-outlined text-5xl font-black">check</span>
                </div>
            </div>
            {/* Confetti-like decor */}
            <div className="absolute -top-4 -right-4 size-4 bg-blue-500 rounded-full animate-bounce"></div>
            <div className="absolute top-1/2 -left-8 size-3 bg-primary rounded-full animate-pulse"></div>
        </div>

        <h1 className="text-4xl font-black tracking-tighter mb-2">{t('payment.success_title')}</h1>
        <p className="text-gray-500 font-bold uppercase tracking-widest text-xs mb-10">{t('payment.success_sub')}</p>

        <div className="w-full bg-surface border border-border rounded-[2.5rem] p-8 mb-12 text-left relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 p-4 opacity-5">
                <span className="material-symbols-outlined text-8xl">workspace_premium</span>
            </div>

            <div className="flex justify-between items-center border-b border-white/5 pb-6 mb-6">
                <div className="flex items-center gap-4">
                     <div className="size-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary border border-primary/20">
                        <span className="material-symbols-outlined text-2xl font-black">verified</span>
                     </div>
                     <div>
                        <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest mb-1">{t('payment.sub_label')}</p>
                        <p className="text-lg font-black">{t(plan.nameKey)}</p>
                     </div>
                </div>
                <div className="flex flex-col items-end">
                    <span className="bg-green-500 text-black text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-tighter shadow-lg shadow-green-500/20">ACTIVE</span>
                </div>
            </div>
            
            <div className="grid grid-cols-2 gap-8">
                <div>
                    <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest mb-2">{t('payment.amount')}</p>
                    <p className="text-xl font-black text-primary tracking-tighter">{plan.price}</p>
                </div>
                <div className="text-right">
                     <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest mb-2">{t('payment.method')}</p>
                     <p className="font-black text-white text-sm">MOBILE MONEY</p>
                </div>
            </div>
        </div>

        <button 
            onClick={() => navigate('/dashboard')} 
            className="w-full bg-primary hover:bg-primary-hover text-black font-black py-4 rounded-2xl flex items-center justify-center gap-3 shadow-2xl shadow-primary/30 transition-all active:scale-95 group"
        >
            {t('payment.start')} 
            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
        </button>
        
        <p className="mt-8 text-[10px] font-black text-gray-600 uppercase tracking-[0.2em]">Transaction ID: #CF-{Math.floor(Math.random()*1000000)}</p>
    </div>
  );
};

export default PaymentSuccess;
