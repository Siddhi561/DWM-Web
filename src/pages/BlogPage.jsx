
// import React from 'react';
// import { Link } from 'react-router-dom';
// import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { ArrowRight, CalendarDays, UserCircle } from 'lucide-react';
// import { motion } from 'framer-motion';

// const blogPosts = [
//   { id: 'seo-trends-2025', title: 'Top SEO Trends to Watch in 2025', date: 'May 1, 2025', author: 'Jane Doe', category: 'SEO', excerpt: 'Stay ahead of the curve with these emerging SEO trends that will shape digital marketing in the coming year.', imageText: "Abstract network connections" },
//   { id: 'social-media-engagement', title: 'Unlocking Social Media Engagement: A Practical Guide', date: 'April 15, 2025', author: 'John Smith', category: 'Social Media', excerpt: 'Discover proven strategies to boost your social media engagement and build a loyal online community.', imageText: "Smartphone with social media icons" },
//   { id: 'ppc-roi-maximization', title: 'Maximizing Your PPC ROI: Tips from the Experts', date: 'March 28, 2025', author: 'Alice Brown', category: 'Paid Ads', excerpt: 'Learn how to optimize your pay-per-click campaigns for maximum return on investment with these expert tips.', imageText: "Graph showing increasing ROI" },
//   { id: 'content-is-king', title: 'Why Content is Still King in Digital Marketing', date: 'March 10, 2025', author: 'Robert Green', category: 'Content Marketing', excerpt: 'Explore the enduring importance of high-quality content and how it drives success in the digital age.', imageText: "Person writing on a laptop" },
//   { id: 'email-marketing-secrets', title: 'Email Marketing Secrets for Higher Conversions', date: 'February 20, 2025', author: 'Emily White', category: 'Email Marketing', excerpt: 'Unlock the power of email marketing with these actionable strategies to improve open rates and conversions.', imageText: "Email inbox on a screen" },
//   { id: 'website-ux-importance', title: 'The Critical Role of UX in Website Success', date: 'February 5, 2025', author: 'Michael Black', category: 'Web Design', excerpt: 'Understand why user experience (UX) is paramount for your website and how to improve it effectively.', imageText: "User navigating a website interface" },
// ];

// const BlogPage = () => {
//   return (
//     <div className="container mx-auto px-4 py-8">
//       <motion.div
//         initial={{ opacity: 0, y: -20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.5 }}
//         className="text-center mb-12"
//       >
//         <h1 className="text-4xl md:text-5xl font-bold font-heading text-brand-black mb-4">DigiWebMark Insights</h1>
//         <p className="text-lg text-brand-soft-black max-w-2xl mx-auto">
//           Stay updated with the latest trends, tips, and strategies in digital marketing from our expert team.
//         </p>
//       </motion.div>

//       <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//         {blogPosts.map((post, index) => (
//           <motion.div
//             key={post.id}
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5, delay: index * 0.1 }}
//           >
//             <Card className="h-full flex flex-col overflow-hidden hover:shadow-2xl transition-shadow duration-300 border-transparent hover:border-brand-orange bg-white">
//               <div className="aspect-video bg-brand-gray">
//                 <img  class="w-full h-full object-cover" alt={post.title} src="https://images.unsplash.com/photo-1675270714610-11a5cadcc7b3" />
//               </div>
//               <CardHeader>
//                 <CardDescription className="text-sm text-brand-orange font-medium">{post.category.toUpperCase()}</CardDescription>
//                 <CardTitle className="text-xl text-brand-black hover:text-brand-orange transition-colors">
//                   <Link to={`/blog/${post.id}`}>{post.title}</Link>
//                 </CardTitle>
//               </CardHeader>
//               <CardContent className="flex-grow">
//                 <p className="text-brand-soft-black text-sm mb-4">{post.excerpt}</p>
//                 <div className="flex items-center text-xs text-gray-500 space-x-4">
//                   <span className="flex items-center"><CalendarDays size={14} className="mr-1" /> {post.date}</span>
//                   <span className="flex items-center"><UserCircle size={14} className="mr-1" /> {post.author}</span>
//                 </div>
//               </CardContent>
//               <CardFooter>
//                 <Button asChild variant="link" className="text-brand-orange font-accent p-0 hover:underline">
//                   <Link to={`/blog/${post.id}`}>
//                     Read More <ArrowRight size={16} className="ml-1" />
//                   </Link>
//                 </Button>
//               </CardFooter>
//             </Card>
//           </motion.div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default BlogPage;
  
