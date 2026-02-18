
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

type PaymentMethod = 'mobile' | 'bank' | 'card' | null;
type CheckoutStep = 'plans' | 'methods' | 'details' | 'processing';

interface Plan {
    id: string;
    nameKey: string;
    price: string;
    period: string;
    features: string[];
    recommended?: boolean;
    color: string;
    buttonColor: string;
}

const Subscription: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  
  const [step, setStep] = useState<CheckoutStep>('plans');
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>(null);
  const [carrier, setCarrier] = useState('M-Pesa');
  const [phoneNumber, setPhoneNumber] = useState('');

  const plans: Plan[] = [
    {
        id: 'starter',
        nameKey: 'sub.starter',
        price: 'FREE',
        period: '',
        features: [t('sub.feat.credits_10'), t('sub.feat.hd')],
        color: 'border-border opacity-60',
        buttonColor: 'bg-white/10 text-gray-500'
    },
    {
        id: 'basic',
        nameKey: 'sub.basic',
        price: 'TZS 25,000',
        period: '/mo',
        features: [t('sub.feat.credits_100'), t('sub.feat.hd'), t('sub.feat.image')],
        color: 'border-blue-500 shadow-lg shadow-blue-500/10',
        recommended: true,
        buttonColor: 'bg-blue-500 text-white'
    },
    {
        id: 'pro',
        nameKey: 'sub.pro',
        price: 'TZS 50,000',
        period: '/mo',
        features: [t('sub.feat.credits_unlimited'), t('sub.feat.4k'), 'VIP Support'],
        color: 'border-primary shadow-2xl shadow-primary/20',
        recommended: false,
        buttonColor: 'bg-primary text-black'
    }
  ];

  const handleSelectPlan = (plan: Plan) => {
    if (plan.id === 'starter') return; 
    setSelectedPlan(plan);
    setStep('methods');
  };

  const handleSelectMethod = (method: PaymentMethod) => {
    setSelectedMethod(method);
    setStep('details');
  };

  const handleFinalPay = () => {
    setStep('processing');
    setTimeout(() => {
        navigate('/payment-success', { state: { plan: selectedPlan } });
    }, 3000);
  };

  return (
    <div className="min-h-screen p-6 pb-24 max-w-lg mx-auto bg-[#0a0a0a] selection:bg-primary selection:text-black">
      <header className="flex justify-between items-center mb-10 pt-2">
        <button onClick={() => step === 'plans' ? navigate(-1) : setStep(step === 'details' ? 'methods' : 'plans')} className="size-12 rounded-2xl bg-surface border border-border flex items-center justify-center text-gray-400">
            <span className="material-symbols-outlined font-black">{step === 'plans' ? 'close' : 'arrow_back'}</span>
        </button>
        <h2 className="font-black text-[10px] uppercase tracking-[0.4em] text-gray-500">Upgrade Center</h2>
        <div className="size-12"></div>
      </header>

      {step === 'plans' && (
        <div className="animate-fade-in space-y-10">
            <div className="text-center space-y-2">
                <h1 className="text-4xl font-black tracking-tighter leading-tight uppercase">UPGRADE FLOW</h1>
                <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.2em]">Scale Your Content Potential</p>
            </div>
            <div className="space-y-6">
                {plans.map((plan) => (
                    <div key={plan.id} onClick={() => handleSelectPlan(plan)} className={`relative p-8 rounded-[2.5rem] border-2 bg-surface transition-all cursor-pointer group ${plan.color}`}>
                        <div className="flex justify-between items-start mb-6">
                            <div>
                                <h3 className="text-2xl font-black tracking-tight mb-1 uppercase">{t(plan.nameKey)}</h3>
                                <p className="text-2xl font-black text-white">{plan.price}<span className="text-[10px] text-gray-600 ml-1">{plan.period}</span></p>
                            </div>
                        </div>
                        <div className="space-y-3 mb-8">
                            {plan.features.map((f, i) => (
                                <div key={i} className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-gray-400">
                                    <span className="material-symbols-outlined text-sm text-primary">check_circle</span>
                                    {f}
                                </div>
                            ))}
                        </div>
                        <button className={`w-full py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] transition-all ${plan.buttonColor}`}>SELECT PLAN</button>
                    </div>
                ))}
            </div>
        </div>
      )}

      {step === 'methods' && (
        <div className="animate-fade-in space-y-8">
             <div className="text-center">
                <h2 className="text-3xl font-black tracking-tighter uppercase">Payment Method</h2>
                <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.2em] mt-2">Secure Transactions Guaranteed</p>
             </div>
             <div className="space-y-4">
                <button onClick={() => handleSelectMethod('mobile')} className="w-full p-6 rounded-[2rem] bg-surface border border-border hover:border-primary flex items-center justify-between group transition-all">
                    <div className="flex items-center gap-5">
                        <span className="material-symbols-outlined text-4xl text-primary font-black">smartphone</span>
                        <div className="text-left">
                            <p className="font-black text-sm uppercase">Mobile Money</p>
                            <p className="text-[9px] text-gray-500 font-black uppercase tracking-widest mt-1">M-Pesa, Tigo, Airtel</p>
                        </div>
                    </div>
                </button>
                <button onClick={() => handleSelectMethod('card')} className="w-full p-6 rounded-[2rem] bg-surface border border-border hover:border-primary flex items-center justify-between group transition-all">
                    <div className="flex items-center gap-5">
                        <span className="material-symbols-outlined text-4xl text-blue-500 font-black">credit_card</span>
                        <div className="text-left">
                            <p className="font-black text-sm uppercase">Card Payment</p>
                            <p className="text-[9px] text-gray-500 font-black uppercase tracking-widest mt-1">Visa / Mastercard / Amex</p>
                        </div>
                    </div>
                </button>
             </div>
        </div>
      )}

      {step === 'details' && (
          <div className="animate-fade-in space-y-10">
              <div className="text-center">
                  <h2 className="text-3xl font-black tracking-tighter uppercase">Finalize Payment</h2>
                  <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.2em] mt-2">Enter Billing Identity</p>
              </div>
              <div className="space-y-8">
                  {selectedMethod === 'mobile' ? (
                      <div className="space-y-6">
                        <input type="tel" placeholder="07XX XXX XXX" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} className="w-full bg-surface border border-border rounded-2xl py-5 px-8 text-xl font-black tracking-widest text-white focus:border-primary outline-none" />
                      </div>
                  ) : (
                      <div className="space-y-4">
                        <input placeholder="CARD NUMBER" className="w-full bg-surface border border-border rounded-2xl py-4 px-6 text-sm font-black tracking-widest outline-none" />
                        <div className="flex gap-4">
                            <input placeholder="MM/YY" className="w-full bg-surface border border-border rounded-2xl py-4 px-6 text-sm font-black tracking-widest outline-none" />
                            <input placeholder="CVC" className="w-full bg-surface border border-border rounded-2xl py-4 px-6 text-sm font-black tracking-widest outline-none" />
                        </div>
                      </div>
                  )}
              </div>
              <div className="fixed bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-[#0a0a0a] to-transparent z-40 max-w-lg mx-auto">
                <button onClick={handleFinalPay} className="w-full bg-primary text-black font-black py-6 rounded-[2.5rem] shadow-[0_20px_50px_rgba(244,157,37,0.4)] flex items-center justify-center gap-4 text-xs uppercase tracking-[0.4em] border-4 border-white/10">
                    LIPA SASA <span className="material-symbols-outlined font-black">lock</span>
                </button>
              </div>
          </div>
      )}

      {step === 'processing' && (
          <div className="min-h-[60vh] flex flex-col items-center justify-center text-center space-y-8 animate-fade-in">
              <span className="material-symbols-outlined text-6xl text-primary animate-spin">refresh</span>
              <div>
                <h3 className="text-3xl font-black tracking-tighter uppercase">Processing Intelligence</h3>
                <p className="text-gray-500 text-[10px] font-black uppercase tracking-[0.3em] mt-2">Checking Bank Protocol...</p>
              </div>
          </div>
      )}
    </div>
  );
};

export default Subscription;
