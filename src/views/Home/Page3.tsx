import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import { websiteInfo } from '../../data/website/info';
import { colors } from '../../data/colors/theme';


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

type CardContent = {
  image: {
    src: string;
    alt: string;
  };
  title?: string;
  description?: string;
  date?: string;
  cta?: {
    text?: string;
    to?: string;
  };
};

type Page3Content = {
  mainTitle?: string;
  leftSections: CardContent[];
  centerSection: CardContent;
  rightSections: CardContent[];
};

interface Page3Props {
  content: Page3Content;
  contentKey?: string;
  bgColor?: string;
}

const processText = (text?: string): string => {
  if (!text) return '';
  return text
    .replace(/\{website\.name\}/g, websiteInfo?.name || '')
    .replace(/\{website\.slogan\}/g, websiteInfo?.slogan || '');
};

const Page3: React.FC<Page3Props> = ({ content, contentKey = 'content_set_1', bgColor = '#FFD700' }) => {
  const { currentLanguage } = useLanguage();
  const defaultContent = languageMap.en;

  const processedContent = useMemo(() => {
    const langContent = languageMap[currentLanguage?.code as keyof typeof languageMap] || defaultContent;
    const contentSet = langContent[contentKey] || {};

    const mainTitle = processText(contentSet.page3?.main_title || content.mainTitle || '');

    const leftSections = content.leftSections.map((section, idx) => ({
      ...section,
      title: processText(contentSet.page3?.left_cards?.[idx]?.title || section.title || ''),
      description: processText(contentSet.page3?.left_cards?.[idx]?.description || section.description || ''),
      date: contentSet.page3?.left_cards?.[idx]?.date || section.date || '',
      cta: section.cta || contentSet.page3?.left_cards?.[idx]?.link
        ? {
            text: contentSet.page3?.left_cards?.[idx]?.linkText || section.cta?.text || 'Read More',
            to: section.cta?.to || contentSet.page3?.left_cards?.[idx]?.link || '#',
          }
        : undefined,
    }));

    const centerSection = {
      ...content.centerSection,
      title: processText(contentSet.page3?.center_card?.title || content.centerSection.title || ''),
      description: processText(contentSet.page3?.center_card?.description || content.centerSection.description || ''),
      date: contentSet.page3?.center_card?.date || content.centerSection.date || '',
      cta: content.centerSection.cta || contentSet.page3?.center_card?.link
        ? {
            text: contentSet.page3?.center_card?.linkText || content.centerSection.cta?.text || 'Read More',
            to: content.centerSection.cta?.to || contentSet.page3?.center_card?.link || '#',
          }
        : undefined,
    };

    const rightSections = content.rightSections.map((section, idx) => ({
      ...section,
      title: processText(contentSet.page3?.right_cards?.[idx]?.title || section.title || ''),
      description: processText(contentSet.page3?.right_cards?.[idx]?.description || section.description || ''),
      date: contentSet.page3?.right_cards?.[idx]?.date || section.date || '',
      cta: section.cta || contentSet.page3?.right_cards?.[idx]?.link
        ? {
            text: contentSet.page3?.right_cards?.[idx]?.linkText || section.cta?.text || 'Read More',
            to: section.cta?.to || contentSet.page3?.right_cards?.[idx]?.link || '#',
          }
        : undefined,
    }));

    return {
      mainTitle,
      leftSections,
      centerSection,
      rightSections,
    };
  }, [currentLanguage?.code, content, contentKey]);

  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true, margin: '-100px' }}
      className="py-20 px-6 w-full h-full lg:px-8"
      style={{ backgroundColor: bgColor }}
    >
      <div className="max-w-7xl mx-auto">
        <motion.h1 
          className="text-3xl font-bold mb-4 text-left"
          style={{ color: "black" }}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {processedContent.mainTitle}
        </motion.h1>
        <hr className="border-t border-black mb-8" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Left Column - Two Small Cards */}
          <div className="space-y-6">
            {processedContent.leftSections.map((section, index) => (
              <motion.div
                key={index}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="relative h-64 bg-cover bg-center rounded-lg overflow-hidden"
                style={{ backgroundImage: `url(${section.image.src})` }}
              >
                <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black to-transparent text-white">
                  <h3 className="text-xl font-bold mb-1">{section.title}</h3>
                  <p className="text-sm mb-2">{section.description}</p>
                  <p className="text-xs mb-2">{section.date}</p>
            
                </div>
              </motion.div>
            ))}
          </div>

          {/* Center Column - One Big Card */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="relative h-[520px] bg-cover bg-center rounded-lg overflow-hidden col-span-1 md:col-span-1"
            style={{ backgroundImage: `url(${processedContent.centerSection.image.src})` }}
          >
            <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black to-transparent text-white">
              <h3 className="text-2xl font-bold mb-1">{processedContent.centerSection.title}</h3>
              <p className="text-base mb-2">{processedContent.centerSection.description}</p>
              <p className="text-sm mb-2">{processedContent.centerSection.date}</p>
          
            </div>
          </motion.div>

          {/* Right Column - Two Small Cards */}
          <div className="space-y-6">
            {processedContent.rightSections.map((section, index) => (
              <motion.div
                key={index}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="relative h-64 bg-cover bg-center rounded-lg overflow-hidden"
                style={{ backgroundImage: `url(${section.image.src})` }}
              >
                <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black to-transparent text-white">
                  <h3 className="text-xl font-bold mb-1">{section.title}</h3>
                  <p className="text-sm mb-2">{section.description}</p>
                  <p className="text-xs mb-2">{section.date}</p>
            
            
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Page3;