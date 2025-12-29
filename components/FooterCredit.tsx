
import React from 'react';

const FooterCredit: React.FC = () => {
  return (
    <div className="fixed bottom-6 left-6 md:bottom-10 md:left-10 z-[60] pointer-events-auto">
      <a 
        href="https://pageshyt.vercel.app" 
        target="_blank" 
        rel="noopener noreferrer"
        className="text-[10px] md:text-xs lowercase text-black/20 hover:text-black/40 transition-colors duration-300 no-underline hover:underline cursor-pointer tracking-widest font-mono"
      >
        a page from pageshyt
      </a>
    </div>
  );
};

export default FooterCredit;
