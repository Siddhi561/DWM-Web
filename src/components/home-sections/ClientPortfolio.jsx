
// import React from 'react';
// import { motion } from 'framer-motion';
// import { Button } from '@/components/ui/button';
// import { Instagram } from 'lucide-react';

// // Import images
// import h1 from '@/Assets/himritva/h1.png';
// import h2 from '@/Assets/himritva/h2.png';
// import h3 from '@/Assets/himritva/h3.png';

// import s1 from '@/Assets/sowowgifts/s1.png';
// import s2 from '@/Assets/sowowgifts/s2.png';
// import s3 from '@/Assets/sowowgifts/s3.png';

// import l1 from '@/Assets/letstalkmusic/l1.png';
// import l2 from '@/Assets/letstalkmusic/l2.png';
// import l3 from '@/Assets/letstalkmusic/l3.png';

// const clientFeeds = [
//   {
//     name: 'Himritva',
//     handle: '@himritva',
//     description: 'Wellness & Tradition',
//     link: 'https://www.instagram.com/himritva/',
//     posts: [
//       { image: h1, caption: 'Embracing wellness through tradition' },
//       { image: h2, caption: 'Natural healing practices' },
//       { image: h3, caption: 'Holistic wellness solutions' },
//     ],
//   },
//   {
//     name: 'SoWowGifts',
//     handle: '@sowowgifts',
//     description: 'Creative Gift Solutions',
//     link: 'https://www.instagram.com/sowowgifts/',
//     posts: [
//       { image: s1, caption: 'Unique gift ideas' },
//       { image: s2, caption: 'Personalized presents' },
//       { image: s3, caption: 'Special occasion gifts' },
//     ],
//   },
//   {
//     name: "Let's Talk Music",
//     handle: '@letstalkmusic_official',
//     description: 'Music & Entertainment',
//     link: 'https://www.instagram.com/letstalkmusic_official/',
//     posts: [
//       { image: l1, caption: 'Behind the music' },
//       { image: l2, caption: 'Artist spotlights' },
//       { image: l3, caption: 'Music industry insights' },
//     ],
//   },
// ];

// export const ClientPortfolio = () => {
//   return (
//     <section className="py-16 bg-white">
//       <div className="container mx-auto px-4">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="text-center mb-12"
//         >
//           <h2 className="text-3xl md:text-4xl font-bold font-heading text-brand-black mb-4">
//             Social Media in Action – Client Feeds We Manage
//           </h2>
//           <p className="text-lg text-brand-soft-black max-w-3xl mx-auto mb-12">
//             Explore how we help our clients shine on social media with engaging content and strategic management.
//           </p>
//         </motion.div>

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//           {clientFeeds.map((client, clientIndex) => (
//             <motion.div
//               key={client.handle}
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.5, delay: clientIndex * 0.1 }}
//               className="bg-white rounded-xl shadow-lg overflow-hidden"
//             >
//               <div className="p-4 border-b">
//                 <h3 className="font-heading font-semibold text-xl mb-1">{client.name}</h3>
//                 <p className="text-brand-soft-black text-sm">{client.description}</p>
//                 <p className="text-brand-orange text-sm">{client.handle}</p>
//               </div>

//               <div className="grid grid-cols-3 gap-1 p-1">
//                 {client.posts.map((post, postIndex) => (
//                   <div key={postIndex} className="aspect-square relative group overflow-hidden">
//                     <img
//                       src={post.image}
//                       alt={`${client.name} - ${post.caption}`}
//                       className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
//                     />
//                     <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
//                       <p className="text-white text-xs text-center p-2">{post.caption}</p>
//                     </div>
//                   </div>
//                 ))}
//               </div>

//               <div className="p-4">
//                 <Button
//                   asChild
//                   variant="outline"
//                   className="w-full border-brand-orange text-brand-orange hover:bg-brand-orange hover:text-white"
//                 >
//                   <a
//                     href={client.link}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="flex items-center justify-center gap-2"
//                   >
//                     <Instagram size={18} />
//                     Visit {client.handle}
//                   </a>
//                 </Button>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

import React from 'react';
import Slider from 'react-slick';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Instagram } from 'lucide-react';

// Import images
import h1 from '@/Assets/himritva/h1.png';
import h2 from '@/Assets/himritva/h2.png';
import h3 from '@/Assets/himritva/h3.png';

import s1 from '@/Assets/sowowgifts/s1.png';
import s2 from '@/Assets/sowowgifts/s2.png';
import s3 from '@/Assets/sowowgifts/s3.png';

import l1 from '@/Assets/letstalkmusic/l1.png';
import l2 from '@/Assets/letstalkmusic/l2.png';
import l3 from '@/Assets/letstalkmusic/l3.png';

const clientFeeds = [
  {
    name: 'Himritva',
    handle: '@himritva',
    description: 'Wellness & Tradition',
    link: 'https://www.instagram.com/himritva/',
    posts: [
      { image: h1, caption: 'Embracing wellness through tradition' },
      { image: h2, caption: 'Natural healing practices' },
      { image: h3, caption: 'Holistic wellness solutions' },
    ],
  },
  {
    name: 'SoWowGifts',
    handle: '@sowowgifts',
    description: 'Creative Gift Solutions',
    link: 'https://www.instagram.com/sowowgifts/',
    posts: [
      { image: s1, caption: 'Unique gift ideas' },
      { image: s2, caption: 'Personalized presents' },
      { image: s3, caption: 'Special occasion gifts' },
    ],
  },
  {
    name: "Let's Talk Music",
    handle: '@letstalkmusic_official',
    description: 'Music & Entertainment',
    link: 'https://www.instagram.com/letstalkmusic_official/',
    posts: [
      { image: l1, caption: 'Behind the music' },
      { image: l2, caption: 'Artist spotlights' },
      { image: l3, caption: 'Music industry insights' },
    ],
  },
];

export const ClientPortfolio = () => {
  const settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 768, // mobile
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 1024, // tablet
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 3000, // desktop
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
    ],
  };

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
            Social Media in Action – Client Feeds We Manage
          </h2>
          <p className="text-lg text-brand-soft-black max-w-3xl mx-auto mb-12">
            Explore how we help our clients shine on social media with engaging content and strategic management.
          </p>
        </motion.div>

        {/* Responsive slider */}
        <Slider {...settings}>
          {clientFeeds.map((client, clientIndex) => (
            <motion.div
              key={client.handle}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: clientIndex * 0.1 }}
              className="px-2"
            >
              <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="p-4 border-b">
                  <h3 className="font-heading font-semibold text-xl mb-1">{client.name}</h3>
                  <p className="text-brand-soft-black text-sm">{client.description}</p>
                  <p className="text-brand-orange text-sm">{client.handle}</p>
                </div>

                <div className="grid grid-cols-3 gap-1 p-1">
                  {client.posts.map((post, postIndex) => (
                    <div key={postIndex} className="aspect-square relative group overflow-hidden">
                      <img
                        src={post.image}
                        alt={`${client.name} - ${post.caption}`}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <p className="text-white text-xs text-center p-2">{post.caption}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-4">
                  <Button
                    asChild
                    variant="outline"
                    className="w-full border-brand-orange text-brand-orange hover:bg-brand-orange hover:text-white"
                  >
                    <a
                      href={client.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2"
                    >
                      <Instagram size={18} />
                      Visit {client.handle}
                    </a>
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

