
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Phone } from 'lucide-react';
import { servicesData } from '@/data/services';

const ServicePage = () => {
  const { serviceId } = useParams();
  const service = servicesData.find(s => s.id === serviceId);

  if (!service) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold mb-4">Service Not Found</h1>
        <p className="mb-8">The service you're looking for doesn't exist.</p>
        <Button asChild>
          <Link to="/services">Back to Services</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <div className="mb-6">
          {React.cloneElement(service.icon, {
            className: "h-16 w-16 mx-auto text-brand-orange"
          })}
        </div>
        <h1 className="text-4xl md:text-5xl font-bold font-heading text-brand-black mb-4">
          {service.title}
        </h1>
        <p className="text-xl text-brand-soft-black max-w-3xl mx-auto mb-8">
          {service.description}
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button 
            asChild
            size="lg"
            className="bg-brand-orange hover:bg-opacity-90 text-white"
          >
            <a href="tel:+919588101459" className="flex items-center gap-2">
              <Phone className="h-5 w-5" />
              Call an Expert
            </a>
          </Button>
          <Button 
            asChild
            size="lg"
            variant="outline"
            className="border-brand-orange text-brand-orange hover:bg-brand-orange hover:text-white"
          >
            <Link to={`/contact?service=${service.title}`}>
              Get a Quote
            </Link>
          </Button>
        </div>
      </motion.div>

      {/* Services List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
      >
        {service.subServices.map((subService, index) => (
          <motion.div
            key={subService.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <h3 className="text-lg font-semibold text-brand-black mb-3">
              {subService.title}
            </h3>
            <p className="text-sm text-brand-soft-black/80">
              {subService.description}
            </p>
          </motion.div>
        ))}
      </motion.div>

      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-gradient-to-r from-brand-black to-brand-soft-black rounded-2xl p-8 md:p-12 text-white text-center"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Ready to Get Started?
        </h2>
        <p className="text-lg mb-8 opacity-90">
          Let's discuss how our {service.title} services can help grow your business.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button 
            asChild
            size="lg"
            className="bg-brand-orange hover:bg-opacity-90 text-white"
          >
            <a href="tel:+919588101459" className="flex items-center gap-2">
              <Phone className="h-5 w-5" />
              Schedule a Call
            </a>
          </Button>
          <Button 
            asChild
            size="lg"
            variant="outline"
            className="border-white text-white hover:bg-white hover:text-brand-black"
          >
            <Link to={`/contact?service=${service.title}`}>
              Request a Quote
            </Link>
          </Button>
        </div>
      </motion.div>
    </div>
  );
};

export default ServicePage;
