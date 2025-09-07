
import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const faqs = [
  {
    question: "What services does DigiWebMark offer?",
    answer: "We specialize in digital branding, website development, SEO, and paid advertising to grow businesses online."
  },
  {
    question: "How long does it take to design and launch a website?",
    answer: "Most websites take 2–4 weeks depending on scope and content readiness."
  },
  {
    question: "Do you offer custom branding packages?",
    answer: "Yes, we tailor every brand kit — including logo, color palette, fonts, and brand voice — to your industry and audience."
  },
  {
    question: "Is DigiWebMark suitable for startups and small businesses?",
    answer: "Absolutely! We have flexible packages built for growing businesses that need cost-effective digital growth."
  },
  {
    question: "Do you manage social media campaigns?",
    answer: "Yes, we plan, design, schedule, and optimize campaigns for platforms like Instagram, Facebook, and LinkedIn."
  },
  {
    question: "Can you improve my Google rankings?",
    answer: "Through our proven SEO strategies (on-page, off-page, and technical), we help increase visibility and rankings."
  },
  {
    question: "What's included in your e-commerce solutions?",
    answer: "From product listing to checkout and analytics, we build full-scale stores using Shopify, WooCommerce, or custom stacks."
  },
  {
    question: "Do you offer performance marketing?",
    answer: "Yes, we run conversion-driven ads on Google, Meta, and YouTube with measurable ROI tracking."
  },
  {
    question: "Can I get a free consultation?",
    answer: "Definitely! Click \"Get a Free Quote\" and we'll set up a consultation tailored to your needs."
  },
  {
    question: "Why choose DigiWebMark over other agencies?",
    answer: "We combine creativity, data, and strategy — delivering solutions that are modern, scalable, and results-oriented."
  }
];

const blogPosts = [
  {
    title: "Why Your Brand Needs a Digital Identity in 2025",
    excerpt: "Discover why having a strong digital presence is no longer optional and how to build one that stands out.",
    image: "https://images.unsplash.com/photo-1567005197762-1dcee73e230d",
    slug: "digital-identity-2025"
  },
  {
    title: "Top 5 Website Mistakes Businesses Still Make",
    excerpt: "Learn about common website pitfalls and how to avoid them to improve your online presence.",
    image: "https://images.unsplash.com/photo-1567005197762-1dcee73e230d",
    slug: "website-mistakes"
  },
  {
    title: "Paid Ads vs. SEO – What Drives Better ROI?",
    excerpt: "A detailed comparison of paid advertising and organic SEO strategies for maximum return on investment.",
    image: "https://images.unsplash.com/photo-1567005197762-1dcee73e230d",
    slug: "paid-ads-vs-seo"
  },
  {
    title: "The Future of Social Media Marketing (2025 Trends)",
    excerpt: "Stay ahead of the curve with these emerging social media marketing trends and strategies.",
    image: "https://images.unsplash.com/photo-1567005197762-1dcee73e230d",
    slug: "social-media-trends-2025"
  }
];

export const FAQAndBlog = () => {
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
            Your Questions, Answered — and Insights That Help You Grow
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* FAQ Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-xl p-6 shadow-lg"
          >
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left font-heading">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-brand-soft-black">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>

          {/* Blog Section */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold font-heading mb-6">
              From Strategy to Success – Latest from Our Blog
            </h3>
            <div className="grid gap-6">
              {blogPosts.map((post, index) => (
                <motion.div
                  key={post.slug}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                    <CardContent className="p-0">
                      <div className="flex items-center gap-4">
                        <div className="w-24 h-24 flex-shrink-0">
                          <img 
                            className="w-full h-full object-cover"
                            alt={post.title}
                            src="https://images.unsplash.com/photo-1675023112817-52b789fd2ef0" 
                          />
                        </div>
                        <div className="py-4 pr-4">
                          <h4 className="font-heading font-semibold text-lg mb-2">
                            {post.title}
                          </h4>
                          <p className="text-brand-soft-black/80 text-sm mb-3 line-clamp-2">
                            {post.excerpt}
                          </p>
                          <Link
                            to={`/blog/${post.slug}`}
                            className="text-brand-orange font-medium text-sm inline-flex items-center hover:underline"
                          >
                            Read More <ArrowRight className="ml-1 h-4 w-4" />
                          </Link>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
