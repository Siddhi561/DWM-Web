
import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import {
  Palette,
  BookOpen,
  FileText,
  Share2,
  Calendar,
  Globe,
  Code,
  ShoppingCart,
  Search,
  Target,
  TrendingUp
} from 'lucide-react';

const services = [
  {
    icon: <Palette className="w-8 h-8 text-brand-orange" />,
    title: "Brand Naming & Identity",
    description: "Create a memorable brand identity that resonates with your audience"
  },
  {
    icon: <BookOpen className="w-8 h-8 text-brand-orange" />,
    title: "Logo & Brand Manual Design",
    description: "Professional logo design and comprehensive brand guidelines"
  },
  {
    icon: <FileText className="w-8 h-8 text-brand-orange" />,
    title: "Business Stationery Design",
    description: "Cohesive business cards, letterheads, and marketing materials"
  },
  {
    icon: <Share2 className="w-8 h-8 text-brand-orange" />,
    title: "Social Media Banners & Content",
    description: "Eye-catching social media designs that engage your audience"
  },
  {
    icon: <Calendar className="w-8 h-8 text-brand-orange" />,
    title: "Content Calendar Management",
    description: "Strategic content planning and scheduling for consistent engagement"
  },
  {
    icon: <Globe className="w-8 h-8 text-brand-orange" />,
    title: "Website Design & UX",
    description: "User-focused designs that convert visitors into customers"
  },
  {
    icon: <Code className="w-8 h-8 text-brand-orange" />,
    title: "Web Development",
    description: "Custom web solutions built with cutting-edge technologies"
  },
  {
    icon: <ShoppingCart className="w-8 h-8 text-brand-orange" />,
    title: "E-commerce Development",
    description: "Scalable online stores that drive sales and growth"
  },
  {
    icon: <Search className="w-8 h-8 text-brand-orange" />,
    title: "SEO – On-page & Off-page",
    description: "Comprehensive SEO strategies to improve your search rankings"
  },
  {
    icon: <Target className="w-8 h-8 text-brand-orange" />,
    title: "Google Ads & Paid Campaigns",
    description: "Results-driven paid advertising campaigns"
  },
  {
    icon: <TrendingUp className="w-8 h-8 text-brand-orange" />,
    title: "Conversion Rate Optimization",
    description: "Data-backed improvements to maximize your conversion rates"
  }
];

export const ServicesGrid = () => {
  return (
    <section className="py-16 bg-brand-gray">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-brand-black mb-4">
            Explore Our Services
          </h2>
          <p className="text-lg text-brand-soft-black max-w-3xl mx-auto">
            From branding to full-scale web and marketing solutions, DigiWebMark is your one-stop digital partner. Here's how we help brands grow and thrive online.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 p-2 bg-brand-orange/10 rounded-lg group-hover:bg-brand-orange/20 transition-colors duration-300">
                  {service.icon}
                </div>
                <div>
                  <h3 className="text-lg font-semibold font-heading text-brand-black mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-brand-soft-black/80">
                    {service.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <Button
            asChild
            size="lg"
            className="bg-brand-orange hover:bg-opacity-90 text-white font-accent px-8 py-6 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <Link to="/services">
              Explore All Services
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};
