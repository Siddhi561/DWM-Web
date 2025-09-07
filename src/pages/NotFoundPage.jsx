
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { AlertTriangle } from 'lucide-react';

const NotFoundPage = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="container mx-auto px-4 py-16 text-center flex flex-col items-center justify-center min-h-[60vh]"
    >
      <AlertTriangle size={64} className="text-brand-orange mb-8" />
      <h1 className="text-6xl md:text-8xl font-bold font-heading text-brand-black mb-4">404</h1>
      <h2 className="text-2xl md:text-3xl font-semibold text-brand-soft-black mb-6">Oops! Page Not Found.</h2>
      <p className="text-lg text-gray-600 mb-10 max-w-md">
        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
      </p>
      <Button asChild size="lg" className="bg-brand-orange hover:bg-opacity-90 text-brand-white font-accent rounded-lg text-lg">
        <Link to="/">Go to Homepage</Link>
      </Button>
    </motion.div>
  );
};

export default NotFoundPage;
  