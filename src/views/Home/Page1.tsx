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

type Page1Content = {
  mainImage: {
    src: string;
    alt: string;
  };
  mainCta?: {
    to?: string;
  };
  rightSections: Array<{
    image: {
      src: string;
      alt: string;
    };
    date?: string;
    cta?: {
      to?: string;
    };
  }>;
};

interface Page1Props {
  content: Page1Content;
  contentKey?: string;
  reverseLayout?: boolean;
}

const processText = (text?: string): string => {
  if (!text) return '';
  return text
    .replace(/\{website\.name\}/g, websiteInfo?.name || '')
    .replace(/\{website\.slogan\}/g, websiteInfo?.slogan || '');
};

const Page1: React.FC<Page1Props> = ({ 
  content, 
  contentKey = 'content_set_1', 
  reverseLayout = false 
}) => {
  const { currentLanguage } = useLanguage();
  const defaultContent = languageMap.en;

  const processedContent = useMemo(() => {
    const langContent = languageMap[currentLanguage?.code as keyof typeof languageMap] || defaultContent;
    const contentSet = langContent[contentKey] || {};
    
    return {
      mainImage: content.mainImage,
      mainTitle: processText(contentSet.page1?.title || ''),
      mainDescription: processText(contentSet.page1?.description || ''),
      mainCta: {
        text: contentSet.page1?.links?.[0]?.text || 'Get Started',
        to: content.mainCta?.to || contentSet.page1?.links?.[0]?.to || '#',
      },
      rightSections: content.rightSections.map((section, idx) => ({
        image: section.image,
        date: section.date,
        title: processText(contentSet.page2?.cards?.[idx]?.title || ''),
        description: processText(contentSet.page2?.cards?.[idx]?.description || ''),
        cta: {
          text: contentSet.page2?.cards?.[idx]?.linkText || 'Read more',
          to: section.cta?.to || contentSet.page2?.cards?.[idx]?.link || '#',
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
      <div className={`max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${reverseLayout ? 'flex-row-reverse' : ''}`}>
        {/* Left side - Main image with text below */}
        <div className={`${reverseLayout ? 'lg:order-2' : 'lg:order-1'}`}>
          <div className="overflow-hidden shadow-2xl">
            <LazyImage
              src={processedContent.mainImage.src}
              alt={processedContent.mainImage.alt}
              className="w-full h-auto object-cover"
            />
          </div>
          
          <div className="mt-2">
            <motion.h1 
              className="text-3xl md:text-3xl lg:text-4xl font-bold mb-4"
              style={{ color: colors.textPrimary }}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {processedContent.mainTitle}
            </motion.h1>
            
            <motion.p 
              className="text-lg md:text-xl mb-6"
              style={{ color: colors.textSecondary }}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              {processedContent.mainDescription}
            </motion.p>
            
            {processedContent.mainCta && (
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
         
              </motion.div>
            )}
          </div>
        </div>

        {/* Right side - Two sections with images and text */}
        <div className={`space-y-12 ${reverseLayout ? 'lg:order-1' : 'lg:order-2'}`}>
          {processedContent.rightSections.map((section, index) => (
            <motion.div 
              key={index}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 + (index * 0.1) }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start"
            >
              <div className="overflow-hidden shadow-lg">
                <LazyImage
                  src={section.image.src}
                  alt={section.image.alt}
                  className="w-full h-auto object-cover"
                />
              </div>
              
              <div>
                {section.date && (
                  <p className="text-sm mb-2" style={{ color: colors.accent }}>
                    {section.date}
                  </p>
                )}
                
                <h2 
                  className="text-2xl font-bold mb-2" 
                  style={{ color: colors.textPrimary }}
                >
                  {section.title}
                </h2>
                
                <p 
                  className="mb-4" 
                  style={{ color: colors.textSecondary }}
                >
                  {section.description}
                </p>
                
           
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default Page1;