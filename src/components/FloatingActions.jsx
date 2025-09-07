
import React from 'react';
import { motion } from 'framer-motion';
import { ClipboardList, MessageCircle, Phone } from 'lucide-react';
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from '@/components/ui/tooltip';

export const FloatingActions = ({ onQuoteClick }) => {
  const buttons = [
    {
      icon: <ClipboardList className="h-6 w-6" />,
      label: 'Get a Quote',
      action: onQuoteClick,
      className: 'bg-brand-orange text-white hover:bg-brand-orange/90'
    },
    {
      icon: <MessageCircle className="h-6 w-6" />,
      label: 'WhatsApp',
      action: 'https://wa.me/919588101459',
      className: 'bg-[#25D366] text-white hover:bg-[#25D366]/90'
    },
    {
      icon: <Phone className="h-6 w-6" />,
      label: 'Call Us',
      action: 'tel:+919588101459',
      className: 'bg-brand-black text-white hover:bg-brand-black/90'
    }
  ];

  return (
    <div className="fixed bottom-24 right-4 z-50 flex flex-col gap-3">
      <TooltipProvider>
        {buttons.map((button, index) => (
          <motion.div
            key={button.label}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Tooltip>
              <TooltipTrigger asChild>
                {typeof button.action === 'string' ? (
                  <a
                    href={button.action}
                    className={`flex h-12 w-12 items-center justify-center rounded-full shadow-lg transition-transform hover:scale-110 ${button.className}`}
                    target={button.action.startsWith('http') ? '_blank' : undefined}
                    rel={button.action.startsWith('http') ? 'noopener noreferrer' : undefined}
                  >
                    {button.icon}
                  </a>
                ) : (
                  <button
                    onClick={button.action}
                    className={`flex h-12 w-12 items-center justify-center rounded-full shadow-lg transition-transform hover:scale-110 ${button.className}`}
                  >
                    {button.icon}
                  </button>
                )}
              </TooltipTrigger>
              <TooltipContent>
                <p>{button.label}</p>
              </TooltipContent>
            </Tooltip>
          </motion.div>
        ))}
      </TooltipProvider>
    </div>
  );
};
