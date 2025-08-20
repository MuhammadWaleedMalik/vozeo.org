import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import { websiteInfo } from '../../data/website/info';
import { colors } from '../../data/colors/theme';
import LazyImage from '../../components/LazyImage';

// Import language files
import enHome from '../data/text/en/home.json';
import zhHome from '../data/text/zh/home.json';
import jaHome from '../data/text/ja/home.json';
import esHome from '../data/text/es/home.json';

const languageMap = {
  en: enHome,
  zh: zhHome,
  ja: jaHome,
  es: esHome,
};

type Page2Content = {
  sections: Array<{
    image: {
      src: string;
      alt: string;
    };
    cta?: {
      to?: string;
    };
  }>;
};

interface Page2Props {
  content: Page2Content;
  contentKey?: string;
}

const processText = (text?: string): string => {
  if (!text) return '';
  return text
    .replace(/\{website\.name\}/g, websiteInfo?.name || '')
    .replace(/\{website\.slogan\}/g, websiteInfo?.slogan || '');
};

const Page2: React.FC<Page2Props> = ({ content, contentKey = 'content_set_1' }) => {
  const { currentLanguage } = useLanguage();
  const defaultContent = languageMap.en;

  const processedContent = useMemo(() => {
    const langContent = languageMap[currentLanguage?.code as keyof typeof languageMap] || defaultContent;
    const contentSet = langContent[contentKey] || {};
    
    return {
      sections: content.sections.map((section, idx) => ({
        image: section.image,
        title: processText(contentSet.page2_sections?.[idx]?.title || ''),
        description: processText(contentSet.page2_sections?.[idx]?.description || ''),
        cta: {
          text: contentSet.page2_sections?.[idx]?.linkText || 'Learn more',
          to: section.cta?.to || contentSet.page2_sections?.[idx]?.link || '#',
        }
      }))
    };
  }, [currentLanguage?.code, content, contentKey]);

  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true, margin: '-100px' }}
      className="py-20 px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {processedContent.sections.map((section, index) => (
          <motion.div
            key={index}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 + index * 0.1 }}
            className="flex flex-col md:flex-row items-center bg-white rounded-lg shadow-lg p-6"
          >
            <div className="flex-1">
              <h2
                className="text-2xl font-bold mb-3"
                style={{ color: colors.textPrimary }}
              >
                {section.title}
              </h2>
              <p
                className="text-base mb-4"
                style={{ color: colors.textSecondary }}
              >
                {section.description}
              </p>
        
            </div>
            <div className="flex-none w-full md:w-1/3 mt-4 md:mt-0 md:ml-6">
              <LazyImage
                src={section.image.src}
                alt={section.image.alt}
                className="w-full h-full object-cover rounded-lg shadow-md"
              />
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default Page2;