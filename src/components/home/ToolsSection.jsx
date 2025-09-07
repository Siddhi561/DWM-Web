import React from "react";
import { motion } from "framer-motion";
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "@/components/ui/tooltip";

import reactIcon from "@/Assets/Tool/Lang/react.png";
import laravelIcon from "@/Assets/Tool/Lang/laravel.png";
import nextjsIcon from "@/Assets/Tool/Lang/next-js.png";
import phpIcon from "@/Assets/Tool/Lang/php.png";
import nodejsIcon from "@/Assets/Tool/Lang/node-js.png";
import flutterIcon from "@/Assets/Tool/Lang/flutter.png";
import wordpressIcon from "@/Assets/Tool/Lang/wordpress.png";

import googleAdsIcon from "@/Assets/Tool/Tools_Logos/GoogleAds.png";
import metaAdsIcon from "@/Assets/Tool/Tools_Logos/meta.webp";
import semrushIcon from "@/Assets/Tool/Tools_Logos/SEMRush.png";
import googleAnalyticsIcon from "@/Assets/Tool/Tools_Logos/GoogleAnalytics.jpg";

const tools = {
  development: [
    { name: "React", icon: reactIcon, description: "Frontend Development" },
    { name: "Laravel", icon: laravelIcon, description: "Backend Framework" },
    { name: "Next.js", icon: nextjsIcon, description: "React Framework" },
    { name: "PHP", icon: phpIcon, description: "Server-side Programming" },
    { name: "Node.js", icon: nodejsIcon, description: "JavaScript Runtime" },
    { name: "Flutter", icon: flutterIcon, description: "Mobile Development" },
     { name: "Wordpress", icon: wordpressIcon, description: "Content Management System" },
  ],
  marketing: [
    { name: "Google Ads", icon: googleAdsIcon, description: "PPC Advertising" },
    { name: "Meta Ads", icon: metaAdsIcon, description: "Social Media Advertising" },
    { name: "SEMrush", icon: semrushIcon, description: "SEO Analytics" },
    { name: "Google Analytics", icon: googleAnalyticsIcon, description: "Web Analytics" },
  ],
};

const ToolCard = ({ tool }) => (
  <TooltipProvider>
    <Tooltip>
      <TooltipTrigger asChild>
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="tool-card flex-none mx-4 p-6 w-[140px] group"
        >
          <div className="relative w-16 h-16 mx-auto mb-4">
            <motion.img
              src={tool.icon}
              alt={`${tool.name} icon`}
              className="w-full h-full object-contain"
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 300 }}
            />
          </div>
          <p className="text-sm text-center font-medium text-brand-soft-black">
            {tool.name}
          </p>
        </motion.div>
      </TooltipTrigger>
      <TooltipContent>
        <p>{tool.description}</p>
      </TooltipContent>
    </Tooltip>
  </TooltipProvider>
);

const AutoScrollRow = ({ items, direction = 1, speed = 20 }) => (
  <div className="flex overflow-hidden whitespace-nowrap py-8">
    <div
      className="flex animate-scroll"
      style={{
        animationDirection: direction === 1 ? "normal" : "reverse",
        animationDuration: `${speed}s`,
      }}
    >
      {[...items, ...items].map((tool, index) => (
        <ToolCard key={`${tool.name}-${index}`} tool={tool} />
      ))}
    </div>
  </div>
);

export const TechTools = () => (
  <section className="py-24 bg-gradient-to-b from-[#f5f5f5] to-white">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-20"
      >
        <h2 className="text-3xl md:text-4xl font-extrabold text-brand-black mb-3">
          Tools We Use to Power Your Growth
        </h2>

        <p className="text-lg text-brand-soft-black mb-5">
          From code to campaigns — we build with the best.
        </p>

        <p className="text-brand-soft-black text-base leading-loose tracking-[0.005em] max-w-5xl mx-auto">

          We leverage top-rated technologies and tools to drive real results. Our web development stack includes React, Laravel, Next.js, PHP, and WordPress — optimized with AWS and DigitalOcean infrastructure. On the digital marketing front, we deploy SEMrush, Ahrefs, Google Ads, Meta Ads, Screaming Frog, and Google Analytics to amplify brand performance and ensure measurable ROI.
        </p>
      </motion.div>

      <div className="space-y-16">
        <AutoScrollRow items={tools.development} direction={1} speed={30} />
        <AutoScrollRow items={tools.marketing} direction={-1} speed={25} />
      </div>
    </div>
  </section>
);



