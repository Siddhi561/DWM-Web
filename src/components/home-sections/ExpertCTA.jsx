
import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

export const ExpertCTA = ({ onQuoteClick }) => {
  return (
    <section className="py-8 bg-brand-gray">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl shadow-lg p-6 md:p-10"
        >
          
          <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-4 md:gap-8 text-center md:text-left">
  <div className="flex-1">
    <h2 className="text-xl md:text-2xl font-bold font-heading text-brand-black mb-2">
      Struggling with online visibility? Let our experts guide you to better results.
    </h2>
    <p className="text-brand-soft-black text-base md:text-lg">
      Your SEO and marketing strategy could be the difference between traffic… and customers.
    </p>
  </div>
  <div className="md:ml-4">
    <Button
      onClick={onQuoteClick}
      size="lg"
      className="bg-brand-orange hover:bg-opacity-90 text-white font-accent px-8 py-4 text-lg rounded-full shadow-lg hover:shadow-xl transition-all duration-300 whitespace-nowrap"
    >
      Book an Expert Call
    </Button>
  </div>
</div>

        </motion.div>
      </div>
    </section>
  );
};
