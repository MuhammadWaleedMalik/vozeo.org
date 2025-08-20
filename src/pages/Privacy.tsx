import React from 'react';
import { motion } from 'framer-motion';
import { Lock, User,  Shield } from 'react-feather';
import { websiteInfo } from '../data/website/info';
import { useLanguage } from '../contexts/LanguageContext';

// Import language files
import enPrivacy from '../data/text/en/privacy.json';
import zhPrivacy from '../data/text/zh/privacy.json';
import jaPrivacy from '../data/text/ja/privacy.json';
import esPrivacy from '../data/text/es/privacy.json';

const languageMap = {
  en: enPrivacy,
  zh: zhPrivacy,
  ja: jaPrivacy,
  es: esPrivacy,
};

interface PrivacyContent {
  hero: {
    title: string;
    subtitle: string;
  };
  sections: {
    title: string;
    description: string;
    icon: string;
  }[];
}

const Privacy: React.FC = () => {
  const { currentLanguage } = useLanguage();
  const pageContent = languageMap[currentLanguage?.code as keyof typeof languageMap] || languageMap.en;

  const processText = (text: string) => {
    return text
      .replace(/\{website\.name\}/g, websiteInfo?.name || 'SportNewsGlobal')
      .replace(/\{primaryColor1\}/g, '#1E40AF'); // Hardcoded blue for consistency
  };

  const iconComponents: Record<string, React.ReactNode> = {
    lock: <Lock size={24} color="#1E40AF" />,
    user: <User size={24} color="#1E40AF" />,
    shield: <Shield size={24} color="#1E40AF" />,
  };

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Hero Section */}
      <section className="relative py-20 px-6 overflow-hidden" style={{ backgroundColor: '#1E40AF' }}>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-20"></div>
        <div className="relative z-10 text-center max-w-5xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 drop-shadow-lg"
          >
            {processText(pageContent.hero.title)}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
            className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto"
          >
            {processText(pageContent.hero.subtitle)}
          </motion.p>
        </div>
      </section>

      {/* Privacy Policy Sections */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          {pageContent.sections.map((section, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="mb-12 last:mb-0"
            >
              <div className="flex items-start mb-4">
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mr-4">
                  {iconComponents[section.icon] || <Lock size={24} color="#1E40AF" />}
                </div>
                <h2 className="text-2xl font-semibold text-[#1E40AF]">
                  {section.title}
                </h2>
              </div>
              <p className="text-gray-700 text-base leading-relaxed ml-16">
                {processText(section.description)}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Privacy;