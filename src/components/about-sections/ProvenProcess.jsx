
import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, PenTool, Layout, Code, CheckCircle, Rocket } from 'lucide-react';

const processSteps = [
  { icon: <MessageCircle className="w-8 h-8" />, title: 'Discuss', description: 'Initial consultation and requirement gathering' },
  { icon: <PenTool className="w-8 h-8" />, title: 'Planning', description: 'Strategy development and project roadmap' },
  { icon: <Layout className="w-8 h-8" />, title: 'Sketch', description: 'Design concepts and wireframing' },
  { icon: <Code className="w-8 h-8" />, title: 'Design', description: 'Visual design and UI/UX development' },
  { icon: <CheckCircle className="w-8 h-8" />, title: 'Development', description: 'Implementation and testing' },
  { icon: <Rocket className="w-8 h-8" />, title: 'Deliver', description: 'Launch and ongoing support' }
];

export const ProvenProcess = () => {
  return (
    <section className="py-16 bg-gradient-to-b from-white to-brand-gray">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-brand-black mb-4">
            Our Proven Process
          </h2>
          <p className="text-lg text-brand-soft-black max-w-3xl mx-auto">
            At DigiWebMark, we follow a structured and strategic approach to ensure seamless digital experiences for our clients. From concept to completion, our process ensures efficiency, creativity, and impactful results.
          </p>
        </motion.div>

        <div className="relative">
          {/* Desktop Timeline */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-brand-orange/20 via-brand-orange to-brand-orange/20 transform -translate-y-1/2" />
          
          <div className="grid md:grid-cols-6 gap-8 relative">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="relative mb-4">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="w-20 h-20 rounded-full bg-white shadow-lg flex items-center justify-center text-brand-orange border-2 border-brand-orange/20 group-hover:border-brand-orange transition-colors duration-300"
                  >
                    {step.icon}
                  </motion.div>
                  {index < processSteps.length - 1 && (
                    <div className="absolute top-1/2 left-full w-full h-0.5 bg-brand-orange/20 transform -translate-y-1/2 md:block hidden" />
                  )}
                </div>
                <h3 className="text-xl font-heading font-semibold text-brand-black mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-brand-soft-black">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
