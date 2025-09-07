
import React from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, Palette, Code, Share2 } from 'lucide-react';

const badges = [
  {
    icon: <Lightbulb className="w-8 h-8 text-brand-orange" />,
    title: "Digital Strategy Expert",
    description: "Helping businesses establish data-driven online presence"
  },
  {
    icon: <Palette className="w-8 h-8 text-brand-orange" />,
    title: "Creative Branding & Identity",
    description: "Designing memorable, impactful brand visuals"
  },
  {
    icon: <Code className="w-8 h-8 text-brand-orange" />,
    title: "Web Design & Development",
    description: "Modern websites that convert and perform"
  },
  {
    icon: <Share2 className="w-8 h-8 text-brand-orange" />,
    title: "Social Media Marketing",
    description: "Campaigns that build community and drive results"
  }
];

export const ServiceBadges = () => {
  return (
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {badges.map((badge, index) => (
            <motion.div
              key={badge.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-brand-orange/5 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative">
                <div className="mb-4">{badge.icon}</div>
                <h3 className="text-lg font-semibold font-heading text-brand-black mb-2">
                  {badge.title}
                </h3>
                <p className="text-sm text-brand-soft-black/80">
                  {badge.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
