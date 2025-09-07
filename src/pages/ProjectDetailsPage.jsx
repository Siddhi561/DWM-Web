
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft, CheckSquare, BarChart2, ShieldCheck, Zap, Lightbulb } from 'lucide-react';
import { motion } from 'framer-motion';

//proj 1
import SW1 from "@/assets/projects/proj-1/SW (1).png";
import SW2 from "@/assets/projects/proj-1/SW (2).png";
import SW3 from "@/assets/projects/proj-1/SW (3).png";
import SW4 from "@/assets/projects/proj-1/SW (4).png";

//proj 2
import B1 from "@/assets/projects/proj-2/B (1).png";
import B2 from "@/assets/projects/proj-2/B (2).png";
import B3 from "@/assets/projects/proj-2/B (3).png";
import B4 from "@/assets/projects/proj-2/B (4).png";

//proj 3
import F1 from "@/assets/projects/proj-3/F1 (1).png";
import F2 from "@/assets/projects/proj-3/F1 (5).png";
import F3 from "@/assets/projects/proj-3/F1 (3).png";
import F4 from "@/assets/projects/proj-3/F1 (4).png";

//proj 6
import L1 from "@/assets/projects/proj-6/l (1).png";
import L2 from "@/assets/projects/proj-6/l (5).png";
import L3 from "@/assets/projects/proj-6/l (3).png";
import L4 from "@/assets/projects/proj-6/l (4).png";

//cover images
import SC from "@/assets/projects/proj-1/SW (1).png"
import BC from "@/assets/projects/proj-2/B (5).png"
import FC from "@/assets/projects/proj-3/F1 (1).png"
import LC from "@/assets/projects/proj-6/l (3).png"




