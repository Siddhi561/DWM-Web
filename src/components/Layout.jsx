
import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { MobileTabBar } from '@/components/MobileTabBar';
import { FloatingActions } from '@/components/FloatingActions';
import { QuoteModal } from '@/components/QuoteModal';
import { WelcomePopup } from '@/components/WelcomePopup';
import { motion } from 'framer-motion';

const Layout = ({ children }) => {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = React.useState(false);
  const location = useLocation();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }, [location.pathname]);

  return (
    <div className="flex flex-col min-h-screen bg-brand-white text-brand-soft-black">
      <Header />
      <motion.main
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.5 }}
        className="flex-grow container mx-auto px-4 py-8 pb-20 lg:pb-8"
      >
        {children}
      </motion.main>
      <Footer />
      <FloatingActions onQuoteClick={() => setIsQuoteModalOpen(true)} />
      <MobileTabBar onQuoteClick={() => setIsQuoteModalOpen(true)} />
      <QuoteModal isOpen={isQuoteModalOpen} onClose={() => setIsQuoteModalOpen(false)} />
      <WelcomePopup onClose={() => {}} />
      <button id="quote-form-trigger" className="hidden" onClick={() => setIsQuoteModalOpen(true)} />
    </div>
  );
};

export default Layout;
