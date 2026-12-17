import React, { useMemo, Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { websiteInfo } from '../data/website/info';
import { colors } from '../data/colors/theme';

const LazyImage = lazy(() => import('../components/LazyImage'));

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

// Define types for better type safety
type CardItem = {
  title?: string;
  description?: string;
  link?: string;
};

interface HomeContent {
  page1?: {
    title?: string;
    description?: string;
    links?: Array<{ text?: string; to?: string }>;
  };
  page2?: {
    title?: string;
    cards?: CardItem[];
  };
  page3?: {
    title?: string;
    description?: string;
    link?: { text?: string; to?: string };
  };
  page4?: {
    title?: string;
    description?: string;
  };
}

const processText = (text?: string): string => {
  if (!text) return '';
  return text
    .replace(/\{website\.name\}/g, websiteInfo?.name || '')
    .replace(/\{website\.slogan\}/g, websiteInfo?.slogan || '');
};

const Home: React.FC = () => {
  const { currentLanguage } = useLanguage();
  const defaultContent = languageMap.en as HomeContent;

  const pageContent = useMemo<HomeContent>(() => {
    return languageMap[currentLanguage?.code as keyof typeof languageMap] || defaultContent;
  }, [currentLanguage?.code]);

  const processedContent = useMemo(() => {
    return {
      page1: {
        title: processText(pageContent.page1?.title),
        description: processText(pageContent.page1?.description),
        links: pageContent.page1?.links || []
      },
      page2: {
        title: processText(pageContent.page2?.title),
        cards: pageContent.page2?.cards || []
      },
      page3: {
        title: processText(pageContent.page3?.title),
        description: processText(pageContent.page3?.description),
        link: pageContent.page3?.link
      },
      page4: {
        title: processText(pageContent.page4?.title),
        description: processText(pageContent.page4?.description)
      }
    };
  }, [pageContent]);

  // Media assets with proper alt texts
  const mediaAssets = {
    page1: {
      mainImage: {
        src: "https://uploads-sportbusiness.imgix.net/uploads/2025/08/GettyImages-2227779322.jpg?auto=compress,format&crop=faces,entropy,edges&fit=crop&w=620&h=352",
        alt: "Main feature image"
      },
      sideImages: [
        {
          src: "https://uploads-sportbusiness.imgix.net/uploads/sites/2/2025/08/SBM_WTA.jpg?auto=compress,format&crop=faces,entropy,edges&fit=crop&w=252&h=238",
          alt: "Feature 1"
        },
        {
          src: "https://uploads-sportbusiness.imgix.net/uploads/sites/3/2025/08/GettyImages-2188489512.jpg?auto=compress,format&crop=faces,entropy,edges&fit=crop&w=252&h=238  ",
          alt: "Feature 2"
        }
      ]
    },
    page2: [
      {
        src: "https://static.hudl.com/craft/home/_600xAUTO_crop_center-center_none/home-watch-live-games.jpg",
        alt: "Feature card 1"
      },
      {
        src: "https://static.hudl.com/craft/homepage-competitive-products_updated.jpg",
        alt: "Feature card 2"
      },
      {
        src: "https://static.hudl.com/craft/adp_fan_engagement_v2.jpg",
        alt: "Feature card 3"
      }
    ],
    page3: {
      src: "https://static.hudl.com/craft/logo_fulhamfc_v3.webp",
      alt: "Background feature"
    },
    page4: {
      mainImage: {
        src: "https://static.hudl.com/craft/logo_mcgregor_hs.webp",
        alt: "Main showcase"
      },
      sideImages: [
        {
          src: "https://static.hudl.com/craft/_600xAUTO_crop_center-center_none_ns/1248070/hudl-titan-blog-social-og.jpg",
          alt: "Side feature 1"
        },
        {
          src: "https://static.hudl.com/craft/_600xAUTO_crop_center-center_none/170304/homepage-focus.jpg",
          alt: "Side feature 2"
        }
      ]
    }
  };

  return (
    <div className="min-h-screen overflow-x-hidden" style={{ backgroundColor: colors.backgroundLight }}>
      {/* Page 1 - Hero with side images */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="relative py-20 px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Main image */}
          <div className="order-1 lg:order-1">
            <div className="rounded-xl overflow-hidden shadow-2xl">
              <Suspense fallback={
                <div className="aspect-video bg-gray-300 animate-pulse" />
              }>
                <LazyImage
                  src={mediaAssets.page1.mainImage.src}
                  alt={mediaAssets.page1.mainImage.alt}
                  className="w-full h-auto object-cover"
                />
              </Suspense>
            </div>
            <div className="mt-6">
              <motion.h1 
                className="text-4xl md:text-5xl font-bold mb-4"
                style={{ color: colors.textPrimary }}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                {processedContent.page1.title}
              </motion.h1>
              <motion.p 
                className="text-lg md:text-xl mb-6"
                style={{ color: colors.textSecondary }}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                {processedContent.page1.description}
              </motion.p>
              <motion.div 
                className="flex flex-wrap gap-4"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                {processedContent.page1.links.map((link, idx) => (
                  <Link
                    key={idx}
                    to={link.to || '#'}
                    className="px-6 py-3 rounded-lg font-medium"
                    style={{
                      backgroundColor: colors.secondaryColor1,
                      color: colors.backgroundLight
                    }}
                  >
                    {link.text}
                  </Link>
                ))}
              </motion.div>
            </div>
          </div>

          {/* Right side - Two smaller images with text */}
          <div className="order-2 lg:order-2 space-y-12">
            {[0, 1].map((index) => (
              <div key={index} className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                <div className="rounded-xl overflow-hidden shadow-lg">
                  <Suspense fallback={
                    <div className="aspect-square bg-gray-300 animate-pulse" />
                  }>
                    <LazyImage
                      src={mediaAssets.page1.sideImages[index].src}
                      alt={mediaAssets.page1.sideImages[index].alt}
                      className="w-full h-auto object-cover"
                    />
                  </Suspense>
                </div>
                <div>
                  <h2 className="text-2xl font-bold mb-2" style={{ color: colors.textPrimary }}>
                    {processedContent.page2.cards[index]?.title}
                  </h2>
                  <p className="mb-4" style={{ color: colors.textSecondary }}>
                    {processedContent.page2.cards[index]?.description}
                  </p>
                  <Link
                    to={processedContent.page2.cards[index]?.link || '#'}
                    className="inline-flex items-center font-medium"
                    style={{ color: colors.secondaryColor1 }}
                  >
                    Learn more
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Page 2 - Three feature cards */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true, margin: "-100px" }}
        className="py-20 px-6 lg:px-8"
        style={{ backgroundColor: colors.primaryColor1 }}
      >
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center" style={{ color: colors.primaryColor3 }}>
            {processedContent.page2.title}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {processedContent.page2.cards.map((card, index) => (
              <motion.div 
                key={index}
                whileHover={{ y: -8 }}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all"
              >
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3" style={{ color: colors.primaryColor1 }}>
                    {card.title}
                  </h3>
                  <p className="mb-4" style={{ color: colors.textSecondary }}>
                    {card.description}
                  </p>
                  <div className="aspect-video overflow-hidden rounded-lg">
                    <Suspense fallback={
                      <div className="w-full h-full bg-gray-300 animate-pulse" />
                    }>
                      <LazyImage 
                        src={mediaAssets.page2[index].src}
                        alt={mediaAssets.page2[index].alt}
                        className="w-full h-full object-cover"
                      />
                    </Suspense>
                  </div>
                  <Link 
                    to={card.link || '#'} 
                    className="inline-flex items-center mt-4 font-medium"
                    style={{ color: colors.secondaryColor1 }}
                  >
                    Learn more
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Page 3 - Full width image with text overlay */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true, margin: "-100px" }}
        className="relative py-32 px-6 lg:px-8"
      >
        <div className="absolute inset-0 z-0 overflow-hidden">
          <Suspense fallback={
            <div className="absolute inset-0 bg-gray-300 animate-pulse" />
          }>
            <LazyImage
              src={mediaAssets.page3.src}
              alt={mediaAssets.page3.alt}
              className="w-full h-full object-cover"
            />
          </Suspense>
          <div className="absolute inset-0" style={{ backgroundColor: `${colors.primaryColor1}90` }} />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6" style={{ color: colors.primaryColor3 }}>
            {processedContent.page3.title}
          </h2>
          <p className="text-xl mb-8" style={{ color: colors.primaryColor3 }}>
            {processedContent.page3.description}
          </p>
          <Link
            to={processedContent.page3.link?.to || '#'}
            className="inline-block px-8 py-3 rounded-lg font-medium"
            style={{
              backgroundColor: colors.secondaryColor1,
              color: colors.backgroundLight
            }}
          >
            {processedContent.page3.link?.text}
          </Link>
        </div>
      </motion.section>

      {/* Page 4 - Three column layout */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true, margin: "-100px" }}
        className="py-20 px-6 lg:px-8"
        style={{ backgroundColor: colors.backgroundDark }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: colors.textPrimary }}>
              {processedContent.page4.title}
            </h2>
            <p className="text-xl max-w-3xl mx-auto" style={{ color: colors.textSecondary }}>
              {processedContent.page4.description}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left column */}
            <div className="space-y-6">
              <div className="rounded-xl overflow-hidden shadow-lg">
                <Suspense fallback={
                  <div className="aspect-square bg-gray-300 animate-pulse" />
                }>
                  <LazyImage
                    src={mediaAssets.page4.sideImages[0].src}
                    alt={mediaAssets.page4.sideImages[0].alt}
                    className="w-full h-auto object-cover"
                  />
                </Suspense>
              </div>
              <h3 className="text-2xl font-bold" style={{ color: colors.textPrimary }}>
                {processedContent.page2.cards[0]?.title}
              </h3>
              <p style={{ color: colors.textSecondary }}>
                {processedContent.page2.cards[0]?.description}
              </p>
            </div>

            {/* Center column - main image */}
            <div className="flex flex-col justify-between">
              <div className="rounded-xl overflow-hidden shadow-2xl">
                <Suspense fallback={
                  <div className="aspect-video bg-gray-300 animate-pulse" />
                }>
                  <LazyImage
                    src={mediaAssets.page4.mainImage.src}
                    alt={mediaAssets.page4.mainImage.alt}
                    className="w-full h-auto object-cover"
                  />
                </Suspense>
              </div>
            </div>

            {/* Right column */}
            <div className="space-y-6">
              <div className="rounded-xl overflow-hidden shadow-lg">
                <Suspense fallback={
                  <div className="aspect-square bg-gray-300 animate-pulse" />
                }>
                  <LazyImage
                    src={mediaAssets.page4.sideImages[1].src}
                    alt={mediaAssets.page4.sideImages[1].alt}
                    className="w-full h-auto object-cover"
                  />
                </Suspense>
              </div>
              <h3 className="text-2xl font-bold" style={{ color: colors.textPrimary }}>
                {processedContent.page2.cards[1]?.title}
              </h3>
              <p style={{ color: colors.textSecondary }}>
                {processedContent.page2.cards[1]?.description}
              </p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Repeat Page 1 with different content */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true, margin: "-100px" }}
        className="relative py-20 px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Main image */}
          <div className="order-1 lg:order-2">
            <div className="rounded-xl overflow-hidden shadow-2xl">
              <Suspense fallback={
                <div className="aspect-video bg-gray-300 animate-pulse" />
              }>
                <LazyImage
                  src={mediaAssets.page1.sideImages[0].src}
                  alt={mediaAssets.page1.sideImages[0].alt}
                  className="w-full h-auto object-cover"
                />
              </Suspense>
            </div>
            <div className="mt-6">
              <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: colors.textPrimary }}>
                {processedContent.page2.cards[2]?.title}
              </h1>
              <p className="text-lg md:text-xl mb-6" style={{ color: colors.textSecondary }}>
                {processedContent.page2.cards[2]?.description}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to={processedContent.page2.cards[2]?.link || '#'}
                  className="px-6 py-3 rounded-lg font-medium"
                  style={{
                    backgroundColor: colors.secondaryColor1,
                    color: colors.backgroundLight
                  }}
                >
                  Learn more
                </Link>
              </div>
            </div>
          </div>

          {/* Right side - Two smaller images with text */}
          <div className="order-2 lg:order-1 space-y-12">
            {[0, 1].map((index) => (
              <div key={index} className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                <div className="rounded-xl overflow-hidden shadow-lg">
                  <Suspense fallback={
                    <div className="aspect-square bg-gray-300 animate-pulse" />
                  }>
                    <LazyImage
                      src={mediaAssets.page2[index].src}
                      alt={mediaAssets.page2[index].alt}
                      className="w-full h-auto object-cover"
                    />
                  </Suspense>
                </div>
                <div>
                  <h2 className="text-2xl font-bold mb-2" style={{ color: colors.textPrimary }}>
                    {processedContent.page2.cards[index]?.title}
                  </h2>
                  <p className="mb-4" style={{ color: colors.textSecondary }}>
                    {processedContent.page2.cards[index]?.description}
                  </p>
                  <Link
                    to={processedContent.page2.cards[index]?.link || '#'}
                    className="inline-flex items-center font-medium"
                    style={{ color: colors.secondaryColor1 }}
                  >
                    Learn more
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Repeat Page 3 with different content */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true, margin: "-100px" }}
        className="relative py-32 px-6 lg:px-8"
      >
        <div className="absolute inset-0 z-0 overflow-hidden">
          <Suspense fallback={
            <div className="absolute inset-0 bg-gray-300 animate-pulse" />
          }>
            <LazyImage
              src={mediaAssets.page2[2].src}
              alt={mediaAssets.page2[2].alt}
              className="w-full h-full object-cover"
            />
          </Suspense>
          <div className="absolute inset-0" style={{ backgroundColor: `${colors.primaryColor1}90` }} />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6" style={{ color: colors.primaryColor3 }}>
            {processedContent.page3.title}
          </h2>
          <p className="text-xl mb-8" style={{ color: colors.primaryColor3 }}>
            {processedContent.page3.description}
          </p>
          <Link
            to={processedContent.page3.link?.to || '#'}
            className="inline-block px-8 py-3 rounded-lg font-medium"
            style={{
              backgroundColor: colors.secondaryColor1,
              color: colors.backgroundLight
            }}
          >
            {processedContent.page3.link?.text}
          </Link>
        </div>
      </motion.section>

      {/* Repeat Page 1 again */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true, margin: "-100px" }}
        className="relative py-20 px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Main image */}
          <div className="order-1 lg:order-1">
            <div className="rounded-xl overflow-hidden shadow-2xl">
              <Suspense fallback={
                <div className="aspect-video bg-gray-300 animate-pulse" />
              }>
                <LazyImage
                  src={mediaAssets.page1.mainImage.src}
                  alt={mediaAssets.page1.mainImage.alt}
                  className="w-full h-auto object-cover"
                />
              </Suspense>
            </div>
            <div className="mt-6">
              <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: colors.textPrimary }}>
                {processedContent.page1.title}
              </h1>
              <p className="text-lg md:text-xl mb-6" style={{ color: colors.textSecondary }}>
                {processedContent.page1.description}
              </p>
              <div className="flex flex-wrap gap-4">
                {processedContent.page1.links.map((link, idx) => (
                  <Link
                    key={idx}
                    to={link.to || '#'}
                    className="px-6 py-3 rounded-lg font-medium"
                    style={{
                      backgroundColor: colors.secondaryColor1,
                      color: colors.backgroundLight
                    }}
                  >
                    {link.text}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Right side - Two smaller images with text */}
          <div className="order-2 lg:order-2 space-y-12">
            {[0, 1].map((index) => (
              <div key={index} className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                <div className="rounded-xl overflow-hidden shadow-lg">
                  <Suspense fallback={
                    <div className="aspect-square bg-gray-300 animate-pulse" />
                  }>
                    <LazyImage
                      src={mediaAssets.page1.sideImages[index].src}
                      alt={mediaAssets.page1.sideImages[index].alt}
                      className="w-full h-auto object-cover"
                    />
                  </Suspense>
                </div>
                <div>
                  <h2 className="text-2xl font-bold mb-2" style={{ color: colors.textPrimary }}>
                    {processedContent.page2.cards[index]?.title}
                  </h2>
                  <p className="mb-4" style={{ color: colors.textSecondary }}>
                    {processedContent.page2.cards[index]?.description}
                  </p>
                  <Link
                    to={processedContent.page2.cards[index]?.link || '#'}
                    className="inline-flex items-center font-medium"
                    style={{ color: colors.secondaryColor1 }}
                  >
                    Learn more
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default Home;