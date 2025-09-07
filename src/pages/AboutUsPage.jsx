
import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, Target, Lightbulb, ShieldCheck } from 'lucide-react';

const teamMembers = [
  { name: 'Alice Johnson', role: 'CEO & Founder', bio: 'Alice is a visionary leader with over 15 years of experience in digital marketing, passionate about helping businesses succeed online.', imageText: "Professional headshot of Alice Johnson" },
  { name: 'Bob Williams', role: 'Head of SEO', bio: 'Bob is an SEO guru, constantly exploring new strategies to keep our clients ahead of search engine algorithms.', imageText: "Professional headshot of Bob Williams" },
  { name: 'Carol Davis', role: 'Social Media Director', bio: 'Carol crafts engaging social media campaigns that build communities and drive brand loyalty.', imageText: "Professional headshot of Carol Davis" },
  { name: 'David Miller', role: 'Lead PPC Strategist', bio: 'David excels at creating high-ROI paid advertising campaigns that deliver measurable results.', imageText: "Professional headshot of David Miller" },
];

const usps = [
  { icon: <Target size={32} className="text-brand-orange" />, title: "Results-Driven", description: "We focus on delivering measurable results that align with your business objectives." },
  { icon: <Lightbulb size={32} className="text-brand-orange" />, title: "Innovative Strategies", description: "Our team stays ahead of industry trends to provide cutting-edge solutions." },
  { icon: <Users size={32} className="text-brand-orange" />, title: "Client-Centric Approach", description: "Your success is our priority. We work closely with you to understand your unique needs." },
  { icon: <ShieldCheck size={32} className="text-brand-orange" />, title: "Transparent Reporting", description: "We believe in full transparency, providing clear and detailed reports on campaign performance." },
];

const AboutUsPage = () => {
  return (
    <div className="container mx-auto px-4 py-8 space-y-16 md:space-y-24">

      {/* {About Section including mission and vision} */}
      <section className="max-w-7xl mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-5xl font-bold font-heading text-brand-black mb-6 text-center">
              About Us
            </h2>
            <p className="text-lg text-brand-soft-black max-w-2xl mx-auto text-center mb-10">
            We are a passionate team of digital marketing experts dedicated to helping businesses thrive in the online world through innovative strategies and measurable results.
            </p>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left - Story and Timeline */}
          <div>
            {/* <p className="text-brand-green font-semibold mb-2">Our Story</p> */}

            <h4 className="text-3xl md:text-2xl font-bold font-heading text-brand-black mb-6">Our Organize Process</h4>

            <div className="border-l-4 border-brand-green pl-6 space-y-8">
              {[
                { year: "Discuss", text: "We begin with a conversation to understand your goals, challenges, and target audience — setting the foundation for a successful strategy." },
                { year: "Planning", text: "With a clear understanding of your needs, we create a customized plan that aligns with your vision. Think of it as your digital roadmap — clear, focused, and results-driven." },
                { year: "Design", text: "We transform ideas into visually compelling and user-focused designs that resonate with your audience and strengthen your brand identity." },
                { year: "Development", text: "With a seamless blend of creativity and technology, we bring your vision to life across web platforms, ensuring performance and responsiveness." },
                { year: "Deliver", text: "We launch your project with care and precision. And even after it’s live, we’re here to support you and make sure everything runs smoothly." },
              ].map((item, index) => (
                <div key={index} className="relative">
                  <div className="absolute -left-[2.1rem] top-1 w-4 h-4 rounded-full bg-brand-green border-2 border-white shadow bg-primary" />
                  <h4 className="font-bold text-brand-black">{item.year}</h4>
                  <p className="text-sm text-brand-soft-black">{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Image and Mission/Vision */}
          <div className="space-y-8">
            <div className="rounded-xl overflow-hidden shadow-lg">
              <img
                src="/public/images/about-us/about-banner.png"
                alt="Campus"
                className="w-full h-64 object-cover object-top"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow p-6 border-l-4 border-brand-green">
                <h4 className="text-lg font-semibold text-brand-black mb-2">Our Mission</h4>
                <p className="text-sm text-brand-soft-black">
                To empower businesses of all sizes with effective, data-driven digital marketing solutions that foster growth, enhance brand visibility, and create lasting impact in an ever-evolving digital landscape.
                </p>
              </div>
              <div className="bg-white rounded-lg shadow p-6 border-l-4 border-brand-green">
                <h4 className="text-lg font-semibold text-brand-black mb-2">Our Vision</h4>
                <p className="text-sm text-brand-soft-black">
                To be the leading digital marketing partner recognized for innovation, integrity, and an unwavering commitment to client success, shaping the future of digital engagement.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* USPs Section */}
      <section className="bg-brand-gray py-16 rounded-xl">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-center text-brand-black mb-12">Why Choose Us?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {usps.map((usp, index) => (
              <motion.div
                key={usp.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center p-6 bg-white rounded-lg shadow-lg"
              >
                <div className="flex justify-center mb-4">{usp.icon}</div>
                <h3 className="text-xl font-heading font-semibold text-brand-black mb-2">{usp.title}</h3>
                <p className="text-sm text-brand-soft-black">{usp.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUsPage;
  