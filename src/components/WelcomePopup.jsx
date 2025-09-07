
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Phone, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';

export const WelcomePopup = ({ onClose }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if popup has been shown this session
    const hasShownPopup = sessionStorage.getItem('welcomePopupShown');
    
    if (!hasShownPopup) {
      const timer = setTimeout(() => {
        setIsVisible(true);
        sessionStorage.setItem('welcomePopupShown', 'true');
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    onClose?.();
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ type: "spring", duration: 0.5 }}
          >
            {/* <Card className="w-full max-w-[420px] bg-white shadow-xl">
              <CardHeader className="relative pt-8">
                <button
                  onClick={handleClose}
                  className="absolute right-4 top-4 p-2 rounded-full hover:bg-gray-100 transition-colors"
                >
                  <X className="h-5 w-5 text-gray-500" />
                </button>
                <CardTitle className="text-2xl font-bold text-center">Need Help Getting Started?</CardTitle>
                <CardDescription className="text-center mt-2">
                  Book a free expert call or request your personalized quote now.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-3 p-6">
                <Button
                  asChild
                  size="lg"
                  className="w-full bg-brand-orange hover:bg-brand-orange/90 text-white font-medium py-6 text-lg"
                >
                  <a href="tel:+919588101459" className="flex items-center justify-center gap-2">
                    <Phone className="h-5 w-5" />
                    Talk to Expert
                  </a>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full border-brand-orange text-brand-orange hover:bg-brand-orange/10 font-medium py-6 text-lg"
                  onClick={() => {
                    handleClose();
                    document.getElementById('quote-form-trigger')?.click();
                  }}
                >
                  <FileText className="h-5 w-5 mr-2" />
                  Get Free Quote
                </Button>
              </CardContent>
            </Card> */}

            <Card className="w-full max-w-[420px] bg-white shadow-xl rounded-xl p-6 relative">
  {/* Close button positioned in outer card container */}
  <button
    onClick={handleClose}
    className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 transition-colors"
  >
    <X className="h-5 w-5 text-gray-500" />
  </button>

  <CardHeader className="pt-6 pb-2 space-y-2 text-center">
    <CardTitle className="text-2xl font-bold">Need Help Getting Started?</CardTitle>
    <CardDescription className="text-gray-600">
      Book a free expert call or request your personalized quote now.
    </CardDescription>
  </CardHeader>

  <CardContent className="flex flex-col gap-4 mt-2">
    <Button
      asChild
      size="lg"
      className="w-full bg-brand-orange hover:bg-brand-orange/90 text-white font-medium py-5 text-lg"
    >
      <a href="tel:+919588101459" className="flex items-center justify-center gap-2">
        <Phone className="h-5 w-5" />
        Talk to Expert
      </a>
    </Button>
    <Button
      size="lg"
      variant="outline"
      className="w-full border-brand-orange text-brand-orange hover:bg-brand-orange/10 font-medium py-5 text-lg"
      onClick={() => {
        handleClose();
        document.getElementById('quote-form-trigger')?.click();
      }}
    >
      <FileText className="h-5 w-5 mr-2" />
      Get Free Quote
    </Button>
  </CardContent>
</Card>


          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
