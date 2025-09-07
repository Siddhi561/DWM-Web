
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Quote } from 'lucide-react';
import { motion } from 'framer-motion';
import { QuoteModal } from '@/components/QuoteModal';

const StickyCTA = () => {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);

  return (
    <>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="fixed bottom-6 right-6 z-50" 
      >
        <Button 
          onClick={() => setIsQuoteModalOpen(true)}
          className="bg-brand-orange hover:bg-opacity-90 text-brand-white font-accent rounded-full shadow-xl p-4"
          size="lg"
          aria-label="Get A Quote"
        >
          <Quote size={24} />
        </Button>
      </motion.div>
      <QuoteModal isOpen={isQuoteModalOpen} onClose={() => setIsQuoteModalOpen(false)} />
    </>
  );
};

export default StickyCTA;
  