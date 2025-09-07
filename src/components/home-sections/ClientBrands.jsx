
import React from 'react';
import { motion } from 'framer-motion';

const brands = [
  { name: 'Himritva', logo: 'https://storage.googleapis.com/hostinger-horizons-assets-prod/3cb53d63-c9bb-40a6-8723-562721090f95/7f340f064e44b05c13c44578c6a030c8.png' },
  { name: 'SoWowGifts', logo: 'https://storage.googleapis.com/hostinger-horizons-assets-prod/3cb53d63-c9bb-40a6-8723-562721090f95/a7eadbd9c1bef5f4a45568a55aaec2e1.png' },
  { name: 'Charming Bharat Crafts', logo: 'https://storage.googleapis.com/hostinger-horizons-assets-prod/3cb53d63-c9bb-40a6-8723-562721090f95/4514d1feea5af533c7e8953621cb272c.png' },
  { name: 'BioSter', logo: 'https://storage.googleapis.com/hostinger-horizons-assets-prod/3cb53d63-c9bb-40a6-8723-562721090f95/1d6704d98d5a43a647a46df07662fb31.png' },
  { name: 'Nakodar Group', logo: 'https://storage.googleapis.com/hostinger-horizons-assets-prod/3cb53d63-c9bb-40a6-8723-562721090f95/33819bddf4cf5e85c8e136a2f433d5e5.png' },
  { name: 'Amorvet', logo: 'https://storage.googleapis.com/hostinger-horizons-assets-prod/3cb53d63-c9bb-40a6-8723-562721090f95/2e15a9581082caabf8698d0ff1719e5f.png' },
  { name: 'Noble IVF', logo: 'https://storage.googleapis.com/hostinger-horizons-assets-prod/3cb53d63-c9bb-40a6-8723-562721090f95/734ed3b6441635d2015a9f69d6c41bdf.png' },
  { name: 'Flair Junkie', logo: 'https://storage.googleapis.com/hostinger-horizons-assets-prod/3cb53d63-c9bb-40a6-8723-562721090f95/453037760492e5ba8b1aeefbd38c020f.png' },
  { name: "Let's Talk Music", logo: 'https://storage.googleapis.com/hostinger-horizons-assets-prod/3cb53d63-c9bb-40a6-8723-562721090f95/6a1bd344733ad1a7b47d3755557b5ea8.png' },
  { name: 'Coffee Tales', logo: 'https://storage.googleapis.com/hostinger-horizons-assets-prod/3cb53d63-c9bb-40a6-8723-562721090f95/51717758ed9ec8ecc6719853191501bd.png' },
  { name: 'NeoSmile', logo: 'https://storage.googleapis.com/hostinger-horizons-assets-prod/3cb53d63-c9bb-40a6-8723-562721090f95/e2481835a534289b5033e5f7d6334b84.png' }
];

const AutoScrollBrands = () => {
  return (
    <div className="relative overflow-hidden py-8">
      <div className="flex animate-scroll">
        {[...brands, ...brands].map((brand, index) => (
          <motion.div
            key={`${brand.name}-${index}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="flex-none mx-8 px-6 py-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300"
            style={{ minWidth: '180px' }}
          >
            <img
              src={brand.logo}
              alt={`${brand.name} logo`}
              className="h-16 w-auto object-contain mx-auto filter grayscale hover:grayscale-0 transition-all duration-300"
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export const ClientBrands = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-brand-gray">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-brand-black leading-tight mb-4">
            Trusted by Brands That Believe in Us
          </h2>
          <p className="text-base md:text-lg text-brand-soft-black max-w-2xl mx-auto leading-relaxed">
            We've worked with bold, visionary businesses across industries — empowering their digital journey.
          </p>
        </motion.div>

        <AutoScrollBrands />
      </div>
    </section>
  );
};

