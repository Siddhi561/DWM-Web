
import React from 'react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { PlayCircle, ArrowRight } from 'lucide-react';
import { Link as ScrollLink } from 'react-scroll';

const HeroSection = ({ onGetQuoteClick }) => {
  return (
    <section className="relative py-20 md:py-32 bg-gradient-to-br from-purple-600 via-blue-500 to-indigo-700 text-white overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <img  class="w-full h-full object-cover" alt="Abstract digital background pattern" src="https://images.unsplash.com/photo-1695335751363-90ea37f3416b" />
      </div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center md:text-left"
          >
            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold font-heading mb-6 leading-tight">
              We help innovative startups and businesses <span className="text-yellow-300">grow, rebrand, and launch faster.</span>
            </h1>
            <p className="text-lg lg:text-xl text-indigo-100 mb-10 max-w-xl mx-auto md:mx-0">
              Partner with our digital experts to accelerate your brand's online success.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <ScrollLink
                to="contact-section" 
                smooth={true}
                duration={500}
                offset={-100} 
                className="cursor-pointer"
              >
                <Button
                  size="lg"
                  className="bg-brand-orange hover:bg-opacity-90 text-brand-white font-accent rounded-lg text-lg px-8 py-3 shadow-lg transition-transform hover:scale-105 w-full sm:w-auto"
                >
                  Connect with an Expert <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </ScrollLink>
              <Button
                size="lg"
                variant="outline"
                className="text-white border-white hover:bg-white hover:text-blue-600 font-accent rounded-lg text-lg px-8 py-3 shadow-lg transition-transform hover:scale-105 w-full sm:w-auto"
                onClick={() => console.log("Watch Intro Video clicked")}
              >
                <PlayCircle className="mr-2 h-5 w-5" /> Watch Intro Video
              </Button>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="hidden md:block"
          >
            <img  class="w-full max-w-md lg:max-w-lg mx-auto rounded-lg shadow-2xl" alt="Isometric illustration of a digital workspace with people collaborating" src="https://images.unsplash.com/photo-1531497258014-b5736f376b1b" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
  