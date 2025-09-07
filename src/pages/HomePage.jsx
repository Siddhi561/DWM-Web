import React, { useState } from "react";
import { QuoteModal } from "@/components/QuoteModal";
import { HeroSection } from "@/components/home-sections/HeroSection";
import { ServiceBadges } from "@/components/home-sections/ServiceBadges";
import { TechTools } from "@/components/home-sections/TechTools";
import { DualCTA } from "@/components/home-sections/DualCTA";
import { ServicesGrid } from "@/components/home-sections/ServicesGrid";
import { InstagramFeed } from "@/components/home-sections/InstagramFeed";
import { ClientBrands } from "@/components/home-sections/ClientBrands";
import { ClientPortfolio } from "@/components/home-sections/ClientPortfolio";
import { Testimonials } from "@/components/home-sections/Testimonials";
import { FunFactBox } from "@/components/home-sections/FunFactBox";

import { FAQAndBlog } from "@/components/home-sections/FAQAndBlog";
import { ExpertCTA } from "@/components/home-sections/ExpertCTA";
import { FloatingActions } from "@/components/FloatingActions";
import { MobileTabBar } from "@/components/MobileTabBar";

const HomePage = () => {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);

  const handleQuoteClick = () => {
    setIsQuoteModalOpen(true);
  };

  return (
    <>
      <div className="space-y-16 pb-20 lg:pb-0">
        <HeroSection onQuoteClick={handleQuoteClick} />
        <ServiceBadges />
        <TechTools />
        <DualCTA onQuoteClick={handleQuoteClick} />
        <ServicesGrid />
        <InstagramFeed />
        <ClientBrands />
        <ClientPortfolio />
        <FunFactBox />
        <Testimonials />
        
        <FAQAndBlog />
        <ExpertCTA onQuoteClick={handleQuoteClick} />
      </div>
      <FloatingActions onQuoteClick={handleQuoteClick} />
      <MobileTabBar onQuoteClick={handleQuoteClick} />
      <QuoteModal
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
      />
    </>
  );
};

export default HomePage;
