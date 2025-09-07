
import React from 'react';
import { motion } from 'framer-motion';

const clients = [
  { name: "Himritva" },
  { name: "SoWowGifts" },
  { name: "BioSter" },
  { name: "Amorvet" },
  { name: "Noble IVF" },
  { name: "Let's Talk Music" },
  { name: "NeoSmile Clinics" },
  { name: "Fudge Bunny" },
  { name: "Flair Junkie" },
];

const TrustedBySection = () => {
  return (
    <section className="py-16 md:py-24 bg-brand-gray">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-brand-black mb-4">
            Companies That Trust DigiWebMark
          </h2>
          <p className="text-lg text-brand-soft-black max-w-3xl mx-auto">
            We’ve had the privilege of working with these innovative businesses across industries — helping them grow their brand and digital presence.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8 items-center">
          {clients.map((client, index) => (
            <motion.div
              key={client.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="group flex justify-center items-center p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <span className="text-xl font-semibold text-brand-soft-black group-hover:text-brand-orange transition-colors duration-300 text-center">
                {client.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustedBySection;
  