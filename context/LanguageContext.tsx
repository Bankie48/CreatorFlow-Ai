
import React, { createContext, useState, useContext, ReactNode } from 'react';

type Language = 'en' | 'sw';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    'auth.app_name': 'CREATORFLOW AI',
    'auth.email_access': 'EMAIL ACCESS',
    'auth.password_creds': 'PASSWORD CREDENTIALS',
    'auth.continue': 'CONTINUE',
    'auth.or_continue': 'OR CONTINUE WITH',
    'auth.login_btn': 'ACCESS ACCOUNT',
    'auth.admin_portal': 'ADMIN PORTAL ACCESS',
    'nav.home': 'HOME',
    'nav.scripts': 'VAULT',
    'nav.create': 'STUDIO',
    'nav.analytics': 'STATS',
    'nav.profile': 'PROFILE',
    'dash.credits': 'CREDITS BALANCE',
    'dash.upgrade': 'UPGRADE NOW',
    'dash.today': "TODAY'S MISSION",
    'dash.record': 'RECORD CONTENT',
    'dash.start_rec': 'START RECORDING',
    'dash.trends': 'TRENDS',
    'dash.admin_btn': 'ADMIN CONSOLE',
    'dash.insufficient': 'Insufficient credits! Please upgrade.',
    'dash.search': 'SEARCH TOOLS OR TRENDS...',
    'onboarding.step': 'STEP 01 OF 03',
    'onboarding.title_start': 'WHAT IS YOUR',
    'onboarding.title_end': 'MISSION?',
    'onboarding.desc': 'Select your primary goal to help our AI engine tailor the best viral strategies for your content.',
    'onboarding.continue': 'ACTIVATE MISSION',
    'goal.grow': 'GROW AUDIENCE',
    'goal.grow.desc': 'Focus on reach, followers, and viral hooks.',
    'goal.sell': 'SELL PRODUCTS',
    'goal.sell.desc': 'Conversion-led scripts and high-impact CTAs.',
    'goal.brand': 'BUILD BRAND',
    'goal.brand.desc': 'Storytelling and long-term authority building.',
    'sub.starter': 'STARTER',
    'sub.basic': 'BASIC',
    'sub.pro': 'PRO',
    'sub.feat.credits_10': '10 AI CREDITS / MO',
    'sub.feat.credits_100': '100 AI CREDITS / MO',
    'sub.feat.credits_unlimited': 'UNLIMITED AI CREDITS',
    'sub.feat.hd': '720P HD EXPORT',
    'sub.feat.4k': '4K ULTRA HD EXPORT',
    'sub.feat.image': 'AI IMAGE GENERATION',
    'profile.title': 'PROFILE',
    'profile.identity': 'IDENTITY',
    'profile.password': 'PASSWORD',
    'profile.safe': 'SAFE',
    'profile.logs': 'LOGS',
    'profile.save': 'SAVE SETTINGS',
    'profile.change_pass': 'UPDATE PASSWORD',
    'engine.title': 'AI STUDIO',
    'engine.topic': 'TOPIC OR IDEA',
    'engine.length': 'CONTENT LENGTH',
    'engine.platform': 'TARGET PLATFORM',
    'engine.generate': 'GENERATE',
    'vault.title': 'VAULT',
    'vault.scripts': 'SCRIPTS',
    'vault.media': 'MEDIA',
    'analytics.title': 'STATS',
    'analytics.subtitle': 'GLOBAL PERFORMANCE HUB',
    'analytics.live': 'LIVE DATA',
    'analytics.views': 'VIEWS',
    'analytics.engagement': 'ENGAGEMENT',
    'analytics.growth': 'GROWTH',
    'analytics.velocity': 'ENGAGEMENT VELOCITY',
    'analytics.week_trend': 'WEEKLY TREND',
    'analytics.regions': 'AUDIENCE GEOGRAPHY',
    'analytics.strategy': "TODAY'S STRATEGY",
    'analytics.tip_desc': 'Your Instagram videos are performing best at 10 PM. Try using trending Amapiano sounds to boost followers.',
    'analytics.export': 'EXPORT FULL INTELLIGENCE REPORT'
  },
  sw: {
    'auth.app_name': 'CREATORFLOW AI',
    'auth.email_access': 'INGIA KWA EMAIL',
    'auth.password_creds': 'NYWILA ZA AKAUNTI',
    'auth.continue': 'ENDELEA',
    'auth.or_continue': 'AU ENDELEA NA',
    'auth.login_btn': 'INGIA KWENYE AKAUNTI',
    'auth.admin_portal': 'MLANGO WA ADMIN',
    'nav.home': 'NYUMBANI',
    'nav.scripts': 'GHALA',
    'nav.create': 'STUDIO',
    'nav.analytics': 'TAKWIIMU',
    'nav.profile': 'WASIFU',
    'dash.credits': 'SALIO LA CREDITS',
    'dash.upgrade': 'ONGEZA SALIO',
    'dash.today': 'KAZI YA LEO',
    'dash.record': 'REKODI MAUDHUI',
    'dash.start_rec': 'ANZA KUREKODI',
    'dash.trends': 'ZINAZOVUMA',
    'dash.admin_btn': 'KONTROLI YA ADMIN',
    'dash.insufficient': 'Salio halitoshi! Tafadhali ongeza salio.',
    'dash.search': 'TAFUTA ZANA AU MITINDO...',
    'onboarding.step': 'HATUA YA 01 KATI YA 03',
    'onboarding.title_start': 'NINI',
    'onboarding.title_end': 'LENGO LAKO?',
    'onboarding.desc': 'Chagua lengo lako kuu ili injini yetu ya AI iweze kukuandalia mikakati bora ya kusambaa kwa maudhui yako.',
    'onboarding.continue': 'ANZA SAFARI',
    'goal.grow': 'KUZA WAFUASI',
    'goal.grow.desc': 'Lenga kufikia watu wengi na kuongeza wafuasi.',
    'goal.sell': 'UZA BIDHAA',
    'goal.sell.desc': 'Miswada inayolenga kuleta mauzo na wateja.',
    'goal.brand': 'JENGA JINA',
    'goal.brand.desc': 'Simulia hadithi na jenga mamlaka ya muda mrefu.',
    'sub.starter': 'STARTER',
    'sub.basic': 'BASIC',
    'sub.pro': 'PRO',
    'sub.feat.credits_10': 'CREDITS 10 KILA MWEZI',
    'sub.feat.credits_100': 'CREDITS 100 KILA MWEZI',
    'sub.feat.credits_unlimited': 'CREDITS BILA KIKOMO',
    'sub.feat.hd': 'UBORA WA 720P HD',
    'sub.feat.4k': 'UBORA WA 4K ULTRA HD',
    'sub.feat.image': 'AI YA KUTENGENEZA PICHA',
    'profile.title': 'WASIFU',
    'profile.identity': 'UTAMBULISHO',
    'profile.password': 'NYWILA',
    'profile.safe': 'USALAMA',
    'profile.logs': 'KUMBUKUMBU',
    'profile.save': 'HIFADHI MIPANGILIO',
    'profile.change_pass': 'BADILISHA NYWILA',
    'engine.title': 'AI STUDIO',
    'engine.topic': 'MADA AU WAZO',
    'engine.length': 'UREFU WA VIDEO',
    'engine.platform': 'MTANDAO LENGO',
    'engine.generate': 'TENGENEZA',
    'vault.title': 'GHALA',
    'vault.scripts': 'MISWADA',
    'vault.media': 'PICHA NA VIDEO',
    'analytics.title': 'TAKWIIMU',
    'analytics.subtitle': 'KITUO CHA UTENDAJI CHA DUNIA',
    'analytics.live': 'TAKWIIMU MUBASHARA',
    'analytics.views': 'WATAZAMAJI',
    'analytics.engagement': 'ENGAGEMENT',
    'analytics.growth': 'UKUAJI',
    'analytics.velocity': 'KASI YA USHIRIKISHAJI',
    'analytics.week_trend': 'MWENENDO WA WIKI',
    'analytics.regions': 'JIOGRAFIA YA WATAZAMAJI',
    'analytics.strategy': 'MKAKATI WA LEO',
    'analytics.tip_desc': 'Video zako za Instagram zinafanya vizuri zaidi saa nne usiku. Jaribu kutumia sauti za Amapiano zinazovuma sasa kuongeza wafuasi.',
    'analytics.export': 'PAKUA RIPOTI KAMILI YA KIINTELIJENSIA'
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('cf_lang');
    return (saved as Language) || 'en';
  });

  const updateLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('cf_lang', lang);
  };

  const t = (key: string) => translations[language][key] || key;
  return (
    <LanguageContext.Provider value={{ language, setLanguage: updateLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within a LanguageProvider');
  return context;
};
