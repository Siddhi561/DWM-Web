import React from "react";
import { Link } from "react-router-dom";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

//imported images
import SC from "@/assets/projects/proj-1/SW (1).png";
import BC from "@/assets/projects/proj-2/B (5).png";
import FC from "@/assets/projects/proj-3/F1 (1).png";
import LC from "@/assets/projects/proj-6/l (3).png";

const projectsData = [
  {
    id: "project-1",
    title: "SoWowGifts",
    category: "e-Commerce, Social Media Marketing & Advertisement",
    thumbnailText: "Custom gift products showcase with analytics overlay",
    shortDesc:
      "Boosted organic traffic by 120%, tripled Instagram followers, and achieved 4.5x ROAS for seasonal campaigns.",
    image: SC,
  },
  {
    id: "project-2",
    title: "BioSter",
    category: "Amazon Ads, E-Commerce Marketing & PPC",
    thumbnailText:
      "Sterilization products with Amazon shopping cart illustration",
    shortDesc:
      "Redesigned e-commerce store, doubled Amazon sales, and achieved 4.2x ROAS through SEO and PPC campaigns.",
    image: BC,
  },
  {
    id: "project-3",
    title: "FlairJunkie",
    category: "Media Production, e-Commerce Ads & Social Media Marketing",
    thumbnailText: "Fashion lifestyle shoot with bold streetwear visuals",
    shortDesc:
      "Tripled Instagram followers, boosted conversions by 70%, and generated viral reels with 50k+ organic views.",
    image: FC,
  },
  {
    id: "project-4",
    title: "Amorvet",
    category: "SEO, Meta Ads & Lead Generation",
    thumbnailText: "Global animal health supplements with digital growth graph",
    shortDesc:
      "Increased qualified international leads by 250%, improved SEO rankings, and reduced CPL by 35% with Meta Ads.",
  },
  {
    id: "project-5",
    title: "NeoSmile",
    category: "Social Media Marketing, SEO, Meta Ads & Web Development",
    thumbnailText: "Modern dental clinic interface with patient booking system",
    shortDesc:
      "Doubled local organic traffic, boosted bookings by 3.5x, and increased social engagement with educational content.",
  },
  {
    id: "project-6",
    title: "LetsTalkMusic",
    category: "Social Media Marketing, SEO & Web Development",
    thumbnailText:
      "Music community platform with artist spotlights and event promos",
    shortDesc:
      "Increased website traffic by 200%, ranked on page one for industry keywords, and grew a loyal Instagram community.",
    image: LC,
  },
];

const ProjectsPage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl md:text-5xl font-bold font-heading text-brand-black mb-4 text-center">
          Our Success Stories
        </h1>
        <p className="text-lg text-brand-soft-black mb-12 text-center max-w-2xl mx-auto">
          Discover how we've helped businesses like yours achieve remarkable
          results through strategic digital marketing.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projectsData.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Card className="h-full flex flex-col overflow-hidden hover:shadow-2xl transition-shadow duration-300 border-transparent hover:border-brand-orange bg-white">
              <div className="w-full h-[200px] overflow-hidden">
                <img
                  className="w-full h-full object-cover rounded-lg"
                  alt={project.title + " thumbnail"}
                  src={project.image}
                />
              </div>
              <CardHeader>
                <CardTitle className="text-brand-black hover:text-brand-orange transition-colors">
                  <Link to={`/projects/${project.id}`}>{project.title}</Link>
                </CardTitle>
                <CardDescription className="text-brand-orange font-medium">
                  {project.category}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-brand-soft-black text-sm">
                  {project.shortDesc}
                </p>
              </CardContent>
              <CardFooter>
                <Button
                  asChild
                  variant="link"
                  className="text-brand-orange font-accent p-0 hover:underline"
                >
                  <Link to={`/projects/${project.id}`}>
                    View Case Study <ArrowRight size={16} className="ml-1" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ProjectsPage;
