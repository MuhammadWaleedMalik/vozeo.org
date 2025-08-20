import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Info, HelpCircle, Calendar, Clock, AlertTriangle } from 'react-feather';
import { websiteInfo } from '../../data/website/info';
import { useLanguage } from '../../contexts/LanguageContext';
import { useGroq } from '../../hooks/useGroq'; // Import the useGroq hook

// Import language files
import enSportsTech from '../data/text/en/sportstech.json';
import zhSportsTech from '../data/text/zh/sportstech.json';
import jaSportsTech from '../data/text/ja/sportstech.json';
import esSportsTech from '../data/text/es/sportstech.json';

const languageMap = {
  en: enSportsTech,
  zh: zhSportsTech,
  ja: jaSportsTech,
  es: esSportsTech,
};

interface SportsTechContent {
  hero: {
    title: string;
    subtitle: string;
  };
  questionTypes: {
    title: string;
    examples: string[];
    icon: string;
  }[];
  placeholder: string;
  submitText: string;
  loadingText: string;
  errorText: string;
  tips: string[];
}

const SportsTechnologyPage: React.FC = () => {
  const { currentLanguage } = useLanguage();
  const pageContent = languageMap[currentLanguage?.code as keyof typeof languageMap] || languageMap.en;
  const [userQuestion, setUserQuestion] = useState('');
  
  // Use the useGroq hook
  const { fetchGroqResponse, response, loading, error } = useGroq();

  const processText = (text: string) => {
    return text
      .replace(/\{website\.name\}/g, websiteInfo?.name || 'SportNewsGlobal')
      .replace(/\{primaryColor1\}/g, '#1E40AF');
  };

  const iconComponents: Record<string, React.ReactNode> = {
    cpu: <Cpu size={24} color="#1E40AF" />,
    info: <Info size={24} color="#1E40AF" />,
    help: <HelpCircle size={24} color="#1E40AF" />,
    calendar: <Calendar size={24} color="#1E40AF" />,
    clock: <Clock size={24} color="#1E40AF" />,
    alert: <AlertTriangle size={24} color="#1E40AF" />,
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userQuestion.trim()) return;

    // Use the fetchGroqResponse function from the hook
    await fetchGroqResponse(
      "Provide information about sports technology innovations and applications for:",
      userQuestion
    );
  };

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Hero Section */}
      <section className="relative py-20 px-6 overflow-hidden" style={{ backgroundColor: '#1E40AF' }}>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1461896836934-ffe607ba8211?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-20"></div>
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

      {/* Main Content */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          {/* Question Input */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16 bg-white rounded-xl shadow-lg p-6"
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex items-center border-2 border-blue-100 rounded-lg p-3 focus-within:border-blue-500 transition-colors">
                <Cpu className="text-gray-400 mr-3" size={20} />
                <input
                  type="text"
                  value={userQuestion}
                  onChange={(e) => setUserQuestion(e.target.value)}
                  placeholder={processText(pageContent.placeholder)}
                  className="flex-1 outline-none text-gray-700"
                />
                <button
                  type="submit"
                  disabled={loading || !userQuestion.trim()}
                  className="ml-3 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-blue-300 transition-colors"
                >
                  {loading ? processText(pageContent.loadingText) : processText(pageContent.submitText)}
                </button>
              </div>
            </form>

            {/* Answer Display */}
            {response && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-100"
              >
                <h3 className="text-lg font-semibold text-blue-800 mb-2">Response:</h3>
                <p className="text-gray-700">{response}</p>
              </motion.div>
            )}

            {error && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mt-6 p-4 bg-red-50 rounded-lg border border-red-100"
              >
                <p className="text-red-700">{error}</p>
              </motion.div>
            )}
          </motion.div>

          {/* Question Types */}
          <div className="grid md:grid-cols-2 gap-8">
            {pageContent.questionTypes.map((type, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg p-6"
              >
                <div className="flex items-start mb-4">
                  <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mr-4">
                    {iconComponents[type.icon] || <HelpCircle size={24} color="#1E40AF" />}
                  </div>
                  <h2 className="text-xl font-semibold text-[#1E40AF]">
                    {type.title}
                  </h2>
                </div>
                <ul className="ml-16 space-y-2">
                  {type.examples.map((example, exampleIndex) => (
                    <li key={exampleIndex} className="text-gray-600 before:content-['•'] before:mr-2">
                      {processText(example)}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Tips Section */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-16 bg-yellow-50 rounded-xl shadow-lg p-6 border border-yellow-100"
          >
            <h3 className="text-xl font-semibold text-yellow-800 mb-4 flex items-center">
              <Info className="mr-2" size={20} />
              Tips for Better Responses
            </h3>
            <ul className="space-y-3">
              {pageContent.tips.map((tip, index) => (
                <li key={index} className="text-yellow-700 before:content-['•'] before:mr-2 before:text-yellow-500">
                  {processText(tip)}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default SportsTechnologyPage;