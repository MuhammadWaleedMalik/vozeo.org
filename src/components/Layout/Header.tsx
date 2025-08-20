import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X, Globe } from 'lucide-react';
import { colors } from '../../data/colors/theme';

import { useLanguage } from '../../contexts/LanguageContext';
import { websiteInfo } from '../../data/website/info';

// Import language files statically
import enHeader from './en/header.json';
import zhHeader from './zh/header.json';
import jaHeader from './ja/header.json';
import esHeader from './es/header.json';

// Create a language map
const languageMap = {
  en: enHeader,
  zh: zhHeader,
  ja: jaHeader,
  es: esHeader,
};

interface HeaderContent {
  logoAlt: string;
  nav: {
    media: string;
    sponsorship: string;
    insights: string;
    news: string;
    sports: string;
    tech: string;
    login: string;
    signup: string;
    logout: string;
  };
  languageSelector: {
    heading: string;
    changeLanguageLabel: string;
  };
}

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [pageContent, setPageContent] = useState<HeaderContent | null>(null);
  const [isLoading, setIsLoading] = useState(true);
 
  const { currentLanguage, changeLanguage, availableLanguages } = useLanguage();
  const navigate = useNavigate();
  const user = localStorage.getItem('token');

  // Set favicon dynamically
  useEffect(() => {
    const setFavicon = () => {
      let link = document.querySelector("link[rel~='icon']") as HTMLLinkElement;
      if (!link) {
        link = document.createElement('link');
        link.rel = 'icon';
        document.head.appendChild(link);
      }
      link.href = websiteInfo?.favicon ?? '/favicon.ico';
    };

    setFavicon();
  }, []);

  // Load language content
  useEffect(() => {
    const loadContent = () => {
      setIsLoading(true);
      try {
        const content = languageMap[currentLanguage?.code as keyof typeof languageMap] ?? languageMap.en;
        setPageContent(content);
      } catch (err) {
        console.error(`Failed to load ${currentLanguage?.code} content:`, err);
        setPageContent(languageMap.en);
      } finally {
        setIsLoading(false);
      }
    };

    loadContent();
  }, [currentLanguage]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
    setIsMenuOpen(false);
  };

  const handleLanguageChange = (languageCode: string) => {
    changeLanguage(languageCode);
    setTimeout(() => setIsLanguageOpen(false), 200);
  };

  if (isLoading) {
    return (
      <div className="h-16 flex items-center justify-center" style={{ backgroundColor: colors.backgroundLight }}>
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2" style={{ borderColor: colors.primaryColor1 }}></div>
      </div>
    );
  }

  if (!pageContent) {
    return (
      <div className="h-16 flex items-center justify-center" style={{ backgroundColor: colors.backgroundLight }}>
        <p className="text-sm font-semibold" style={{ color: colors.textPrimary }}>
          Content not available
        </p>
      </div>
    );
  }

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="bg-white shadow-lg sticky top-0 z-50"
      style={{ borderBottom: `2px solid ${colors.primaryColor1}` }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Section - Centered Website Name */}
        <div className="flex justify-center items-center h-16">
          <span
            className="text-[54px] font-bold text-center"
            style={{ color: colors.primaryColor1 }}
          >
            <Link to={"/"}>
            {websiteInfo?.name ?? 'SportNewsGlobal'}
            </Link>
          </span>
        </div>

        {/* Bottom Section - Left: Sign Up/Login, Right: Language Selector */}
        <div className="flex justify-between items-center h-12">
          {/* Left - Sign Up and Login Buttons */}
          <div className="flex space-x-2">
            {!user && (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-lg border text-sm hover:bg-gray-50 transition-colors"
                  style={{
                    borderColor: colors.primaryColor1,
                    color: colors.primaryColor1,
                  }}
                >
                  {pageContent.nav.login}
                </Link>
                <Link
                  to="/signup"
                  className="px-4 py-2 rounded-lg text-sm text-white hover:opacity-90 transition-opacity"
                  style={{ backgroundColor: colors.primaryColor1 }}
                >
                  {pageContent.nav.signup}
                </Link>
              </>
            )}
            {user && (
              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded-lg text-sm hover:bg-gray-50 transition-colors"
                style={{ color: colors.textPrimary }}
              >
                {pageContent.nav.logout}
              </button>
            )}
          </div>

          {/* Right - Language Selector */}
          <div className="relative">
            <button
              onClick={() => setIsLanguageOpen(!isLanguageOpen)}
              className="flex items-center space-x-1 p-2 rounded-lg hover:bg-gray-100 transition-colors"
              aria-label={pageContent.languageSelector.changeLanguageLabel}
            >
              <Globe size={16} style={{ color: colors.textSecondary }} />
              <span className="text-sm">{currentLanguage?.flag ?? '🌐'}</span>
            </button>
            {isLanguageOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="absolute right-0 mt-2 bg-white rounded-lg shadow-lg border py-2 w-36 z-50"
                style={{ borderColor: colors.secondaryColor1 }}
              >
                <div className="px-4 py-2 text-sm font-semibold border-b" style={{ color: colors.textPrimary, borderColor: colors.secondaryColor1 }}>
                  {pageContent.languageSelector.heading}
                </div>
                {availableLanguages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => handleLanguageChange(lang.code)}
                    className={`w-full px-4 py-2 text-left hover:bg-gray-100 flex items-center space-x-2 transition-colors ${
                      currentLanguage?.code === lang.code ? 'bg-gray-50' : ''
                    }`}
                  >
                    <span>{lang.flag}</span>
                    <span
                      className="text-sm"
                      style={{
                        color: currentLanguage?.code === lang.code
                          ? colors.primaryColor1
                          : colors.textPrimary,
                      }}
                    >
                      {lang.name}
                    </span>
                  </button>
                ))}
              </motion.div>
            )}
          </div>
        </div>

        {/* Navigation Links - Centered Row */}
        <nav className="flex justify-center items-center h-12 space-x-6">
          <Link
            to="/media"
            className="text-sm font-medium hover:bg-gray-100 px-3 py-2 rounded-lg transition-colors"
            style={{ color: colors.textPrimary }}
          >
            {pageContent.nav.media}
          </Link>
          <Link
            to="/sponsorship"
            className="text-sm font-medium hover:bg-gray-100 px-3 py-2 rounded-lg transition-colors"
            style={{ color: colors.textPrimary }}
          >
            {pageContent.nav.sponsorship}
          </Link>
          <Link
            to="/insights"
            className="text-sm font-medium hover:bg-gray-100 px-3 py-2 rounded-lg transition-colors"
            style={{ color: colors.textPrimary }}
          >
            {pageContent.nav.insights}
          </Link>
          <Link
            to="/news"
            className="text-sm font-medium hover:bg-gray-100 px-3 py-2 rounded-lg transition-colors"
            style={{ color: colors.textPrimary }}
          >
            {pageContent.nav.news}
          </Link>
          <Link
            to="/sports"
            className="text-sm font-medium hover:bg-gray-100 px-3 py-2 rounded-lg transition-colors"
            style={{ color: colors.textPrimary }}
          >
            {pageContent.nav.sports}
          </Link>
          <Link
            to="/tech"
            className="text-sm font-medium hover:bg-gray-100 px-3 py-2 rounded-lg transition-colors"
            style={{ color: colors.textPrimary }}
          >
            {pageContent.nav.tech}
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden fixed top-4 right-4 p-2 z-50"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? (
            <X size={24} style={{ color: colors.textPrimary }} />
          ) : (
            <Menu size={24} style={{ color: colors.textPrimary }} />
          )}
        </button>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden fixed inset-0 bg-white z-40 border-t py-4 space-y-4 overflow-y-auto"
            style={{ borderColor: colors.secondaryColor1 }}
          >
            <div className="px-4 py-2">
              <span
                className="text-xl font-bold"
                style={{ color: colors.primaryColor1 }}
              >
                {websiteInfo?.name ?? 'SportNewsGlobal'}
              </span>
            </div>
            <Link
              to="/media"
              className="block px-4 py-2 hover:bg-gray-50 transition-colors"
              style={{ color: colors.textPrimary }}
              onClick={() => setIsMenuOpen(false)}
            >
              {pageContent.nav.media}
            </Link>
            
            <Link
              to="/pricing"
              className="block px-4 py-2 hover:bg-gray-50 transition-colors"
              style={{ color: colors.textPrimary }}
              onClick={() => setIsMenuOpen(false)}
            >
              Pricing
            </Link>

            <Link
              to="/sponsorship"
              className="block px-4 py-2 hover:bg-gray-50 transition-colors"
              style={{ color: colors.textPrimary }}
              onClick={() => setIsMenuOpen(false)}
            >
              {pageContent.nav.sponsorship}
            </Link>
            <Link
              to="/insights"
              className="block px-4 py-2 hover:bg-gray-50 transition-colors"
              style={{ color: colors.textPrimary }}
              onClick={() => setIsMenuOpen(false)}
            >
              {pageContent.nav.insights}
            </Link>
            <Link
              to="/news"
              className="block px-4 py-2 hover:bg-gray-50 transition-colors"
              style={{ color: colors.textPrimary }}
              onClick={() => setIsMenuOpen(false)}
            >
              {pageContent.nav.news}
            </Link>
            <Link
              to="/sports"
              className="block px-4 py-2 hover:bg-gray-50 transition-colors"
              style={{ color: colors.textPrimary }}
              onClick={() => setIsMenuOpen(false)}
            >
              {pageContent.nav.sports}
            </Link>
            <Link
              to="/tech"
              className="block px-4 py-2 hover:bg-gray-50 transition-colors"
              style={{ color: colors.textPrimary }}
              onClick={() => setIsMenuOpen(false)}
            >
              {pageContent.nav.tech}
            </Link>
            {!user && (
              <div className="flex space-x-2 pt-4 px-4">
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-lg border flex-1 text-center hover:bg-gray-50 transition-colors"
                  style={{
                    borderColor: colors.primaryColor1,
                    color: colors.primaryColor1,
                  }}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {pageContent.nav.login}
                </Link>
                <Link
                  to="/signup"
                  className="px-4 py-2 rounded-lg text-white flex-1 text-center hover:opacity-90 transition-opacity"
                  style={{ backgroundColor: colors.primaryColor1 }}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {pageContent.nav.signup}
                </Link>
              </div>
            )}
            {user && (
              <button
                onClick={handleLogout}
                className="block px-4 py-2 hover:bg-gray-50 transition-colors w-full text-left"
                style={{ color: colors.textPrimary }}
                
              >
                {pageContent.nav.logout}
              </button>
            )}
          </motion.div>
        )}
      </div>
    </motion.header>
  );
};

export default Header;