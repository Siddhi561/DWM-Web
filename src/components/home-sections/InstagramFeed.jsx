
import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Instagram } from 'lucide-react';

const instagramPosts = [
  {
    id: 1,
    imageUrl: "https://images.unsplash.com/photo-1567005197762-1dcee73e230d",
    caption: "Transforming digital presence with innovative strategies #DigitalMarketing",
    likes: 234
  },
  {
    id: 2,
    imageUrl: "https://images.unsplash.com/photo-1567005197762-1dcee73e230d",
    caption: "Behind the scenes of our latest branding project #BrandDesign",
    likes: 189
  },
  {
    id: 3,
    imageUrl: "https://images.unsplash.com/photo-1567005197762-1dcee73e230d",
    caption: "Creating engaging social media content that converts #SocialMedia",
    likes: 312
  },
  {
    id: 4,
    imageUrl: "https://images.unsplash.com/photo-1567005197762-1dcee73e230d",
    caption: "Web development trends for 2024 #WebDev",
    likes: 276
  }
];

export const InstagramFeed = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-brand-black mb-4">
            Get Inspired – What We're Sharing on Instagram
          </h2>
          <p className="text-lg text-brand-soft-black mb-8">
            Follow us @digiwebmark to stay updated on tips, trends, and behind-the-scenes of our digital journey.
          </p>
        </motion.div>

        <div className="overflow-x-auto scrollbar-hide pb-6 mb-8">
          <div className="flex gap-6 md:grid md:grid-cols-2 lg:grid-cols-4">
            {instagramPosts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative group w-[280px] md:w-full flex-shrink-0"
              >
                <div className="relative overflow-hidden rounded-xl aspect-square">
                  <img 
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    alt={post.caption}
                    src="https://images.unsplash.com/photo-1675023112817-52b789fd2ef0" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-sm line-clamp-2">{post.caption}</p>
                    <p className="text-sm mt-2">❤️ {post.likes} likes</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <Button
            asChild
            size="lg"
            className="bg-brand-orange hover:bg-opacity-90 text-white font-accent px-8 py-6 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <a
              href="https://instagram.com/digiwebmark"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <Instagram size={24} />
              Visit @digiwebmark
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};