// Placeholder data - In a real app, this would come from an API or a more robust data source
const projectsData = {
  'project-1': { 
  title: 'From Gift Gallery to E-commerce Success', 
  category: 'e-Commerce, Social Media Marketing & Advertisement', 
  overview: 'SoWowGifts is a new online gifting brand that wanted to strengthen its digital presence and boost online sales through a comprehensive digital marketing strategy. Despite offering creative customizable gift products, the business struggled to attract traffic and convert visitors into loyal customers.', 
  
  challenge: 'The main challenges were to increase organic search visibility for gifting-related keywords, generate consistent website traffic, engage a larger audience on Instagram, and maximize the advertising budget to achieve a strong return on ad spend.', 
  
  solution: [
    'Conducted a detailed SEO review of the Shopify website and implemented on-page SEO across key product pages, revamping meta tags, meta pixel, and building an internal linking strategy.',
    'Enhanced product and promotional landing pages, launched seasonal campaigns, and optimized the checkout flow to improve conversions.',
    'Developed a social media content calendar with engaging posts and reels, and built community engagement around the gifting niche.',
    'Planned and executed targeted ad campaigns on Instagram and Facebook to promote festive offers, new arrivals, and special deals.'
  ],
  
  results: [
    '120% increase in organic website traffic within four months.',
    'Page 1 rankings for 20+ high-intent gifting keywords.',
    'Instagram followers tripled with strong engagement on reels and posts.',
    '4.5x return on ad spend from seasonal campaigns.',
    'Higher repeat orders and improved consumer loyalty.'
  ],
  
  toolsUsed: [
    'Google Analytics', 
    'SEMrush', 
    'Meta Ads Manager', 
    'Canva', 
    'Photoshop', 
    'Google Search Console'
  ],
  
  mainImageText: 'Graph showing growth in website traffic, sales, and social media engagement',
  imagesText: [
    'Screenshot of improved keyword rankings in search results', 
    'Example of upgraded product and landing page design', 
    'Instagram post and reel engagement metrics', 
    'Ad campaign performance chart showing ROAS improvement'
  ],
  imagesText: [SW1, SW2, SW3, SW4],
  image: SC
},


  //2
'project-2': { 
  title: 'E-commerce Transformation with SEO, PPC, and Amazon Ads', 
  category: 'Amazon Ads, E-commerce Marketing & PPC', 
  overview: 'BioSter, a UK brand offering advanced sterilization and hygiene solutions, aimed to modernize their online store, expand sales through Amazon, and increase qualified traffic and conversions with targeted digital marketing strategies.', 
  
  challenge: 'The website was slow, difficult to navigate, and had poor conversion rates. Organic visibility was limited to branded terms, Amazon listings were not optimized, and paid campaigns lacked clear targeting or ROI, leading to wasted ad spend.', 
  
  solution: [
    'Redesigned and rebuilt the e-commerce store with a clean UI, mobile-first design, faster checkout process, and stronger security features to establish customer trust.',
    'Conducted a full SEO audit, optimized on-page elements, improved site architecture, implemented schema markup, and enriched content targeting customer search intent.',
    'Created dynamic landing pages for campaigns, added upsell and cross-sell designs, and implemented email remarketing workflows for abandoned cart recovery.',
    'Launched Google Ads PPC campaigns with refined keyword targeting, negative keywords to reduce waste, and retargeting ads to capture warm leads.',
    'Optimized Amazon product listings with high-quality images, rich keyword-driven descriptions, and promotional campaigns such as sponsored product and brand ads.'
  ],
  
  results: [
    '2.5x increase in organic traffic within six months.',
    '40+ keywords ranked on the first page of Google UK.',
    '4.2x return on ad spend across Google Ads and Amazon Ads.',
    'Amazon sales doubled due to better product visibility and optimized ads.',
    '60% improvement in website conversion rate after redesign.'
  ],
  
  toolsUsed: ['Google Ads', 'Amazon Seller Central', 'SEMrush', 'Google Analytics', 'WordPress', 'WooCommerce'],
  
  mainImageText: 'Graph showing significant increase in traffic, sales, and ROI after digital transformation',
  imagesText: [
    'Screenshot of redesigned BioSter e-commerce homepage',
    'Example of optimized Amazon product listing with enhanced content',
    'Chart comparing ROAS before and after campaign implementation'
  ],
   imagesText: [B1, B2, B3, B4] ,
   image: BC
},

 //3
 'project-3': { 
  title: 'Building a Fashion Brand Through Media, Ads, and Social Growth', 
  category: 'Media Production, e-Commerce Advertisement, Social Media Marketing and Ads', 
  overview: 'Flairjunkie is a new lifestyle and fashion brand that focuses on bold, trend-right designs and redefined streetwear. They approached us to create high-quality content production, impactful e-commerce advertisements, and a social media strategy that drives real sales.', 
  
  challenge: 'Flairjunkie had a unique product line with dedicated early supporters but lacked professional media content and advertising expertise to scale reach. Their social media presence was inconsistent, and paid campaigns were failing to generate ROI. The challenge was to create eye-catching visuals, boost engagement, and execute campaigns that convert followers into customers.', 
  
  solution: [
    'Planned and produced lifestyle photoshoots, reels, and product videos tailored for Instagram and ad creatives, capturing Flairjunkie’s design aesthetics.',
    'Developed a social media calendar with engaging content including reels, carousel posts, and stories; ran giveaways to boost engagement and collaborated with micro-influencers for targeted campaigns.',
    'Set up and managed Meta Ads campaigns promoting product launches and best sellers; used dynamic product ads and retargeting campaigns to capture warm audiences.',
    'Focused on Instagram feed and story reel ads, optimizing creatives to drive high CTRs and conversions across seasonal drops and promotional products.'
  ], 
  
  results: [
    '3x increase in Instagram followers within four months.',
    'Reels consistently reaching over 50,000 organic views.',
    '70% improvement in conversion rate on paid social ads.',
    'Significant boost in website traffic and direct sales during product drops.',
    'Higher repeat purchases and improved brand loyalty through engaging community campaigns.'
  ], 
  
  toolsUsed: ['Meta Ads Manager', 'Instagram Insights', 'Canva', 'Premiere Pro', 'Lightroom', 'Google Analytics'], 
  
  mainImageText: 'Lifestyle photoshoot showcasing Flairjunkie apparel with bold streetwear vibes', 
  
  imagesText: [
    'Screenshot of high-performing Instagram reel with 50k+ views',
    'Example of Meta Ads dashboard showing improved conversion rates',
    'Lifestyle and product shoot visuals used for social campaigns'
  ] ,
  imagesText: [F1, F2, F3, F4] ,
  image: FC
}
,
  //4
  'project-4': { 
  title: 'Scaling Global Leads for an Animal Health Brand', 
  category: 'SEO, Meta Ads, Social Media Marketing & Lead Generation', 
  overview: 'Amorvet, one of India’s leading manufacturers of premium animal health supplements, sells to clients in more than 75 countries. They approached us to strengthen their digital presence, generate high-quality leads, and increase brand awareness in key international markets through SEO, Meta Ads, and social media marketing.',
  
  challenge: 'Despite being well-established with a broad product line and global distribution, Amorvet struggled to capture qualified online leads at scale. Their organic search visibility for branded and product-specific keywords was limited, social media lacked consistent and engaging content for international buyers, and there was no clear paid ads strategy targeting new customer markets.',
  
  solution: [
    'Conducted a comprehensive technical and on-page SEO audit, optimized product and category pages, and developed blog content with a targeted keyword strategy.',
    'Launched a series of Meta Ads campaigns targeting B2B decision-makers, veterinary professionals, and distributors, while testing and refining creatives for higher engagement.',
    'Created and managed a professional social media content calendar featuring product benefits, success stories, and industry updates, with tailored graphics to boost credibility and attract prospects.',
    'Developed lead generation assets including lead magnets, inquiry forms, and remarketing ads to capture and grow high-value international contacts.'
  ],
  
  results: [
    '180% increase in organic traffic within 6 months.',
    '40+ top-ranking keywords across product categories.',
    '250% increase in qualified international leads.',
    '35% reduction in cost per lead through optimized Meta Ads.',
    'Significant improvement in brand presence and engagement on Facebook and Instagram.'
  ],
  
  toolsUsed: ['Google Search Console', 'Google Analytics', 'Meta Ads Manager', 'SEMrush'],
  
  mainImageText: 'Global reach illustration showing growth in leads and traffic for Amorvet',
  imagesText: [
    'Screenshot of keyword ranking improvements for animal health products',
    'Example of Meta Ads campaign creatives',
    'Engaging social media post designs and content calendar highlights'
  ]
}
,
  //5
 'project-5': { 
  title: 'Boosting Visibility for a Modern Dental Clinic', 
  category: 'Social Media Marketing, Meta Ads, SEO, Web Development', 
  overview: 'NeoSmile Clinics is a fast-growing dental brand with a vision of providing advanced care using modern technology and a patient-first approach. We worked with NeoSmile to create a professional online presence, enhance their local search visibility, and increase patient bookings through effective social media marketing and targeted ads.',
  
  challenge: 'NeoSmile had little to no digital footprint in the competitive healthcare niche. Their old website lacked modern design, was not mobile-friendly, and performed poorly in organic search. They also underutilized social media, missing opportunities to attract local patients and build trust through educational content.',
  
  solution: [
    'Designed and developed a modern, mobile-friendly website with clear service pages, online booking functionality, and an intuitive layout to enhance patient experience.',
    'Conducted a full SEO audit, optimized treatment and location pages with high-intent keywords, added structured data, and implemented a blog strategy to target patient FAQs.',
    'Created a consistent social media content calendar with posts, reels, and stories highlighting treatments, patient testimonials, and clinic updates to increase engagement.',
    'Planned and executed Meta Ads campaigns targeting local audiences, promoting signature treatments, seasonal offers, and easy appointment booking options.'
  ],
  
  results: [
    'Local organic traffic doubled within 3 months.',
    'Ranked on page one for multiple treatment and location-specific keywords.',
    '3.5x increase in bookings through the website.',
    'Steady social media follower growth with higher engagement rates on reels and patient stories.',
    'Achieved strong ROI on Meta Ads with reduced cost per patient lead.'
  ],
  
  toolsUsed: ['PHP', 'Google Search Console', 'Google Analytics', 'Meta Ads Manager', 'Canva'],
  
  mainImageText: 'Modern dental clinic website and patient engagement growth chart',
  
  imagesText: [
    'Screenshot of NeoSmile’s redesigned mobile-friendly website',
    'Example of social media campaign with patient testimonials and reels',
    'Graph showing growth in patient bookings and local keyword rankings'
  ]
}
,
  //6
  'project-6': { 
  title: 'Amplifying Reach for a Creative Music Community', 
  category: 'Social Media Marketing, SEO & Web Development', 
  overview: 'LetsTalkMusic is a growing community platform dedicated to music enthusiasts, emerging artists, and industry professionals. They approached us to build a dynamic digital presence, grow their audience on social media, and reach more music lovers through an SEO-driven content strategy and targeted ads.',
  challenge: 'LetsTalkMusic needed a fresh, engaging website to showcase their content, events, and artist features while being easy for visitors to navigate. Their search visibility was low, with minimal keyword rankings. Their Instagram required consistent, interactive content to engage music lovers, artists, and sponsors, and they needed well-managed ads to grow followers and drive traffic to their site.',
  solution: [
    'Designed and developed a modern, mobile-friendly website with sections for artist profiles, interviews, blogs, and event promotions. Focused on fast load speed and strong user experience.',
    'Conducted keyword research to target topics like artist interviews, music industry tips, and event updates. Optimized on-page content, meta descriptions, and blogs to boost search rankings.',
    'Created a consistent Instagram content calendar with artist spotlights, behind-the-scenes stories, event teasers, and community shoutouts. Produced reels and stories to grow engagement.',
    'Launched targeted ad campaigns to promote key events, new content drops, and community initiatives. Focused on building a relevant and loyal audience of music fans and creatives.'
  ],
  results: [
    '200% increase in website traffic within 4 months.',
    'Ranked on page one for multiple industry-specific keywords.',
    'Significant growth in Instagram followers and engagement through high-performing reels and stories.',
    'Successfully promoted artist features and events, driving quality traffic to the website.',
    'Delivered strong ROI on ads, building an active and loyal online community.'
  ],
  toolsUsed: ['Shopify', 'Google Search Console', 'Google Analytics', 'Meta Ads Manager', 'Canva'],
  mainImageText: 'Screenshot of LetsTalkMusic homepage highlighting artist profiles and events',
  imagesText: [
    'Instagram reel showcasing artist spotlight',
    'Chart showing website traffic growth',
    'Screenshot of keyword ranking improvements'
  ],
  imagesText: [L1, L2, L3, L4] ,
  image: LC
}

};

