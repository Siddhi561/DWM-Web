import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Logo from "@/Logo/web-logo.png"; //local logo img
import {
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Youtube,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

const Footer = () => {
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  // const logoUrl =
  //   'https://storage.googleapis.com/hostinger-horizons-assets-prod/3cb53d63-c9bb-40a6-8723-562721090f95/45b26a78c9e0e07b9150aa38b80ee276.png';

  const logoUrl = Logo;

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (email && email.includes("@")) {
      localStorage.setItem("newsletter_email", email);
      toast({
        title: "Subscribed!",
        description: "Thanks for subscribing to our newsletter.",
      });
      setEmail("");
    } else {
      toast({
        title: "Error",
        description: "Please enter a valid email address.",
        variant: "destructive",
      });
    }
  };

  const socialLinks = [
    { icon: <Facebook size={20} />, href: "#", name: "Facebook" },
    { icon: <Twitter size={20} />, href: "#", name: "Twitter" },
    { icon: <Linkedin size={20} />, href: "#", name: "LinkedIn" },
    { icon: <Instagram size={20} />, href: "#", name: "Instagram" },
    { icon: <Youtube size={20} />, href: "#", name: "Youtube" },
  ];

  const footerLinks = [
    {
      title: "Company",
      links: [
        { name: "About Us", path: "/about" },
        { name: "Projects", path: "/projects" },
        { name: "Blog", path: "/blog" },
      ],
    },
    {
      title: "Services",
      links: [
        {
          name: "Website Optimization",
          path: "/services#website-optimization",
        },
        { name: "SEO", path: "/services#seo" },
        { name: "Social Media", path: "/services#social-media" },
        { name: "Paid Ads", path: "/services#paid-ads" },
      ],
    },
    {
      title: "Support",
      links: [
        { name: "Contact Us", path: "/contact" },
        { name: "Pricing", path: "/pricing" },
        { name: "FAQs", path: "/faq" },
      ],
    },
  ];

  return (
    <footer className="bg-brand-black text-brand-gray py-12 sm:py-16">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12">
          {/* Left Section */}
          <div className="md:flex-[0.5] space-y-10">
            <div>
              <Link to="/" className="inline-block mb-4">
                <img src={logoUrl} alt="DigiWebMark Logo" className="h-16" />
              </Link>
              <p className="text-sm text-gray-400 mb-4 max-w-sm">
                Your partner in achieving digital excellence. We provide
                innovative marketing solutions to grow your business.
              </p>
              <div className="flex space-x-3">
                {socialLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    aria-label={link.name}
                    className="text-gray-400 hover:text-brand-orange transition-colors duration-300"
                  >
                    {link.icon}
                  </a>
                ))}
              </div>
            </div>

            
            {/* Newsletter */} 
            
          <div className="max-w-sm w-full">
            <h5 className="font-heading text-lg font-semibold text-brand-white mb-2">
              Newsletter
            </h5>
            <p className="text-sm text-gray-400 mb-3">
              Stay updated with our latest news and offers.
            </p>
            <form
              onSubmit={handleNewsletterSubmit}
              className="flex flex-col sm:flex-row gap-3"
            >
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-brand-soft-black border-gray-700 text-white placeholder-gray-500 flex-grow"
                aria-label="Email for newsletter"
              />
              <Button
                type="submit"
                className="bg-brand-orange hover:bg-opacity-80 text-brand-white font-accent rounded-md whitespace-nowrap"
              >
                Subscribe
              </Button>
            </form>
          </div>
          </div>


          {/* Right Section */}
          <div className="md:flex-[0.5] w-full">
            <div className="flex justify-end gap-10">
              {footerLinks.map((section) => (
                <div key={section.title}>
                  <h5 className="font-heading text-lg font-semibold text-brand-white mb-4">
                    {section.title}
                  </h5>
                  <ul className="space-y-2">
                    {section.links.map((link) => (
                      <li key={link.name}>
                        <Link
                          to={link.path}
                          className="text-sm text-gray-400 hover:text-brand-orange transition-colors duration-300"
                        >
                          {link.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

       {/* Contact Info */}
<div className="border-t border-gray-700 pt-8 mt-12">
  <div className="flex flex-col items-start space-y-6 text-sm text-gray-400">
    <div className="flex items-center space-x-2">
      <Mail size={18} className="text-brand-orange" />
      <a
        href="mailto:customer@digiwebmark.com"
        className="hover:text-brand-orange break-words"
      >
        customer@digiwebmark.com
      </a>
    </div>
    <div className="flex items-center space-x-2">
      <Phone size={18} className="text-brand-orange" />
      <a href="tel:+919588101459" className="hover:text-brand-orange">
        +91 9588101459
      </a>
    </div>
    <div className="flex items-start space-x-2">
      <MapPin size={18} className="text-brand-orange mt-1" />
      <span className="text-gray-400 leading-snug">
        Qutab Institutional Area, Hauz Khas,
        <br />
        New Delhi, India – 110016
      </span>
    </div>
  </div>
</div>


        {/* Copyright */}
        <div className="text-center text-xs text-gray-500 mt-10 border-t border-gray-700 pt-8">
          &copy; {new Date().getFullYear()} DigiWebMark. All rights reserved.
          <p className="mt-1">Website by DigiWebMark</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
