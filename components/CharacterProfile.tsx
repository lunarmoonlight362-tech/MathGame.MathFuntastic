import React from 'react';
import { Crown, Heart, Shield, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

// Type assertion for Motion
const MotionDiv = motion.div as any;
const MotionG = motion.g as any;

interface CharacterProfileProps {
  name: string;
  lives: number;
  level: number;
}

export const ArmoredPrinceAvatar = () => (
  <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-xl filter overflow-visible">
    <g transform="translate(0, 10)">
      {/* Cape (Back) - Crimson Red for Authority */}
      <path d="M20 150 Q100 230 180 150 L170 80 L30 80 Z" fill="#B71C1C" />
      
      {/* Shoulder Pads (Pauldrons) - Silver */}
      <path d="M20 90 Q15 70 50 60 L60 100 Z" fill="#CFD8DC" stroke="#546E7A" strokeWidth="2" />
      <path d="M180 90 Q185 70 150 60 L140 100 Z" fill="#CFD8DC" stroke="#546E7A" strokeWidth="2" />

      {/* Body/Chestplate - Shiny Silver Armor */}
      <path d="M50 90 L150 90 L140 180 Q100 200 60 180 Z" fill="url(#armorGradient)" stroke="#546E7A" strokeWidth="2" />
      <defs>
        <linearGradient id="armorGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#B0BEC5" />
          <stop offset="50%" stopColor="#ECEFF1" />
          <stop offset="100%" stopColor="#B0BEC5" />
        </linearGradient>
      </defs>
      
      {/* Armor Details (Abs/Pectorals definition - Macho) */}
      <path d="M70 130 Q100 145 130 130" fill="none" stroke="#78909C" strokeWidth="2" />
      <path d="M100 90 L100 180" fill="none" stroke="#78909C" strokeWidth="2" />
      
      {/* Gold Trim/Medallion */}
      <circle cx="100" cy="110" r="12" fill="#FFD700" stroke="#F57F17" strokeWidth="2" />
      <path d="M95 110 L105 110 M100 105 L100 115" stroke="#F57F17" strokeWidth="2" />

      {/* Neck Protection */}
      <rect x="80" y="70" width="40" height="25" fill="#90A4AE" />

      {/* Head - Strong Jawline (Square Jaw) */}
      <path d="M65 40 L65 75 Q65 100 100 100 Q135 100 135 75 L135 40 Z" fill="#FFCCBC" /> 

      {/* Ears */}
      <ellipse cx="63" cy="65" rx="5" ry="8" fill="#FFCCBC" />
      <ellipse cx="137" cy="65" rx="5" ry="8" fill="#FFCCBC" />

      {/* Hair - Dark, Warrior Style (Slicked back but fluffy on top) */}
      <path d="M60 45 Q100 15 140 45 L140 65 L135 55 Q100 35 65 55 L60 65 Z" fill="#3E2723" />
      <path d="M60 45 Q55 60 60 70" fill="none" stroke="#3E2723" strokeWidth="2" />

      {/* Facial Features (Stern & Heroic) */}
      {/* Eyebrows - Thick and determined (Angled down) */}
      <path d="M75 60 L95 65" stroke="#3E2723" strokeWidth="3" strokeLinecap="round" />
      <path d="M105 65 L125 60" stroke="#3E2723" strokeWidth="3" strokeLinecap="round" />
      
      {/* Eyes - Sharp and focused */}
      <circle cx="85" cy="70" r="3.5" fill="#263238" />
      <circle cx="115" cy="70" r="3.5" fill="#263238" />

      {/* Nose - Straight and defined */}
      <path d="M100 65 L97 80 L103 80" fill="none" stroke="#D84315" strokeWidth="1.5" />

      {/* Mouth - Confident smirk */}
      <path d="M90 88 Q100 92 110 88" fill="none" stroke="#3E2723" strokeWidth="2" strokeLinecap="round" />

      {/* Crown - Gold, Kingly */}
      <g transform="translate(0, -8)">
        <path d="M70 35 L70 10 L85 25 L100 0 L115 25 L130 10 L130 35 Q100 40 70 35 Z" fill="#FFC107" stroke="#FF6F00" strokeWidth="2" strokeLinejoin="round"/>
        <circle cx="100" cy="30" r="4" fill="#D50000" />
      </g>
    </g>
  </svg>
);

export const PrincessAvatar = () => (
  <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-xl overflow-visible">
    <defs>
      <linearGradient id="hairGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFF176" />
        <stop offset="100%" stopColor="#FDD835" />
      </linearGradient>
      <linearGradient id="dressGradient" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#E1BEE7" />
        <stop offset="100%" stopColor="#BA68C8" />
      </linearGradient>
    </defs>
    <g transform="translate(0, 10)">
       {/* Long Flowing Hair (Back) */}
       <MotionG 
         animate={{ d: [
           "M50 50 Q30 120 30 170 Q30 200 70 200 L130 200 Q170 200 170 170 Q170 120 150 50 Z",
           "M55 50 Q35 125 35 170 Q35 200 70 200 L130 200 Q165 200 165 170 Q165 125 145 50 Z",
           "M50 50 Q30 120 30 170 Q30 200 70 200 L130 200 Q170 200 170 170 Q170 120 150 50 Z"
         ] }}
         transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
         fill="url(#hairGradient)" 
       />

       {/* Elegant Gown Body */}
       <path d="M60 190 L75 90 L125 90 L140 190 Z" fill="url(#dressGradient)" />
       {/* Gown Details */}
       <path d="M75 90 Q100 120 125 90" fill="#AB47BC" opacity="0.3" /> 
       <path d="M100 90 L100 190" stroke="#F3E5F5" strokeWidth="1" opacity="0.5"/>
       
       {/* Neck */}
       <rect x="85" y="80" width="30" height="20" fill="#FFCCBC" />
       
       {/* Head */}
       <circle cx="100" cy="70" r="38" fill="#FFCCBC" />
       
       {/* Hair (Bangs/Front) */}
       <path d="M62 70 Q100 35 138 70 L138 50 Q100 5 62 50 Z" fill="url(#hairGradient)" />
       
       {/* Face Features (Beautiful & Soft) */}
       <circle cx="85" cy="72" r="3" fill="#5D4037" />
       <circle cx="115" cy="72" r="3" fill="#5D4037" />
       {/* Eyelashes */}
       <path d="M82 70 L78 68" stroke="#5D4037" strokeWidth="1"/>
       <path d="M118 70 L122 68" stroke="#5D4037" strokeWidth="1"/>
       
       {/* Blush */}
       <circle cx="75" cy="82" r="4" fill="#E91E63" opacity="0.2"/>
       <circle cx="125" cy="82" r="4" fill="#E91E63" opacity="0.2"/>

       {/* Smile */}
       <path d="M92 88 Q100 92 108 88" fill="none" stroke="#D81B60" strokeWidth="1.5" strokeLinecap="round"/>
       
       {/* Tiara/Crown */}
       <path d="M75 45 L80 30 L90 40 L100 20 L110 40 L120 30 L125 45 Z" fill="#F8BBD0" stroke="#EC407A" strokeWidth="1.5"/>
       <circle cx="100" cy="20" r="2.5" fill="#fff" filter="drop-shadow(0 0 2px white)"/>
       
       {/* Necklace */}
       <path d="M88 95 Q100 105 112 95" fill="none" stroke="#FFD54F" strokeWidth="2" />
       <circle cx="100" cy="100" r="2" fill="#E91E63" />
    </g>
  </svg>
);

export const CharacterProfile: React.FC<CharacterProfileProps> = ({ name, lives, level }) => {
  return (
    <div className="absolute top-3 left-3 md:top-4 md:left-4 z-20 flex items-center gap-2 md:gap-3">
      {/* Avatar with Heroic Animation */}
      <MotionDiv 
        initial={{ y: 0 }}
        animate={{ y: [-2, 2, -2] }} // Subtle breathing animation
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="relative w-14 h-14 md:w-28 md:h-28 flex items-center justify-center filter drop-shadow-xl hover:scale-105 transition-transform cursor-pointer group"
      >
         {/* Glow effect behind */}
         <div className="absolute inset-0 bg-blue-400 rounded-full opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500"></div>
         <ArmoredPrinceAvatar />
      </MotionDiv>
      
      <div className="flex flex-col">
        <div className="bg-white/95 backdrop-blur text-gray-800 px-3 py-1 md:px-5 md:py-1.5 rounded-r-2xl rounded-tl-2xl shadow-lg border-2 border-slate-200 font-serif font-bold text-xs md:text-base flex items-center gap-2">
           <Shield size={14} className="text-blue-600 md:w-4 md:h-4" />
           {name}
        </div>
        
        {/* Lives Display */}
        <div className="flex items-center gap-1 mt-1.5 ml-1">
          {Array.from({ length: 3 }).map((_, i) => (
            <MotionDiv
                key={i}
                initial={{ scale: 1 }}
                animate={i < lives ? { scale: [1, 1.2, 1] } : { scale: 1 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
            >
                <Heart 
                className={`${i < lives ? 'fill-red-500 text-red-600' : 'fill-gray-200 text-gray-300'} transition-colors duration-300 drop-shadow-sm w-4 h-4 md:w-6 md:h-6`} 
                />
            </MotionDiv>
          ))}
        </div>
        
        {/* Level Badge */}
        <div className="mt-1 flex items-center gap-1 text-slate-700 font-bold text-[10px] md:text-xs bg-yellow-100/80 px-2 py-0.5 rounded-md w-max border border-yellow-300 ml-1 shadow-sm">
           <Crown className="text-yellow-600 fill-yellow-600 w-3 h-3 md:w-4 md:h-4" /> 
           <span>Level {level}</span>
        </div>
      </div>
    </div>
  );
};