import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const testimonials = [
  {
    name: "Pankaj Chauhan",
    role: "Marketing Head, Himritva",
    avatar: "https://images.unsplash.com/photo-1567005197762-1dcee73e230d",
    content:
      "DigiWebMark completely transformed our online presence. From branding to campaigns, their attention to detail and performance focus was top-tier.",
    rating: 4.9,
  },
  {
    name: "Sarah Johnson",
    role: "CEO, SoWowGifts",
    avatar: "https://images.unsplash.com/photo-1567005197762-1dcee73e230d",
    content:
      "The team's creative approach to social media management has helped us build a strong community and increase our online sales significantly.",
    rating: 5.0,
  },
  {
    name: "Dr. Amit Patel",
    role: "Director, Noble IVF",
    avatar: "https://images.unsplash.com/photo-1567005197762-1dcee73e230d",
    content:
      "Their expertise in healthcare digital marketing has helped us reach more patients and establish trust in our services.",
    rating: 4.8,
  },
];

const RatingStars = ({ rating }) => (
  <div className="flex items-center gap-1">
    {[...Array(5)].map((_, i) => (
      <Star
        key={i}
        size={16}
        className={`${
          i < Math.floor(rating)
            ? "text-brand-orange fill-brand-orange"
            : "text-gray-300 fill-gray-300"
        }`}
      />
    ))}
    <span className="ml-2 text-sm font-medium">{rating}/5</span>
  </div>
);

export const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  return (
    <section className="py-16 bg-gradient-to-b from-brand-gray to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-brand-black mb-4">
            What Our Clients Say About DigiWebMark
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          <div className="relative h-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="relative h-full"
              >
                <Card className="bg-white p-8 shadow-lg rounded-2xl h-full flex flex-col justify-between">
                  <div className="flex items-start gap-4 mt-1">
                    <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0 border-2 border-brand-orange">
                      <img
                        className="w-full h-full object-cover"
                        alt={`${testimonials[currentIndex].name}'s avatar`}
                        src="https://images.unsplash.com/photo-1544212408-c711b7c19b92"
                      />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-xl">
                        {testimonials[currentIndex].name}
                      </h3>
                      <p className="text-brand-soft-black/80 text-sm">
                        {testimonials[currentIndex].role}
                      </p>
                      <RatingStars rating={testimonials[currentIndex].rating} />
                    </div>
                  </div>
                  {/* <p className="text-lg italic text-brand-soft-black leading-relaxed mt-4">
                    "{testimonials[currentIndex].content}"
                  </p> */}
                  <p className="text-lg italic text-brand-soft-black leading-relaxed mt-0">
                    "{testimonials[currentIndex].content}"
                  </p>

                  <div className="flex justify-center mt-4 gap-4">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={prevTestimonial}
                      className="rounded-full hover:bg-brand-orange hover:text-white"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={nextTestimonial}
                      className="rounded-full hover:bg-brand-orange hover:text-white"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </Card>
              </motion.div>
            </AnimatePresence>

            {/* <div className="flex justify-center mt-4 gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={prevTestimonial}
                className="rounded-full hover:bg-brand-orange hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={nextTestimonial}
                className="rounded-full hover:bg-brand-orange hover:text-white"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div> */}
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-2xl shadow-lg h-full flex flex-col justify-between"
          >
            <div>
              <h3 className="text-2xl font-heading font-semibold mb-6">
                Why Choose DigiWebMark?
              </h3>
              <p className="text-brand-soft-black leading-relaxed mb-8">
                At DigiWebMark, we take pride in delivering{" "}
                <strong>high-impact digital solutions</strong>. Our clients
                trust us for everything from{" "}
                <strong>brand identity design</strong> and
                <strong> social media strategy</strong> to{" "}
                <strong>SEO optimization</strong> and
                <strong> website development</strong>. With a focus on{" "}
                <strong>ROI</strong>,<strong> innovation</strong>, and{" "}
                <strong>performance</strong> — we turn marketing challenges into
                digital victories.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-white to-brand-gray p-6 rounded-xl text-center"
              >
                <h4 className="text-4xl font-bold text-brand-orange mb-2">
                  98%
                </h4>
                <p className="text-sm text-brand-soft-black font-medium">
                  Client Satisfaction
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="bg-gradient-to-br from-white to-brand-gray p-6 rounded-xl text-center"
              >
                <h4 className="text-4xl font-bold text-brand-orange mb-2">
                  100+
                </h4>
                <p className="text-sm text-brand-soft-black font-medium">
                  Projects Completed
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
