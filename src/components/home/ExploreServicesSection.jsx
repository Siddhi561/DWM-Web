
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { 
  PenTool, Palette, ShoppingBag, Users, BarChart3, Target, SearchCheck, MessageCircle, 
  LayoutGrid, FileText, Mail, CalendarDays, Settings2, TrendingUp, Code2, Globe
} from 'lucide-react';

const services = [
  { title: "Brand Naming & Identity", icon: <PenTool />, description: "Crafting unique brand names and memorable visual identities." },
  { title: "Logo & Brand Manual Design", icon: <Palette />, description: "Designing impactful logos and comprehensive brand guidelines." },
  { title: "Business Stationery Design", icon: <FileText />, description: "Professional business cards, letterheads, and envelopes." },
  { title: "Email Newsletter Design", icon: <Mail />, description: "Engaging email templates for effective communication." },
  { title: "Social Media Banners & Content", icon: <LayoutGrid />, description: "Eye-catching visuals and content for social platforms." },
  { title: "Content Calendar Management", icon: <CalendarDays />, description: "Strategic planning and scheduling of your content." },
  { title: "Website Design & UX (Static & Dynamic)", icon: <Globe />, description: "User-centric web designs for optimal experience." },
  { title: "Web Development (Custom/Static/Dynamic)", icon: <Code2 />, description: "Building robust and scalable websites tailored to your needs." },
  { title: "E-commerce Website Development", icon: <ShoppingBag />, description: "Feature-rich online stores that drive sales." },
  { title: "SEO – On-page & Off-page", icon: <SearchCheck />, description: "Boosting your search engine rankings and online visibility." },
  { title: "Google Ads & Paid Campaigns", icon: <Target />, description: "Targeted advertising campaigns for maximum ROI." },
  { title: "Conversion Rate Optimization", icon: <TrendingUp />, description: "Improving your website's ability to convert visitors." },
];

const ExploreServicesSection = () => {
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
        ease: "easeOut"
      }
    })
  };

  return (
    <section className="py-16 md:py-24 bg-brand-gray">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-brand-black mb-4">
            Explore Our Services
          </h2>
          <p className="text-lg text-brand-soft-black max-w-2xl mx-auto">
            From branding to full-scale web and marketing solutions, DigiWebMark is your one-stop digital partner. Here’s how we help brands grow and thrive online.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => (
            <motion.custom
              key={index}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 flex flex-col"
            >
              <div className="text-brand-orange mb-4 self-start">
                {React.cloneElement(service.icon, { size: 36, strokeWidth: 1.5 })}
              </div>
              <h3 className="text-xl font-semibold font-heading text-brand-black mb-2">{service.title}</h3>
              <p className="text-sm text-brand-soft-black flex-grow">{service.description}</p>
            </motion.custom>
          ))}
        </div>

        <div className="text-center mt-12 md:mt-16">
          <Button
            asChild
            size="lg"
            className="bg-brand-orange hover:bg-opacity-90 text-brand-white font-accent rounded-lg text-lg px-8 py-3 shadow-md transition-transform hover:scale-105"
          >
            <Link to="/services">Explore All Services</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ExploreServicesSection;
  