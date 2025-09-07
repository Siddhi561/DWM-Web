
import React from 'react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const FreeQuoteCTA = ({ onGetQuoteClick }) => {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-r from-brand-soft-black via-gray-800 to-brand-black text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-brand-orange opacity-10 mix-blend-overlay"></div>
      <div className="container mx-auto px-4 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-heading mb-4">
            Don’t forget to get your <span className="text-brand-orange">free quote.</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-300 max-w-xl mx-auto mb-10">
            Let’s turn your idea into a powerful digital solution — no obligations, just expert advice.
          </p>
          <Button
            onClick={onGetQuoteClick}
            size="lg"
            className="bg-brand-orange hover:bg-opacity-90 text-brand-white font-accent rounded-lg text-xl px-10 py-4 shadow-xl transition-transform hover:scale-105"
          >
            Get a Free Quote <ArrowRight className="ml-2 h-6 w-6" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default FreeQuoteCTA;
  