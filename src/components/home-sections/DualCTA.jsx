
import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Phone } from 'lucide-react';

export const DualCTA = ({ onQuoteClick }) => {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden bg-gradient-to-r from-brand-black to-brand-soft-black rounded-2xl p-8 md:p-12"
        >
          <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(255,90,0,0.1)_0%,rgba(255,90,0,0)_100%)]" />
          
          <div className="relative text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold font-heading text-white mb-6">
              Don't forget to get your free quote.
            </h2>
            <p className="text-lg text-gray-300 mb-8">
              Let's turn your idea into a powerful digital solution — no obligations, just expert advice.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={onQuoteClick}
                size="lg"
                className="bg-brand-orange hover:bg-opacity-90 text-white font-accent px-8 py-6 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 w-full sm:w-auto"
              >
                Get a Free Quote
              </Button>
              
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-2 border-brand-orange text-brand-orange hover:bg-brand-orange hover:text-white font-accent px-8 py-6 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 w-full sm:w-auto"
              >
                <a href="tel:+919588101459" className="flex items-center justify-center gap-2">
                  <Phone size={20} />
                  Talk to Expert
                </a>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
