import React from 'react';
import { motion } from 'framer-motion';
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from '@/components/ui/tooltip';

// IMPORT IMAGES
import ReactLogo from '@/Assets/Tool/Lang/react.png';
import LaravelLogo from '@/Assets/Tool/Lang/laravel.png';
import NextJsLogo from '@/Assets/Tool/Lang/next-js.png';
import PhpLogo from '@/Assets/Tool/Lang/php.png';
import WordPressLogo from '@/Assets/Tool/Lang/wordpress.png';
import NodeJsLogo from '@/Assets/Tool/Lang/node-js.png';
import FlutterLogo from '@/Assets/Tool/Lang/flutter.png';
import JsLogo from '@/Assets/Tool/Lang/js.png';
import HtmlLogo from '@/Assets/Tool/Lang/html.png';
import CssLogo from '@/Assets/Tool/Lang/css.png';

import GoogleAds from '@/Assets/Tool/Tools_Logos/GoogleAds.png';
import MetaAds from '@/Assets/Tool/Tools_Logos/meta.webp';
import SEMRush from '@/Assets/Tool/Tools_Logos/SEMRush.png';
import ScreamingFrog from '@/Assets/Tool/Tools_Logos/ScreamingFrog.png';
import GoogleAnalytics from '@/Assets/Tool/Tools_Logos/GoogleAnalytics.jpg';
import SearchConsole from '@/Assets/Tool/Tools_Logos/GoogleSearchConsole.png';
import AWS from '@/Assets/Tool/Tools_Logos/aws.jpg';
import DigitalOcean from '@/Assets/Tool/Tools_Logos/DigitalOcean.png';

const tools = {
  development: [
    { name: 'React', icon: ReactLogo, description: 'Frontend Development Framework' },
    { name: 'Laravel', icon: LaravelLogo, description: 'PHP Web Framework' },
    { name: 'Next.js', icon: NextJsLogo, description: 'React Framework for Production' },
    { name: 'PHP', icon: PhpLogo, description: 'Server-side Programming Language' },
    { name: 'WordPress', icon: WordPressLogo, description: 'Content Management System' },
    { name: 'Node.js', icon: NodeJsLogo, description: 'JavaScript Runtime Environment' },
    { name: 'Flutter', icon: FlutterLogo, description: 'Cross-platform Development Framework' },
    { name: 'JavaScript', icon: JsLogo, description: 'Programming Language for Web' },
    { name: 'HTML5', icon: HtmlLogo, description: 'Markup Language for Web' },
    { name: 'CSS3', icon: CssLogo, description: 'Styling Language for Web' },
    
  ],
  marketing: [
    { name: 'Google Ads', icon: GoogleAds, description: 'Pay-Per-Click Advertising Platform' },
    { name: 'Meta Ads', icon: MetaAds, description: 'Social Media Advertising' },
    { name: 'SEMrush', icon: SEMRush, description: 'SEO & Content Marketing Platform' },
    { name: 'Screaming Frog', icon: ScreamingFrog, description: 'Website Crawler & SEO Tool' },
    { name: 'Google Analytics', icon: GoogleAnalytics, description: 'Web Analytics Platform' },
    { name: 'Search Console', icon: SearchConsole, description: 'Google Search Performance Tool' },
    { name: 'AWS', icon: AWS, description: 'Cloud Computing Services' },
    { name: 'DigitalOcean', icon: DigitalOcean, description: 'Cloud Infrastructure Platform' },
  ],
};

const ToolCard = ({ tool }) => (
  <TooltipProvider>
    <Tooltip>
      <TooltipTrigger asChild>
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="tool-card flex-none mx-4 p-6 w-[140px] group cursor-pointer"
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

