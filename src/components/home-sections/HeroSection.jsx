
import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Phone, FileText, BarChart, Users, Globe, Rocket } from 'lucide-react';

export const HeroSection = ({ onQuoteClick }) => {
  return (
    // <section className="relative min-h-[90vh] flex items-center py-8 md:py-24 overflow-hidden bg-white">
    <section className="relative min-h-[90vh] flex items-center py-4 md:py-12 overflow-hidden bg-white">

      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,90,0,0.05),transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_70%,rgba(255,90,0,0.05),transparent_70%)]" />
      
      <div className="container mx-auto px-4">
        <div className="flex flex-col-reverse lg:grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left Column - Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left space-y-6 lg:space-y-8 w-full"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-heading leading-tight">
              We help innovative startups and businesses{' '}
              <span className="text-brand-orange">grow, rebrand, and launch faster.</span>
            </h1>
            
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto lg:mx-0">
              Partner with our digital experts to accelerate your brand's online success.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                asChild
                size="lg"
                className="w-full sm:w-auto bg-brand-orange hover:bg-brand-orange/90 text-white font-medium px-6 sm:px-8 py-6 text-base sm:text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <a href="tel:+919588101459" className="flex items-center justify-center gap-2">
                  <Phone className="w-5 h-5" />
                  Talk to Expert
                </a>
              </Button>
              
              <Button
                onClick={onQuoteClick}
                size="lg"
                variant="outline"
                className="w-full sm:w-auto border-2 border-brand-orange text-brand-orange hover:bg-brand-orange hover:text-white font-medium px-6 sm:px-8 py-6 text-base sm:text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <FileText className="w-5 h-5 mr-2" />
                Get Free Quote
              </Button>
            </div>
            
            {/* Metrics */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="grid grid-cols-3 gap-4 sm:gap-6 pt-6 sm:pt-8 border-t border-gray-100"
            >
              <div className="text-center lg:text-left">
                <div className="text-2xl sm:text-3xl font-bold text-brand-orange">650+</div>
                <div className="text-xs sm:text-sm text-gray-600">Projects Done</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl sm:text-3xl font-bold text-brand-orange">99%</div>
                <div className="text-xs sm:text-sm text-gray-600">Happy Clients</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl sm:text-3xl font-bold text-brand-orange">240+</div>
                <div className="text-xs sm:text-sm text-gray-600">Partners</div>
              </div>
            </motion.div>
          </motion.div>
          
          {/* Right Column - Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative flex justify-center items-center w-full max-w-[320px] sm:max-w-[400px] lg:max-w-full mx-auto"
          >
            <div className="relative w-full aspect-square max-w-[280px] sm:max-w-[320px] lg:max-w-[500px]">
              {/* Main circular frame */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-brand-orange/10 to-transparent" />
              
              {/* Animated icons */}
              <div className="absolute inset-0">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                  className="absolute inset-0"
                >
                  {[
                    { icon: <BarChart className="w-6 h-6" />, delay: 0 },
                    { icon: <Users className="w-6 h-6" />, delay: 0.2 },
                    { icon: <Globe className="w-6 h-6" />, delay: 0.4 },
                    { icon: <Rocket className="w-6 h-6" />, delay: 0.6 }
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{
                        delay: item.delay,
                        duration: 0.5,
                        repeat: Infinity,
                        repeatType: "reverse",
                        repeatDelay: 2
                      }}
                      className="absolute"
                      style={{
                        top: `${50 + 45 * Math.sin(index * Math.PI / 2)}%`,
                        left: `${50 + 45 * Math.cos(index * Math.PI / 2)}%`,
                        transform: 'translate(-50%, -50%)'
                      }}
                    >
                      <div className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center hover:scale-110 transition-transform">
                        {React.cloneElement(item.icon, { className: "text-brand-orange" })}
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
              
              {/* Central image */}
              <div className="absolute inset-[15%] rounded-full overflow-hidden bg-white shadow-xl">
                <img 
                  className="w-full h-full object-cover"
                  alt="Digital marketing strategy visualization"
                 src="https://images.unsplash.com/photo-1675023112817-52b789fd2ef0" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
