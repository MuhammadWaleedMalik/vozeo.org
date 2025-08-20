import React from 'react';
import { Link } from 'react-router-dom';
import { websiteInfo } from '../../data/website/info';
import { colors } from '../../data/colors/theme';
import { useLanguage } from '../../contexts/LanguageContext';

// Import all language files statically
import enFooter from './en/footer.json';
import jaFooter from './ja/footer.json';
import zhFooter from './zh/footer.json';
import esFooter from './es/footer.json';

// Create a language map
const languageMap = {
  en: enFooter,
  ja: jaFooter,
  zh: zhFooter,
  es: esFooter,
};

interface FooterContent {
  brand: {
    nameAlt: string;
    slogan?: string;
  };
  sections: {
    title?: string;
    links: {
      path: string;
      label: string;
    }[];
  }[];
  social: {
    links: {
      name: string;
      link: string;
    }[];
  };
  copyright: {
    text: string;
    year: string;
    company: string;
    rights: string;
    privacy: string;
    cookies: string;
    terms: string;
  };
}

const Footer: React.FC = () => {
  const { currentLanguage } = useLanguage();
  const { textPrimary, textSecondary } = colors;

  // Get page content directly from languageMap, default to English if not found
  const pageContent: FooterContent = languageMap[currentLanguage.code as keyof typeof languageMap] || languageMap.en;

  return (
    <footer className="w-full bg-gradient-to-b from-[#1E3A8A] to-[#2A4370] text-white py-6">
      {/* Top Section - Vertical Navigation Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-6">
        <ul className="flex justify-center gap-2 items-center ">
          {pageContent.sections.map((section, index) =>
            section.links.map((link, linkIndex) => (
              <li key={`${index}-${linkIndex}`}>
                <Link
                  to={link.path}
                  className="text-sm hover:underline"
                  style={{ color: textPrimary }}
                >
                  {link.label}
                </Link>
                &nbsp;|&nbsp;|
              </li>
            ))
          )}
        </ul>
      </div>

      {/* Bottom Section - Three Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center">
        {/* Left - Website Name */}
        <div className="text-lg font-bold mb-4 sm:mb-0" style={{ color: textPrimary }}>
          {websiteInfo.name}
        </div>

        {/* Center - Copyright Text */}
        <div className="text-xs mb-4 sm:mb-0" style={{ color: textSecondary }}>
          {`${pageContent.copyright.year} ${pageContent.copyright.text} ${pageContent.copyright.company}, ${pageContent.copyright.rights}`}
        </div>

        {/* Right - Website Logo */}
        <div className="mb-4 sm:mb-0">
          <img
            src={websiteInfo.logo}
            alt={pageContent.brand.nameAlt}
            className="h-6 w-auto"
          />
        </div>
      </div>
    </footer>
  );
};

export default Footer;