
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const pricingTiers = [
  {
    name: 'Basic Growth',
    price: '$499',
    frequency: '/month',
    description: 'Perfect for startups and small businesses looking to establish an online presence.',
    features: [
      'Basic SEO Setup',
      'Social Media Management (2 Platforms)',
      'Monthly Performance Report',
      'Email Support'
    ],
    cta: 'Choose Basic',
    popular: false,
  },
  {
    name: 'Standard Pro',
    price: '$999',
    frequency: '/month',
    description: 'Ideal for growing businesses aiming to expand their reach and engagement.',
    features: [
      'Advanced SEO & Content Strategy',
      'Social Media Management (4 Platforms)',
      'Bi-Weekly Performance Report',
      'PPC Campaign Management (up to $1k spend)',
      'Priority Email & Chat Support'
    ],
    cta: 'Choose Standard',
    popular: true,
  },
  {
    name: 'Premium Elite',
    price: '$1999',
    frequency: '/month',
    description: 'Comprehensive solution for established businesses seeking aggressive growth and market leadership.',
    features: [
      'Comprehensive SEO & Link Building',
      'Full Social Media Management & Ads',
      'Weekly Performance Report & Strategy Calls',
      'PPC Campaign Management (up to $5k spend)',
      'Dedicated Account Manager',
      'Conversion Rate Optimization'
    ],
    cta: 'Choose Premium',
    popular: false,
  }
];

const PricingPage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl md:text-5xl font-bold font-heading text-brand-black mb-4">Flexible Pricing Plans</h1>
        <p className="text-lg text-brand-soft-black max-w-2xl mx-auto">
          Choose the perfect plan that aligns with your business goals and budget. All plans are customizable.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
        {pricingTiers.map((tier, index) => (
          <motion.div
            key={tier.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={`h-full ${tier.popular ? 'transform lg:scale-105' : ''}`}
          >
            <Card className={`h-full flex flex-col ${tier.popular ? 'border-brand-orange border-2 shadow-2xl bg-white' : 'bg-white shadow-lg'}`}>
              {tier.popular && (
                <div className="bg-brand-orange text-brand-white text-sm font-semibold py-1 px-4 rounded-t-md text-center -mt-px">
                  Most Popular
                </div>
              )}
              <CardHeader className="text-center">
                <CardTitle className={`text-2xl font-heading ${tier.popular ? 'text-brand-orange' : 'text-brand-black'}`}>{tier.name}</CardTitle>
                <div className="my-4">
                  <span className="text-4xl font-bold text-brand-black">{tier.price}</span>
                  <span className="text-brand-soft-black">{tier.frequency}</span>
                </div>
                <CardDescription className="text-brand-soft-black h-12">{tier.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-3">
                  {tier.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <CheckCircle size={18} className="text-green-500 mr-2 mt-1 flex-shrink-0" />
                      <span className="text-brand-soft-black text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="mt-auto">
                <Button 
                  asChild 
                  size="lg" 
                  className={`w-full font-accent rounded-lg ${tier.popular ? 'bg-brand-orange hover:bg-opacity-90 text-brand-white' : 'bg-brand-soft-black hover:bg-brand-black text-brand-white'}`}
                >
                  <Link to={`/contact?plan=${tier.name}`}>{tier.cta}</Link>
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: pricingTiers.length * 0.1 + 0.5, duration: 0.5 }}
        className="mt-16 text-center p-8 bg-brand-gray rounded-xl"
      >
        <h2 className="text-2xl font-heading font-semibold text-brand-black mb-4">Need a Custom Plan?</h2>
        <p className="text-brand-soft-black mb-6 max-w-lg mx-auto">
          We understand that every business is unique. Contact us for a personalized quote tailored to your specific requirements.
        </p>
        <Button asChild size="lg" className="bg-brand-orange hover:bg-opacity-90 text-brand-white font-accent rounded-lg">
          <Link to="/contact">Get a Custom Quote</Link>
        </Button>
      </motion.div>
    </div>
  );
};

export default PricingPage;
  