
import React from 'react';
import { Stain } from '../types';

interface InkStainsProps {
  stains: Stain[];
}

const InkStains: React.FC<InkStainsProps> = ({ stains }) => {
  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {/* Permanent Static Stains */}
      <div 
        className="absolute -top-24 -right-12 w-[300px] h-[300px] rounded-full bg-[#121212] opacity-[0.08] ink-bleed-heavy"
        style={{ transform: 'scale(1.2)' }}
      />
      <div 
        className="absolute bottom-[10%] left-[5%] w-[150px] h-[150px] rounded-full bg-[#121212] opacity-[0.04] ink-bleed-heavy"
      />

      {/* Procedural Dynamic Stains */}
      {stains.map((stain) => (
        <div
          key={stain.id}
          className="absolute rounded-full bg-[#121212] ink-bleed-heavy transition-all duration-[3000ms]"
          style={{
            width: `${stain.size}px`,
            height: `${stain.size}px`,
            left: `${stain.x}%`,
            top: `${stain.y}%`,
            opacity: stain.opacity,
            transform: `translate(-50%, -50%) scale(${stain.scale})`,
          }}
        />
      ))}
    </div>
  );
};

export default InkStains;