const ProjectDetailsPage = () => {
  const { projectId } = useParams();
  const project = projectsData[projectId];

  if (!project) {
    return (
      <div className="text-center py-10">
        <h1 className="text-3xl font-bold mb-4">Project Not Found</h1>
        <p className="mb-6">We couldn't find the project you're looking for.</p>
        <Button asChild>
          <Link to="/projects">
            <ArrowLeft size={18} className="mr-2" /> Back to Projects
          </Link>
        </Button>
      </div>
    );
  }

  const sectionIconMapping = {
    Overview: <Lightbulb className="text-brand-orange" />,
    Challenge: <Zap className="text-brand-orange" />,
    Solution: <CheckSquare className="text-brand-orange" />,
    Results: <BarChart2 className="text-brand-orange" />,
    "Tools Used": <ShieldCheck className="text-brand-orange" />,
  };

  const renderListSection = (title, items) => (
    <div className="mb-8 p-6 bg-white rounded-lg shadow-md">
      <div className="flex items-center mb-4">
        {sectionIconMapping[title] || <Lightbulb className="text-brand-orange" />}
        <h2 className="text-2xl font-heading font-semibold text-brand-black ml-3">{title}</h2>
      </div>
      <ul className="list-disc list-inside space-y-2 text-brand-soft-black">
        {items.map((item, index) => (
          <li key={index} className="leading-relaxed">{item}</li>
        ))}
      </ul>
    </div>
  );
  
  const renderTextSection = (title, text) => (
    <div className="mb-8 p-6 bg-white rounded-lg shadow-md">
      <div className="flex items-center mb-4">
        {sectionIconMapping[title] || <Lightbulb className="text-brand-orange" />}
        <h2 className="text-2xl font-heading font-semibold text-brand-black ml-3">{title}</h2>
      </div>
      <p className="text-brand-soft-black leading-relaxed">{text}</p>
    </div>
  );


  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="container mx-auto px-4 py-8 bg-brand-gray rounded-xl"
    >
      <div className="mb-8">
        <Button asChild variant="outline" className="border-brand-orange text-brand-orange hover:bg-brand-orange hover:text-white">
          <Link to="/projects">
            <ArrowLeft size={18} className="mr-2" /> Back to All Projects
          </Link>
        </Button>
      </div>

      <header className="mb-10 text-center">
        <p className="text-brand-orange font-semibold font-accent mb-2">{project.category}</p>
        <h1 className="text-4xl md:text-5xl font-bold font-heading text-brand-black">{project.title}</h1>
      </header>

      <div className="mb-10 aspect-video w-full max-w-4xl mx-auto rounded-lg overflow-hidden shadow-xl">
        <img  className="w-full h-full object-cover" alt={`${project.title} main visual`} src= {project.image} />
      </div>
      
      <div className="max-w-3xl mx-auto">
        {renderTextSection("Overview", project.overview)}
        {renderTextSection("The Challenge", project.challenge)}
        {renderListSection("Our Solution", project.solution)}
        {renderListSection("The Results", project.results)}
        {renderListSection("Tools Used", project.toolsUsed)}
      </div>

      {/* {project.imagesText && project.imagesText.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-heading font-semibold text-brand-black mb-6 text-center">Project Visuals</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {project.imagesText.map((imgText, index) => (
              <div key={index} className="aspect-video bg-gray-200 rounded-lg overflow-hidden shadow-md">
                <img  class="w-full h-full object-cover" alt={`Project visual ${index + 1}`} 
                src= {imgSrc}  />
              </div>
            ))}
          </div>
        </section>
      )} */}

      {project.imagesText && project.imagesText.length > 0 && (
  <section className="mt-12">
    <h2 className="text-2xl font-heading font-semibold text-brand-black mb-6 text-center">
      Project Visuals
    </h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {project.imagesText.map((imgSrc, index) => (
        <div
          key={index}
          className="aspect-video bg-gray-200 rounded-lg overflow-hidden shadow-md"
        >
          <img
            className="w-full h-full object-cover"
            alt={`Project visual ${index + 1}`}
            src={imgSrc}
          />
        </div>
      ))}
    </div>
  </section>
)}

      <div className="text-center mt-12">
        <Button asChild size="lg" className="bg-brand-orange hover:bg-opacity-90 text-brand-white font-accent rounded-lg">
          <Link to="/contact">Discuss Your Project</Link>
        </Button>
      </div>

    </motion.div>
  );
};

export default ProjectDetailsPage;
  