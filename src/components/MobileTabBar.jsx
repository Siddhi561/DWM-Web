
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Folder, ClipboardList, MessageCircle, Phone } from 'lucide-react';

export const MobileTabBar = ({ onQuoteClick }) => {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white shadow-[0_-1px_3px_rgba(0,0,0,0.1)] z-[100] pb-safe">
      <div className="grid grid-cols-4 items-center">
        <Link
          to="/projects"
          className={`flex flex-col items-center justify-center py-3 px-1 relative ${
            isActive('/projects') ? 'text-brand-orange' : 'text-brand-soft-black'
          }`}
        >
          {isActive('/projects') && (
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-brand-orange" />
          )}
          <Folder className="h-5 w-5 mb-1" />
          <span className="text-[10px] leading-tight">Projects</span>
        </Link>

        <button
          onClick={onQuoteClick}
          className="flex flex-col items-center justify-center py-3 px-1 text-brand-soft-black hover:text-brand-orange transition-colors"
        >
          <ClipboardList className="h-5 w-5 mb-1" />
          <span className="text-[10px] leading-tight">Quote</span>
        </button>

        <a
          href="https://wa.me/919588101459"
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-3 px-1 text-brand-soft-black hover:text-[#25D366] transition-colors"
        >
          <MessageCircle className="h-5 w-5 mb-1" />
          <span className="text-[10px] leading-tight">WhatsApp</span>
        </a>

        <a
          href="tel:+919588101459"
          className="flex flex-col items-center justify-center py-3 px-1 text-brand-soft-black hover:text-brand-orange transition-colors"
        >
          <Phone className="h-5 w-5 mb-1" />
          <span className="text-[10px] leading-tight">Call</span>
        </a>
      </div>
    </div>
  );
};
