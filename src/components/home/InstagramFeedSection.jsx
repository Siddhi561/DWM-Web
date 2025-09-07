
import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Instagram } from 'lucide-react';

const instagramPosts = [
  { id: 1, alt: 'Vibrant abstract digital art', caption: 'Exploring new digital frontiers! #DigitalArt #Innovation', likes: 120 },
  { id: 2, alt: 'Team collaborating in modern office', caption: 'Teamwork makes the dream work. #Collaboration #Marketing', likes: 250 },
  { id: 3, alt: 'Close up of code on a screen', caption: 'Crafting the future, one line of code at a time. #WebDev #Tech', likes: 180 },
  { id: 4, alt: 'Stylish social media graphic', caption: 'New campaign launch! Check out our latest work. #SocialMediaMarketing', likes: 300 },
  { id: 5, alt: 'Data analytics dashboard on a laptop', caption: 'Diving deep into data to drive results. #Analytics #Strategy', likes: 210 },
  { id: 6, alt: 'Creative branding moodboard', caption: 'Branding is more than just a logo. It’s an experience. #Branding #Design', likes: 150 },
];

const InstagramFeedSection = () => {
  return (
    <section className="py-16 md:py-24 bg-brand-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-brand-black mb-4">
            Get Inspired – What We’re Sharing on Instagram
          </h2>
          <p className="text-lg text-brand-soft-black max-w-2xl mx-auto">
            Follow us <a href="https://instagram.com/digiwebmark" target="_blank" rel="noopener noreferrer" className="text-brand-orange hover:underline font-semibold">@digiwebmark</a> to stay updated on tips, trends, and behind-the-scenes of our digital journey.
          </p>
        </div>

        <div className="relative">
          <div className="flex overflow-x-auto space-x-4 pb-4 scrollbar-thin scrollbar-thumb-brand-orange scrollbar-track-brand-gray">
            {instagramPosts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative flex-shrink-0 w-64 h-64 md:w-72 md:h-72 rounded-lg overflow-hidden shadow-lg"
              >
                <img  
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" 
                  alt={post.alt}
                 src="https://images.unsplash.com/photo-1675270714610-11a5cadcc7b3" />
                <a 
                  href="https://instagram.com/digiwebmark" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex flex-col justify-end p-4"
                >
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="text-white text-sm mb-1 truncate">{post.caption}</p>
                    <p className="text-white text-xs font-semibold">{post.likes} likes</p>
                  </div>
                </a>
              </motion.div>
            ))}
          </div>
           {/* Shadow overlays for scroll indication if needed */}
           <div className="absolute top-0 bottom-0 left-0 w-16 bg-gradient-to-r from-brand-white to-transparent pointer-events-none md:hidden"></div>
           <div className="absolute top-0 bottom-0 right-0 w-16 bg-gradient-to-l from-brand-white to-transparent pointer-events-none md:hidden"></div>
        </div>

        <div className="text-center mt-12 md:mt-16">
          <Button
            size="lg"
            className="bg-brand-orange hover:bg-opacity-90 text-brand-white font-accent rounded-lg text-lg px-8 py-3 shadow-md transition-transform hover:scale-105"
            onClick={() => window.open('https://instagram.com/digiwebmark', '_blank')}
          >
            <Instagram size={20} className="mr-2" />
            Follow Us on Instagram
          </Button>
        </div>
      </div>
    </section>
  );
};

export default InstagramFeedSection;
  