
import React from 'react';
import {
  BarChart3, Search, Target, Users, Share2, Globe, 
  ShoppingCart, Store, Video, FileText
} from 'lucide-react';

export const servicesData = [
  {
    id: 'digital-marketing',
    icon: <BarChart3 className="h-10 w-10 text-brand-orange mb-4" />,
    title: 'Digital Marketing',
    description: 'Strategic digital solutions for business growth.',
    subServices: [
      {
        title: 'Digital Marketing Strategy Development',
        description: 'Custom digital strategies aligned with your business goals, target audience, and market opportunities.'
      },
      {
        title: 'Franchise Digital Marketing',
        description: 'Specialized marketing solutions for franchise businesses to maintain brand consistency while driving local growth.'
      },
      {
        title: 'Enterprise Digital Marketing',
        description: 'Comprehensive digital marketing solutions scaled for enterprise-level businesses and complex organizations.'
      }
    ],
    path: '/services/digital-marketing'
  },
  {
    id: 'seo',
    icon: <Search className="h-10 w-10 text-brand-orange mb-4" />,
    title: 'Search Engine Optimization (SEO)',
    description: 'Boost your online visibility and rankings.',
    subServices: [
      {
        title: 'Local SEO',
        description: 'Optimize your business for local search results and Google Maps to attract nearby customers.'
      },
      {
        title: 'Technical SEO',
        description: 'Improve your website\'s backend structure and performance to boost crawlability and rankings.'
      },
      {
        title: 'Franchise SEO',
        description: 'Specialized SEO strategies for franchise locations to dominate local search results.'
      },
      {
        title: 'Enterprise SEO',
        description: 'Large-scale SEO solutions for enterprise websites and multi-location businesses.'
      },
      {
        title: 'SEO Audits',
        description: 'Comprehensive analysis of your website\'s SEO health and opportunities for improvement.'
      },
      {
        title: 'Franchise SEO Audit',
        description: 'Detailed SEO evaluation specifically tailored for franchise business models.'
      },
      {
        title: 'Enterprise SEO Audit',
        description: 'In-depth SEO analysis for enterprise-level websites and complex digital ecosystems.'
      }
    ],
    path: '/services/seo'
  },
  {
    id: 'ppc',
    icon: <Target className="h-10 w-10 text-brand-orange mb-4" />,
    title: 'Pay Per Click (PPC) Marketing',
    description: 'Drive targeted traffic and conversions.',
    subServices: [
      {
        title: 'Search Engine Marketing (SEM)',
        description: 'Strategic paid search campaigns to capture high-intent traffic and drive conversions.'
      },
      {
        title: 'Google Ads Management',
        description: 'Expert management of Google Ads campaigns for maximum ROI and performance.'
      },
      {
        title: 'YouTube Ads Management',
        description: 'Engaging video advertising campaigns to reach and convert your target audience.'
      },
      {
        title: 'Programmatic Advertising',
        description: 'Automated, data-driven ad buying across multiple platforms for optimal targeting.'
      },
      {
        title: 'Lead Generation Services',
        description: 'Targeted campaigns designed to capture and nurture qualified business leads.'
      },
      {
        title: 'Franchise PPC',
        description: 'Location-specific PPC strategies for franchise businesses and multi-location brands.'
      },
      {
        title: 'Enterprise PPC',
        description: 'Large-scale PPC campaign management for enterprise-level advertising needs.'
      }
    ],
    path: '/services/ppc'
  },
  {
    id: 'social-media-marketing',
    icon: <Users className="h-10 w-10 text-brand-orange mb-4" />,
    title: 'Social Media Marketing',
    description: 'Build and engage your online community.',
    subServices: [
      {
        title: 'Social Media Management',
        description: 'Complete management of your social media presence across all major platforms.'
      },
      {
        title: 'Social Media Brand Management',
        description: 'Strategic brand building and reputation management on social media channels.'
      },
      {
        title: 'Franchise Social Media',
        description: 'Coordinated social media strategies for franchise locations and brand consistency.'
      },
      {
        title: 'Enterprise Social Media',
        description: 'Large-scale social media management for enterprise businesses and organizations.'
      }
    ],
    path: '/services/social-media-marketing'
  },
  {
    id: 'social-media-advertising',
    icon: <Share2 className="h-10 w-10 text-brand-orange mb-4" />,
    title: 'Social Media Advertising',
    description: 'Targeted social ads that convert.',
    subServices: [
      {
        title: 'Facebook',
        description: 'Strategic Facebook ad campaigns to reach and engage your target audience.'
      },
      {
        title: 'LinkedIn',
        description: 'Professional B2B advertising campaigns for lead generation and brand awareness.'
      },
      {
        title: 'Twitter',
        description: 'Targeted Twitter advertising to boost engagement and brand visibility.'
      },
      {
        title: 'Instagram',
        description: 'Visual-focused Instagram ad campaigns to showcase your brand and products.'
      }
    ],
    path: '/services/social-media-advertising'
  },
  {
    id: 'web-design-development',
    icon: <Globe className="h-10 w-10 text-brand-orange mb-4" />,
    title: 'Web Design & Development',
    description: 'Custom websites that drive results.',
    subServices: [
      {
        title: 'Branding Services',
        description: 'Complete brand identity development and design services for your business.'
      },
      {
        title: 'Custom Website Design',
        description: 'Unique, conversion-focused website designs tailored to your brand.'
      },
      {
        title: 'WordPress Website Design',
        description: 'Professional WordPress websites with custom functionality and design.'
      },
      {
        title: 'Website Hosting',
        description: 'Reliable, secure hosting solutions for optimal website performance.'
      },
      {
        title: 'ADA Compliance Services',
        description: 'Make your website accessible to all users while meeting ADA guidelines.'
      }
    ],
    path: '/services/web-design-development'
  },
  {
    id: 'ecommerce-marketing',
    icon: <ShoppingCart className="h-10 w-10 text-brand-orange mb-4" />,
    title: 'eCommerce Marketing',
    description: 'Grow your online store sales.',
    subServices: [
      {
        title: 'eCommerce SEO',
        description: 'Specialized SEO strategies to increase visibility and sales for online stores.'
      },
      {
        title: 'eCommerce PPC',
        description: 'Targeted paid advertising campaigns to drive qualified traffic and sales.'
      },
      {
        title: 'eCommerce Optimization',
        description: 'Conversion rate optimization for maximum online store performance.'
      },
      {
        title: 'Shopify SEO',
        description: 'Specialized SEO services for Shopify stores to improve rankings and sales.'
      },
      {
        title: 'Shopify Web Design',
        description: 'Custom Shopify store design and development for optimal user experience.'
      },
      {
        title: 'eCommerce Web Design',
        description: 'Professional online store design focused on conversions and sales.'
      }
    ],
    path: '/services/ecommerce-marketing'
  },
  {
    id: 'marketplace-marketing',
    icon: <Store className="h-10 w-10 text-brand-orange mb-4" />,
    title: 'Online Marketplace Marketing',
    description: 'Dominate marketplace platforms.',
    subServices: [
      {
        title: 'Amazon SEO',
        description: 'Optimize your Amazon listings for better visibility and sales performance.'
      },
      {
        title: 'Amazon Advertising/PPC',
        description: 'Strategic Amazon advertising campaigns to boost product visibility and sales.'
      },
      {
        title: 'Amazon Storefront & Branding',
        description: 'Professional Amazon store design and brand presence optimization.'
      },
      {
        title: 'Amazon Seller Consulting',
        description: 'Expert guidance for Amazon sellers to maximize marketplace success.'
      },
      {
        title: 'Amazon Posts Management',
        description: 'Engaging content strategy for Amazon Posts to enhance brand visibility.'
      },
      {
        title: 'Amazon DSP Advertising Management',
        description: 'Programmatic advertising through Amazon\'s demand-side platform.'
      },
      {
        title: 'Walmart Marketplace',
        description: 'Strategic optimization and marketing for Walmart Marketplace sellers.'
      },
      {
        title: 'Target Plus Marketplace',
        description: 'Specialized marketing solutions for Target Plus marketplace vendors.'
      }
    ],
    path: '/services/marketplace-marketing'
  },
  {
    id: 'media-production',
    icon: <Video className="h-10 w-10 text-brand-orange mb-4" />,
    title: 'Media Production',
    description: 'Professional media content creation.',
    subServices: [
      {
        title: 'Video Production',
        description: 'Professional video content creation for marketing and brand storytelling.'
      },
      {
        title: 'Video Testimonial Services',
        description: 'Compelling customer testimonial videos to build trust and credibility.'
      },
      {
        title: 'Product Photography Services',
        description: 'High-quality product photography for e-commerce and marketing materials.'
      },
      {
        title: 'Drone Video and Photography Services',
        description: 'Aerial photography and videography for unique visual perspectives.'
      }
    ],
    path: '/services/media-production'
  },
  {
    id: 'content-marketing',
    icon: <FileText className="h-10 w-10 text-brand-orange mb-4" />,
    title: 'Content Marketing',
    description: 'Engaging content that converts.',
    subServices: [
      {
        title: 'SEO Content Writing',
        description: 'SEO-optimized content creation to improve rankings and engage readers.'
      },
      {
        title: 'Copywriting Services',
        description: 'Professional copywriting for websites, ads, and marketing materials.'
      },
      {
        title: 'Translation Services',
        description: 'Accurate content translation to reach international audiences.'
      },
      {
        title: 'Email Marketing Services',
        description: 'Strategic email campaigns to nurture leads and drive conversions.'
      },
      {
        title: 'Outbound Marketing',
        description: 'Proactive outreach campaigns to generate leads and drive growth.'
      }
    ],
    path: '/services/content-marketing'
  }
];
