import React from 'react';
import { motion } from 'framer-motion';
import { Castle, Star, Sparkles } from 'lucide-react';

const MotionDiv = motion.div as any;

interface ParchmentProps {
  children: React.ReactNode;
  isShaking?: boolean;
}

export const Parchment: React.FC<ParchmentProps> = ({ children, isShaking }) => {
  return (
    <MotionDiv 
      animate={isShaking ? { x: [-10, 10, -10, 10, 0] } : {}}
      transition={{ duration: 0.4 }}
      className="relative w-full max-w-xl mx-auto p-2 md:p-4 landscape:p-1"
    >
      {/* Magic Card Container */}
      <div className="bg-white/95 backdrop-blur-xl rounded-[2.5rem] md:rounded-[3rem] landscape:rounded-[2rem] p-6 md:p-10 landscape:p-5 shadow-[0_20px_50px_rgba(0,0,0,0.15)] border-4 border-white ring-4 ring-pink-200/50 relative overflow-hidden group">
        
        {/* --- Background Decorations --- */}
        
        {/* Soft Colorful Glow */}
        <div className="absolute top-0 left-0 w-full h-full opacity-40 pointer-events-none bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-pink-200 via-purple-100 to-blue-50"></div>
        
        {/* Castle Watermark */}
        <div className="absolute bottom-0 right-0 opacity-10 pointer-events-none transform translate-x-4 translate-y-4">
            <Castle size={180} strokeWidth={1} className="text-pink-600 landscape:w-24 landscape:h-24" />
        </div>

        {/* Decorative Corner Elements (Stars) */}
        <div className="absolute top-4 left-4 text-yellow-400 opacity-80 animate-pulse">
            <Star size={24} fill="currentColor" className="landscape:w-4 landscape:h-4" />
        </div>
        <div className="absolute top-6 left-10 text-pink-300 opacity-60">
            <Star size={16} fill="currentColor" className="landscape:w-3 landscape:h-3" />
        </div>

        <div className="absolute top-4 right-4 text-yellow-400 opacity-80 animate-pulse delay-75">
            <Star size={24} fill="currentColor" className="landscape:w-4 landscape:h-4" />
        </div>
         <div className="absolute top-6 right-10 text-blue-300 opacity-60">
            <Star size={16} fill="currentColor" className="landscape:w-3 landscape:h-3" />
        </div>

        {/* Bottom Decorations */}
        <div className="absolute bottom-4 left-6 text-purple-300 opacity-50">
            <Sparkles size={20} className="landscape:w-4 landscape:h-4" />
        </div>
        
        {/* Content */}
        <div className="relative z-20 w-full">
          {children}
        </div>
      </div>
    </MotionDiv>
  );
};