import React from "react";
import { Link } from "react-router-dom";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, CalendarDays, UserCircle } from "lucide-react";
import { motion } from "framer-motion";

// Import images from assets folder
import socialMediaImg from "@/assets/blogs/social-media-guide.png";
import emailMarketingImg from "@/assets/blogs/email-marketing-secrets.png";
import seoTrendsImg from "@/assets/blogs/seo-trends-2025.png";
import ppcRoiImg from "@/assets/blogs/ppc-roi-tips.png";
import websiteUxImg from "@/assets/blogs/website-ux-role.png";
import contentKingImg from "@/assets/blogs/king.png";

const blogPosts = [
  {
    id: "seo-trends-2025",
    title: "Top SEO Trends to Watch in 2025",
    date: "May 1, 2025",
    author: "Jane Doe",
    category: "SEO",
    excerpt:
      "Stay ahead of the curve with these emerging SEO trends that will shape digital marketing in the coming year.",
    image: seoTrendsImg,
  },
  {
    id: "social-media-engagement",
    title: "Unlocking Social Media Engagement: A Practical Guide",
    date: "April 15, 2025",
    author: "John Smith",
    category: "Social Media",
    excerpt:
      "Discover proven strategies to boost your social media engagement and build a loyal online community.",
    image:  socialMediaImg,
  },
  {
    id: "ppc-roi-maximization",
    title: "Maximizing Your PPC ROI: Tips from the Experts",
    date: "March 28, 2025",
    author: "Alice Brown",
    category: "Paid Ads",
    excerpt:
      "Learn how to optimize your pay-per-click campaigns for maximum return on investment with these expert tips.",
    image: ppcRoiImg,
  },
  {
    id: "content-is-king",
    title: "Why Content is Still King in Digital Marketing",
    date: "March 10, 2025",
    author: "Robert Green",
    category: "Content Marketing",
    excerpt:
      "Explore the enduring importance of high-quality content and how it drives success in the digital age.",
    image: contentKingImg,
  },
  {
    id: "email-marketing-secrets",
    title: "Email Marketing Secrets for Higher Conversions",
    date: "February 20, 2025",
    author: "Emily White",
    category: "Email Marketing",
    excerpt:
      "Unlock the power of email marketing with these actionable strategies to improve open rates and conversions.",
    image: emailMarketingImg,
  },
  {
    id: "website-ux-importance",
    title: "The Critical Role of UX in Website Success",
    date: "February 5, 2025",
    author: "Michael Black",
    category: "Web Design",
    excerpt:
      "Understand why user experience (UX) is paramount for your website and how to improve it effectively.",
    image: websiteUxImg,
  },
];

const BlogPage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl md:text-5xl font-bold font-heading text-brand-black mb-4">
          DigiWebMark Insights
        </h1>
        <p className="text-lg text-brand-soft-black max-w-2xl mx-auto">
          Stay updated with the latest trends, tips, and strategies in digital
          marketing from our expert team.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogPosts.map((post, index) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Card className="h-full flex flex-col overflow-hidden hover:shadow-2xl transition-shadow duration-300 border-transparent hover:border-brand-orange bg-white">
              <div className="aspect-video bg-brand-gray">
                {/* ✅ use className and dynamic image */}
                <img
                  className="w-full h-full object-cover"
                  alt={post.title}
                  src={post.image}
                />
              </div>
              <CardHeader>
                <CardDescription className="text-sm text-brand-orange font-medium">
                  {post.category.toUpperCase()}
                </CardDescription>
                <CardTitle className="text-xl text-brand-black hover:text-brand-orange transition-colors">
                  <Link to={`/blog/${post.id}`}>{post.title}</Link>
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-brand-soft-black text-sm mb-4">
                  {post.excerpt}
                </p>
                <div className="flex items-center text-xs text-gray-500 space-x-4">
                  <span className="flex items-center">
                    <CalendarDays size={14} className="mr-1" /> {post.date}
                  </span>
                  <span className="flex items-center">
                    <UserCircle size={14} className="mr-1" /> {post.author}
                  </span>
                </div>
              </CardContent>
              <CardFooter>
                <Button
                  asChild
                  variant="link"
                  className="text-brand-orange font-accent p-0 hover:underline"
                >
                  <Link to={`/blog/${post.id}`}>
                    Read More <ArrowRight size={16} className="ml-1" />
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

export default BlogPage;
