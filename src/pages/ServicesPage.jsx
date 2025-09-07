
import React from 'react';
import { servicesData } from '@/data/services';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const ServicesPage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl md:text-5xl font-bold font-heading text-brand-black mb-4">Our Digital Marketing Services</h1>
        <p className="text-lg text-brand-soft-black max-w-2xl mx-auto">
          We offer a comprehensive range of services to help your business thrive in the digital landscape. Explore how we can elevate your brand.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {servicesData.map((service, index) => (
          <motion.div
            key={service.id}
            id={service.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="h-full"
          >
            <Card className="h-full flex flex-col hover:shadow-xl transition-shadow duration-300 border-transparent hover:border-brand-orange bg-white">
              <CardHeader className="items-center text-center">
                <div className="p-3 bg-brand-orange/10 rounded-full mb-2">
                   {React.cloneElement(service.icon, { className: "h-10 w-10 text-brand-orange" })}
                </div>
                <CardTitle className="text-brand-black">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-center flex-grow">
                <CardDescription className="text-brand-soft-black mb-4">{service.description}</CardDescription>
              </CardContent>
              <div className="p-6 pt-0 text-center">
                <Button asChild className="bg-brand-orange hover:bg-opacity-90 text-brand-white font-accent rounded-md">
                  <Link to={`/contact?service=${service.title}`}>Get Started</Link>
                </Button>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
      
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: servicesData.length * 0.1 + 0.5, duration: 0.5 }}
        className="mt-16 py-12 bg-brand-gray rounded-xl text-center"
      >
        <h2 className="text-3xl font-heading font-bold text-brand-black mb-4">Ready to Grow Your Business?</h2>
        <p className="text-brand-soft-black mb-8 max-w-xl mx-auto">
          Let's discuss how our tailored digital marketing strategies can help you achieve your goals.
        </p>
        <Button asChild size="lg" className="bg-brand-orange hover:bg-opacity-90 text-brand-white font-accent rounded-lg text-lg px-8 py-3 shadow-md transition-transform hover:scale-105">
          <Link to="/contact">Request a Consultation</Link>
        </Button>
      </motion.section>
    </div>
  );
};

export default ServicesPage;
  