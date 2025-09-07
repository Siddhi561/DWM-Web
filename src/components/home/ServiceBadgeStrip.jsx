
import React from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, Palette, Code, Share2 } from 'lucide-react';

const services = [
  {
    icon: <Lightbulb className="h-8 w-8 text-brand-orange group-hover:text-brand-white transition-colors" />,
    title: "Digital Strategy Expert",
    caption: "Helping businesses establish data-driven online presence"
  },
  {
    icon: <Palette className="h-8 w-8 text-brand-orange group-hover:text-brand-white transition-colors" />,
    title: "Creative Branding & Identity",
    caption: "Designing memorable, impactful brand visuals"
  },
  {
    icon: <Code className="h-8 w-8 text-brand-orange group-hover:text-brand-white transition-colors" />,
    title: "Web Design & Development",
    caption: "Modern websites that convert and perform"
  },
  {
    icon: <Share2 className="h-8 w-8 text-brand-orange group-hover:text-brand-white transition-colors" />,
    title: "Social Media Marketing",
    caption: "Campaigns that build community and drive results"
  }
];

const ServiceBadgeStrip = () => {
  return (
    <section className="py-12 md:py-16 bg-brand-gray">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl hover:bg-brand-soft-black transition-all duration-300 transform hover:-translate-y-1 flex flex-col items-center text-center"
            >
              <div className="mb-4 p-3 bg-brand-gray group-hover:bg-brand-orange rounded-full transition-colors">
                {service.icon}
              </div>
              <h3 className="text-lg font-semibold font-heading text-brand-black group-hover:text-brand-white mb-1 transition-colors">{service.title}</h3>
              <p className="text-sm text-brand-soft-black group-hover:text-gray-300 transition-colors">{service.caption}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceBadgeStrip;
  