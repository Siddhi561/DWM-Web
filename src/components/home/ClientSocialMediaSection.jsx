import React from "react";
import { motion } from "framer-motion";

const clientFeeds = [
  {
    clientName: "Himritva",
    clientHandle: "@himritva",
    description: "Wellness & Tradition",
    posts: [
      { id: 'h1', alt: 'Himritva product shot in natural setting' },
      { id: 'h2', alt: 'Lifestyle image featuring Himritva product' },
      { id: 'h3', alt: 'Customer testimonial for Himritva' },
    ]
  },
  {
    clientName: "SoWowGifts",
    clientHandle: "@sowowgifts",
    description: "Unique Gifting Solutions",
    posts: [
      { id: 's1', alt: 'Colorful array of SoWowGifts products' },
      { id: 's2', alt: 'Unboxing video still of a SoWowGifts item' },
      { id: 's3', alt: 'Happy customer with a SoWowGifts package' },
    ]
  },
  {
    clientName: "NeoSmile Clinics",
    clientHandle: "@neosmileclinics",
    description: "Modern Dental Care",
    posts: [
      { id: 'n1', alt: 'Bright interior of NeoSmile Clinic' },
      { id: 'n2', alt: 'Dentist consulting with a patient at NeoSmile' },
      { id: 'n3', alt: 'Before and after smile transformation by NeoSmile' },
    ]
  },
];



const ClientSocialMediaSection = () => {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-brand-black mb-4">
            Social Media in Action – Client Feeds We Manage
          </h2>
          <p className="text-lg text-brand-soft-black max-w-2xl mx-auto">
            Take a peek at the engaging content and vibrant communities we've
            helped build for our clients.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {clientFeeds.map((feed, feedIndex) => (
            <motion.div
              key={feed.clientHandle}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: feedIndex * 0.15 }}
              className="bg-brand-gray p-6 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300"
            >
              <div className="mb-4 text-center">
                <h3 className="text-xl font-semibold font-heading text-brand-black">
                  {feed.clientName}
                </h3>
                <p className="text-sm text-brand-orange">{feed.clientHandle}</p>
                <p className="text-xs text-brand-soft-black mt-1">
                  {feed.description}
                </p>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {feed.posts.map((post) => (
                  <div
                    key={post.id}
                    className="aspect-square rounded-md overflow-hidden group relative border-2 border-brand-orange/50 hover:border-brand-orange transition-colors"
                  >
                    <img  
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" 
                      alt={post.alt}
                     src="https://images.unsplash.com/photo-1675023112817-52b789fd2ef0" />
                  

                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-opacity duration-300"></div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientSocialMediaSection;
