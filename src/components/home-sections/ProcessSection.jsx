
import React from 'react';
import { motion } from 'framer-motion';
import { 
  MessageCircle, 
  ClipboardList, 
  Pencil, 
  Palette, 
  Code, 
  Rocket 
} from 'lucide-react';

const processSteps = [
  {
    icon: <MessageCircle className="w-8 h-8" />,
    title: 'Discuss',
    description: 'Understanding your goals and requirements'
  },
  {
    icon: <ClipboardList className="w-8 h-8" />,
    title: 'Planning',
    description: 'Creating a strategic roadmap'
  },
  {
    icon: <Pencil className="w-8 h-8" />,
    title: 'Sketch',
    description: 'Drafting initial concepts and wireframes'
  },
  {
    icon: <Palette className="w-8 h-8" />,
    title: 'Design',
    description: 'Crafting beautiful, functional interfaces'
  },
  {
    icon: <Code className="w-8 h-8" />,
    title: 'Development',
    description: 'Building with cutting-edge technology'
  },
  {
    icon: <Rocket className="w-8 h-8" />,
    title: 'Deliver',
    description: 'Launching and optimizing for success'
  }
];

export const ProcessSection = () => {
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {processSteps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                <div className="flex items-center mb-4">
                  <div className="w-16 h-16 rounded-full bg-brand-gray flex items-center justify-center mr-4 group-hover:bg-brand-orange/10 transition-colors">
                    <div className="text-brand-orange">
                      {step.icon}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-heading font-semibold text-brand-black">
                      {step.title}
                    </h3>
                    <p className="text-sm text-brand-soft-black">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
              {index < processSteps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 right-0 w-8 h-px bg-gradient-to-r from-brand-orange to-transparent transform translate-x-4" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
