import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, PanInfo } from 'framer-motion';
import { Play, RotateCcw, Check, ArrowRight, Star, Sparkles } from 'lucide-react';

import { GameState, Question, PlayerState, Operator } from './types';
import { MAX_LEVELS, QUESTIONS_PER_LEVEL, INITIAL_LIVES, LEVEL_CONFIGS } from './constants';
import { generateQuestion } from './utils/mathGenerator';

import { Button } from './components/Button';
import { CharacterProfile, ArmoredPrinceAvatar, PrincessAvatar } from './components/CharacterProfile';
import { Parchment } from './components/Parchment';
import { ProgressBar } from './components/ProgressBar';

// Fix for type inference issues
const MotionDiv = motion.div as any;
const MotionG = motion.g as any;
const MotionPath = motion.path as any;

// --- Decoration Components ---

const BackgroundSparkles = () => {
  // Create a fixed set of sparkles to avoid re-renders changing positions constantly
  // Using simple array generation
  const sparkles = Array.from({ length: 40 }).map((_, i) => ({
    id: i,
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`,
    size: 10 + Math.random() * 20,
    delay: Math.random() * 5,
    duration: 2 + Math.random() * 3,
    color: Math.random() > 0.5 ? '#FFF59D' : '#B3E5FC' // Light Yellow or Light Blue
  }));

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {sparkles.map((s) => (
        <MotionDiv
          key={s.id}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: [0, 0.8, 0], 
            scale: [0, 1, 0],
            rotate: [0, 45, 90]
          }}
          transition={{
            duration: s.duration,
            repeat: Infinity,
            delay: s.delay,
            ease: "easeInOut"
          }}
          className="absolute"
          style={{ top: s.top, left: s.left }}
        >
          <Sparkles 
            size={s.size} 
            color={s.color} 
            fill={s.color} 
            className="drop-shadow-sm opacity-70"
          />
        </MotionDiv>
      ))}
    </div>
  );
};

const Butterfly = ({ 
  primaryColor, 
  secondaryColor, 
  delay, 
  duration = 15, 
  top, 
  left, 
  size 
}: { 
  primaryColor: string, 
  secondaryColor: string, 
  delay: number, 
  duration?: number, 
  top: string, 
  left: string, 
  size: number 
}) => {
  const id = `butterfly-grad-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <MotionDiv
      initial={{ opacity: 0, scale: 0 }}
      animate={{ 
          opacity: 1,
          scale: 1,
          y: [0, -60, -20, -80, 0], 
          x: [0, 40, -40, 20, 0], 
          rotate: [0, 15, -10, 5, 0] 
      }}
      transition={{ duration: duration, repeat: Infinity, delay: delay, ease: "easeInOut" }}
      className="absolute z-10 pointer-events-none"
      style={{ top, left }}
    >
       <svg width={size} height={size} viewBox="0 0 100 100" className="overflow-visible drop-shadow-md">
          <defs>
            <linearGradient id={id} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={primaryColor} />
              <stop offset="50%" stopColor={secondaryColor} />
              <stop offset="100%" stopColor={primaryColor} />
            </linearGradient>
          </defs>
          
          <MotionG 
              animate={{ scaleX: [1, 0.2, 1] }} 
              transition={{ duration: 0.2, repeat: Infinity, repeatType: "mirror", ease: "linear" }}
              style={{ originX: "50px", originY: "50px" }}
          >
              {/* --- Forewings (Upper Wings) --- */}
              {/* Right Forewing */}
              <path d="M 52 50 C 75 25, 95 15, 95 40 C 95 65, 75 65, 52 55 Z" fill={`url(#${id})`} stroke="white" strokeWidth="0.5" opacity="0.95" />
              {/* Left Forewing */}
              <path d="M 48 50 C 25 25, 5 15, 5 40 C 5 65, 25 65, 48 55 Z" fill={`url(#${id})`} stroke="white" strokeWidth="0.5" opacity="0.95" />

              {/* --- Hindwings (Lower Wings) --- */}
              {/* Right Hindwing */}
              <path d="M 52 55 C 75 70, 75 90, 60 95 C 50 95, 52 75, 52 60 Z" fill={`url(#${id})`} stroke="white" strokeWidth="0.5" opacity="0.9" />
              {/* Left Hindwing */}
              <path d="M 48 55 C 25 70, 25 90, 40 95 C 50 95, 48 75, 48 60 Z" fill={`url(#${id})`} stroke="white" strokeWidth="0.5" opacity="0.9" />
              
              {/* Wing Details (Veins) */}
              <path d="M 48 50 Q 25 40 20 45" fill="none" stroke="white" strokeWidth="0.5" opacity="0.5" />
              <path d="M 52 50 Q 75 40 80 45" fill="none" stroke="white" strokeWidth="0.5" opacity="0.5" />

              {/* --- Body --- */}
              <ellipse cx="50" cy="55" rx="2.5" ry="15" fill="#3E2723" />
              
              {/* --- Antennae --- */}
              {/* Left Antenna */}
              <path d="M 48 45 C 40 35, 35 30, 30 35" fill="none" stroke="#3E2723" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="30" cy="35" r="1" fill="#3E2723" />
              
              {/* Right Antenna */}
              <path d="M 52 45 C 60 35, 65 30, 70 35" fill="none" stroke="#3E2723" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="70" cy="35" r="1" fill="#3E2723" />
          </MotionG>
       </svg>
    </MotionDiv>
  );
};

const SuccessParticles = () => {
  return (
    <div className="absolute inset-0 pointer-events-none z-50 flex items-center justify-center overflow-visible">
       {/* Exploding Stars */}
       {Array.from({ length: 12 }).map((_, i) => (
        <MotionDiv
          key={`star-${i}`}
          initial={{ scale: 0, opacity: 0, x: 0, y: 0, rotate: 0 }}
          animate={{ 
            scale: [0, 1.2, 0], 
            opacity: [1, 1, 0], 
            x: (Math.random() - 0.5) * 600, 
            y: (Math.random() - 0.5) * 400,
            rotate: Math.random() * 180
          }}
          transition={{ duration: 0.8 + Math.random() * 0.4, ease: "easeOut" }}
          className="absolute"
        >
          <Star 
            size={20 + Math.random() * 20} 
            className="text-yellow-400 fill-yellow-200 drop-shadow-md" 
          />
        </MotionDiv>
      ))}

      {/* Floating Sparkles */}
      {Array.from({ length: 15 }).map((_, i) => (
        <MotionDiv
          key={`sparkle-${i}`}
          initial={{ scale: 0, opacity: 0, x: 0, y: 0 }}
          animate={{ 
            scale: [0, 1.5, 0], 
            opacity: [1, 1, 0], 
            x: (Math.random() - 0.5) * 500, 
            y: (Math.random() - 0.5) * 500,
          }}
          transition={{ duration: 1 + Math.random() * 0.5, ease: "easeOut", delay: Math.random() * 0.2 }}
          className="absolute"
        >
           <Sparkles size={16 + Math.random() * 12} className="text-primary fill-white drop-shadow-sm" />
        </MotionDiv>
      ))}

      {/* Confetti Dots */}
      {Array.from({ length: 20 }).map((_, i) => (
        <MotionDiv
          key={`dot-${i}`}
          initial={{ scale: 0, opacity: 0, x: 0, y: 0 }}
          animate={{ 
            scale: [0, 1, 0], 
            opacity: [1, 1, 0], 
            x: (Math.random() - 0.5) * 500, 
            y: (Math.random() - 0.5) * 500
          }}
          transition={{ duration: 0.6 + Math.random() * 0.4, ease: "easeOut" }}
          className="absolute rounded-full shadow-sm"
          style={{
             width: 8 + Math.random() * 6,
             height: 8 + Math.random() * 6,
             backgroundColor: ['#F48FB1', '#4FC3F7', '#AED581', '#FFD54F', '#BA68C8'][i % 5]
          }}
        />
      ))}
    </div>
  );
};

const Lily: React.FC<{ color: string; delay: number; scale?: number }> = ({ color, delay, scale = 1 }) => (
  <MotionDiv 
    initial={{ scale: 0 }}
    animate={{ scale: scale, rotate: [0, 2, -2, 0] }}
    whileHover={{ 
        y: 120, // Move down (hide) on hover
        scale: 0.8,
        opacity: 0, 
        rotate: Math.random() > 0.5 ? 15 : -15,
        transition: { duration: 0.3, ease: "backIn" } 
    }}
    whileTap={{ 
        y: 120, // Move down (hide) on tap/touch
        scale: 0.8,
        opacity: 0, 
        rotate: Math.random() > 0.5 ? 15 : -15,
        transition: { duration: 0.2, ease: "backIn" } 
    }}
    transition={{ scale: { duration: 0.5, delay }, rotate: { duration: 4, repeat: Infinity, ease: "easeInOut" } }}
    className="relative -ml-4 md:-ml-6 inline-block align-bottom origin-bottom cursor-pointer pointer-events-auto"
    style={{ zIndex: Math.floor(Math.random() * 10) }}
  >
      <svg width="70" height="100" viewBox="0 0 70 100" className="drop-shadow-md overflow-visible">
          {/* Stem - longer and slightly curved */}
          <path d="M35 100 Q38 70 35 45" stroke="#81C784" strokeWidth="3" fill="none" />
          
          {/* Left Leaf - Detailed organic shape */}
          <path d="M35 85 C 20 85, 0 75, 5 60 C 15 65, 30 75, 35 80" fill="#66BB6A" stroke="#4CAF50" strokeWidth="0.5" />
          
          {/* Right Leaf - Detailed organic shape */}
          <path d="M35 90 C 50 90, 70 80, 65 65 C 55 70, 40 80, 35 85" fill="#66BB6A" stroke="#4CAF50" strokeWidth="0.5" />

          {/* Lily Flower Head - Centered and lowered to prevent cropping */}
          <g transform="translate(35, 45)">
             {/* Back Petals */}
             <path d="M0 10 Q-18 -15 -22 -25 Q0 -15 0 10" fill={color} filter="brightness(0.9)"/>
             <path d="M0 10 Q18 -15 22 -25 Q0 -15 0 10" fill={color} filter="brightness(0.9)"/>
             
             {/* Center Petal - Taller and more prominent */}
             <path d="M0 15 Q-12 -15 0 -38 Q12 -15 0 15" fill={color} />
             
             {/* Side Front Petals */}
             <path d="M0 15 Q-18 0 -28 -8 Q-8 8 0 15" fill={color} filter="brightness(1.1)"/>
             <path d="M0 15 Q18 0 28 -8 Q8 8 0 15" fill={color} filter="brightness(1.1)"/>

             {/* Stamen - Added center stamen */}
             <path d="M0 0 L-4 -18" stroke="#FFD54F" strokeWidth="1.5" />
             <circle cx="-4" cy="-18" r="2" fill="#FF6F00" />
             <path d="M0 0 L4 -18" stroke="#FFD54F" strokeWidth="1.5" />
             <circle cx="4" cy="-18" r="2" fill="#FF6F00" />
             <path d="M0 0 L0 -22" stroke="#FFD54F" strokeWidth="1.5" />
             <circle cx="0" cy="-22" r="2" fill="#FF6F00" />
          </g>
      </svg>
  </MotionDiv>
);

const CastleBackground = () => {
    const [isHovered, setIsHovered] = useState(false);

    // Variants for the flag waving animation
    const flagVariants = {
      idle: { 
        d: "M500 80 L500 40 L540 50 L500 60",
        transition: { duration: 0.5, ease: "easeInOut" }
      },
      waving: {
        d: [
            "M500 80 L500 40 L540 45 L500 60",
            "M500 80 L500 40 L540 60 L500 60",
            "M500 80 L500 40 L540 45 L500 60"
        ],
        transition: { 
            duration: 0.25, 
            repeat: Infinity, 
            ease: "linear" 
        }
      }
    };

    return (
      <div className="absolute inset-0 z-0 flex items-end justify-center pointer-events-none">
           {/* Allow pointer events only on the castle svg contents */}
           <svg viewBox="0 0 1000 600" className="w-full h-full" preserveAspectRatio="xMidYBottom">
               
               <MotionG 
                  className="cursor-pointer pointer-events-auto"
                  onHoverStart={() => setIsHovered(true)}
                  onHoverEnd={() => setIsHovered(false)}
               >
                 {/* Glow Effect Group */}
                 <MotionG
                    initial={{ filter: "drop-shadow(0px 0px 0px rgba(255, 215, 0, 0))" }}
                    animate={{ 
                        filter: isHovered 
                           ? "drop-shadow(0px 0px 20px rgba(255, 215, 0, 0.7))" 
                           : "drop-shadow(0px 0px 0px rgba(255, 215, 0, 0))" 
                    }}
                    transition={{ duration: 0.5 }}
                 >
                     {/* Central Keep */}
                     <path d="M350 600 L350 300 L650 300 L650 600 Z" className="text-purple-300 fill-current opacity-40" />
                     <path d="M400 300 L400 200 L600 200 L600 300 Z" className="text-purple-300 fill-current opacity-40" />
                     
                     {/* Main Tower Roof */}
                     <path d="M400 200 L500 80 L600 200 Z" fill="#90CAF9" opacity="0.7"/>
                     
                     {/* Side Towers */}
                     <rect x="200" y="350" width="100" height="250" className="text-purple-300 fill-current opacity-40" />
                     <path d="M200 350 L250 250 L300 350 Z" fill="#90CAF9" opacity="0.7"/>
                     
                     <rect x="700" y="350" width="100" height="250" className="text-purple-300 fill-current opacity-40" />
                     <path d="M700 350 L750 250 L800 350 Z" fill="#90CAF9" opacity="0.7"/>
                     
                     {/* Windows */}
                     <circle cx="500" cy="250" r="20" fill="white" opacity="0.5"/>
                     <rect x="235" y="400" width="30" height="50" rx="15" fill="white" opacity="0.5"/>
                     <rect x="735" y="400" width="30" height="50" rx="15" fill="white" opacity="0.5"/>
                 </MotionG>

                 {/* Flag - Vigorously waves on hover */}
                 <MotionPath 
                    variants={flagVariants}
                    animate={isHovered ? "waving" : "idle"}
                    stroke="#FF4081" 
                    strokeWidth="4" 
                    fill="#F48FB1"
                 />
               </MotionG>
           </svg>
      </div>
    );
};

// --- Generic Rabbit SVG Component ---
interface RabbitProps {
  state: 'idle' | 'hover' | 'celebrate' | 'sad' | 'worried';
  primaryColor: string; // Used for ears/details
  secondaryColor: string; // Used for tail/belly
  cheekColor: string;
}

const RabbitCharacter = ({ state, primaryColor, secondaryColor, cheekColor }: RabbitProps) => {
  // Animation Variants
  const blinkVariant = {
    open: { scaleY: 1 },
    closed: { scaleY: 0.1 }
  };

  // Expression Logic
  const isHappy = state === 'celebrate' || state === 'hover';
  const isWorried = state === 'worried';
  const isSad = state === 'sad';

  return (
    <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-xl overflow-visible pointer-events-none">
      {/* Tail - Wags in idle/celebrate */}
      <MotionG
        initial={{ rotate: 0 }}
        animate={state === 'celebrate' ? { rotate: [-15, 15, -15] } : { rotate: [-5, 5, -5] }}
        transition={{ duration: state === 'celebrate' ? 0.15 : 1, repeat: Infinity, ease: "easeInOut" }}
        style={{ originX: '150px', originY: '140px' }} 
      >
        <circle cx="155" cy="140" r="12" fill={secondaryColor} /> {/* Fluffy Tail */}
      </MotionG>

      {/* Main Body Group - Squashes and Stretches on Celebrate */}
      <MotionG
        animate={state === 'celebrate' ? { 
           y: [0, -40, 0],
           scaleY: [1, 1.1, 0.9, 1],
           scaleX: [1, 0.9, 1.1, 1]
        } : { y: 0, scale: 1 }}
        transition={state === 'celebrate' ? { duration: 0.5, times: [0, 0.4, 0.8, 1] } : {}}
        style={{ originX: '100px', originY: '120px' }}
      >
          {/* Feet */}
          <ellipse cx="70" cy="165" rx="15" ry="10" fill="#fff" />
          <ellipse cx="130" cy="165" rx="15" ry="10" fill="#fff" />

          {/* Body Shape */}
          <path d="M50 120 Q50 170 100 170 Q150 170 150 120 Q150 70 100 70 Q50 70 50 120" fill="#fff" />
          <ellipse cx="100" cy="130" rx="35" ry="30" fill={secondaryColor} opacity="0.5" /> {/* Belly */}

          {/* Ears Group */}
          {/* Left Ear */}
          <MotionG
             animate={state === 'celebrate' || state === 'hover' ? { rotate: [-10, 15, -10] } : isWorried ? { rotate: [-15, -5, -15] } : { rotate: [0, -5, 0, 0] }}
             transition={state === 'celebrate' || state === 'hover' || isWorried ? { duration: 0.2, repeat: Infinity } : { duration: 2, repeat: Infinity, repeatDelay: 1 }}
             style={{ originX: '75px', originY: '75px' }}
          >
             <ellipse cx="75" cy="40" rx="12" ry="35" fill="#fff" transform="rotate(-10 75 75)" />
             <ellipse cx="75" cy="40" rx="6" ry="25" fill={primaryColor} transform="rotate(-10 75 75)" />
          </MotionG>

          {/* Right Ear */}
          <MotionG
             animate={state === 'celebrate' || state === 'hover' ? { rotate: [10, -15, 10] } : isWorried ? { rotate: [15, 5, 15] } : { rotate: [0, 5, 0, 0] }}
             transition={state === 'celebrate' || state === 'hover' || isWorried ? { duration: 0.2, repeat: Infinity } : { duration: 3, repeat: Infinity, repeatDelay: 0.5 }}
             style={{ originX: '125px', originY: '75px' }}
          >
             <ellipse cx="125" cy="40" rx="12" ry="35" fill="#fff" transform="rotate(10 125 75)" />
             <ellipse cx="125" cy="40" rx="6" ry="25" fill={primaryColor} transform="rotate(10 125 75)" />
          </MotionG>

          {/* Face */}
          <g transform="translate(0, 10)">
              {/* Eyes */}
              <MotionG
                // Fix: explicit scaleY: 1 when worried ensures eyes don't stay 'closed' from blink animation
                animate={isWorried ? { scale: [1, 1.1, 1], scaleY: 1 } : (isHappy ? "open" : ["open", "closed", "open"])}
                variants={blinkVariant}
                transition={isWorried ? { scale: { duration: 0.3, repeat: Infinity } } : { duration: 0.2, repeat: Infinity, repeatDelay: 4 }}
                style={{ originY: '95px', originX: '100px' }}
              >
                 {isHappy ? (
                    // Happy Eyes (Arches)
                    <g key="happy-eyes">
                        <path d="M78 95 Q85 88 92 95" fill="none" stroke="#37474F" strokeWidth="2.5" strokeLinecap="round" />
                        <path d="M108 95 Q115 88 122 95" fill="none" stroke="#37474F" strokeWidth="2.5" strokeLinecap="round" />
                    </g>
                 ) : isWorried ? (
                    // Worried Eyes (Big circles, no pupils usually or wide open)
                    <g key="worried-eyes">
                        <circle cx="85" cy="95" r="7" fill="#fff" stroke="#37474F" strokeWidth="1.5" />
                        <circle cx="115" cy="95" r="7" fill="#fff" stroke="#37474F" strokeWidth="1.5" />
                        <circle cx="85" cy="95" r="2" fill="#37474F" />
                        <circle cx="115" cy="95" r="2" fill="#37474F" />
                    </g>
                 ) : (
                    // Normal/Sad Eyes
                    <g key="normal-eyes">
                        <circle cx="85" cy="95" r="5" fill="#37474F" />
                        <circle cx="115" cy="95" r="5" fill="#37474F" />
                        <circle cx="87" cy="93" r="2" fill="#fff" />
                        <circle cx="117" cy="93" r="2" fill="#fff" />
                        {isSad && (
                            // Sad eyebrows/lids
                            <g stroke="#37474F" strokeWidth="1.5" strokeLinecap="round">
                                <path d="M80 88 L90 92" />
                                <path d="M120 88 L110 92" />
                            </g>
                        )}
                    </g>
                 )}
              </MotionG>

              {/* Cheeks */}
              <circle cx="75" cy="105" r="6" fill={cheekColor} opacity="0.6" />
              <circle cx="125" cy="105" r="6" fill={cheekColor} opacity="0.6" />

              {/* Nose & Mouth */}
              <path d="M96 102 Q100 105 104 102" fill="none" stroke={primaryColor} strokeWidth="2" strokeLinecap="round" />
              <path d="M100 105 L100 110" fill="none" stroke="#37474F" strokeWidth="1.5" />
              
              {isHappy ? (
                  // Happy Mouth (Open D shape)
                   <path key="happy-mouth" d="M92 110 Q100 118 108 110" fill="#FF8A80" stroke="#37474F" strokeWidth="1" strokeLinecap="round" />
              ) : isWorried ? (
                  // Worried Mouth (O shape or wiggle)
                   <ellipse key="worried-mouth" cx="100" cy="113" rx="4" ry="5" fill="none" stroke="#37474F" strokeWidth="1.5" />
              ) : isSad ? (
                  // Sad Mouth
                   <path key="sad-mouth" d="M92 114 Q100 110 108 114" fill="none" stroke="#37474F" strokeWidth="1.5" strokeLinecap="round" />
              ) : (
                  // Idle Mouth
                   <path key="idle-mouth" d="M92 110 Q100 115 108 110" fill="none" stroke="#37474F" strokeWidth="1.5" strokeLinecap="round" />
              )}
          </g>
      </MotionG>
    </svg>
  );
};

const PRAISE_WORDS = [
  "Good Job!", "Excellent!", "Hebat!", "Keren!", "Luar Biasa!", 
  "Nice!", "Mantap!", "Jagoan!", "Super!", "Cerdas!", "Waw!", "Amazing!"
];

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.INTRO);
  const [playerState, setPlayerState] = useState<PlayerState>({
    currentLevel: 1,
    score: 0,
    lives: INITIAL_LIVES
  });
  
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [questionsAnsweredInLevel, setQuestionsAnsweredInLevel] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [clue, setClue] = useState<string>('');
  const [isShaking, setIsShaking] = useState(false);
  const [praise, setPraise] = useState({ ruby: 'Yey!', raby: 'Hore!' });
  
  // Hover states
  const [rubyHovered, setRubyHovered] = useState(false);
  const [rabyHovered, setRabyHovered] = useState(false);

  // Drag States for Speech Bubble Logic
  const [rubyDragState, setRubyDragState] = useState<'idle' | 'slow' | 'fast'>('idle');
  const [rabyDragState, setRabyDragState] = useState<'idle' | 'slow' | 'fast'>('idle');
  
  const inputRef = useRef<HTMLInputElement>(null);

  // --- Interactive Physics ---
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  // Ruby Physics
  const rubySpringConfig = { damping: 15, stiffness: 80, mass: 0.8 };
  const rubyX = useSpring(mouseX, rubySpringConfig);
  const rubyY = useSpring(mouseY, rubySpringConfig);
  
  // Banking Effect (Rotation based on position relative to center)
  // When X moves left (negative), rotate slightly left (negative).
  const rubyRotate = useTransform(rubyX, [-200, 200], [-10, 10]);

  // Raby Physics (Slightly different for variety)
  const rabySpringConfig = { damping: 18, stiffness: 70, mass: 1 };
  const rabyX = useSpring(mouseX, rabySpringConfig);
  const rabyY = useSpring(mouseY, rabySpringConfig);

  // Raby Banking
  const rabyRotate = useTransform(rabyX, [-200, 200], [-10, 10]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (gameState === GameState.PLAYING) {
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      // Calculate offset - increased sensitivity (divider changed from 25 to 12)
      // This makes them fly closer to the mouse
      mouseX.set((e.clientX - centerX) / 12); 
      mouseY.set((e.clientY - centerY) / 12);
    }
  };

  // Drag Handlers
  const handleDrag = (info: PanInfo, setDragState: React.Dispatch<React.SetStateAction<'idle' | 'slow' | 'fast'>>) => {
    const velocity = Math.hypot(info.velocity.x, info.velocity.y);
    // Thresholds for fast drag
    if (velocity > 800) {
        setDragState('fast');
    } else if (velocity > 10) {
        setDragState('slow');
    }
  };

  const handleDragEnd = (setDragState: React.Dispatch<React.SetStateAction<'idle' | 'slow' | 'fast'>>) => {
    setDragState('idle');
  };

  // --- Game Loop Logic ---

  const startGame = () => {
    setPlayerState({ currentLevel: 1, score: 0, lives: INITIAL_LIVES });
    setGameState(GameState.PLAYING);
    startLevel(1);
  };

  const startLevel = (level: number) => {
    setQuestionsAnsweredInLevel(0);
    setPlayerState(prev => ({ ...prev, currentLevel: level, lives: INITIAL_LIVES }));
    loadNextQuestion(level);
  };

  const loadNextQuestion = (level: number) => {
    const q = generateQuestion(level);
    setCurrentQuestion(q);
    setUserAnswer('');
    setFeedback('idle');
    setClue('');
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  // Helper to generate a hint based on the current question
  const generateClue = (q: Question) => {
    if (q.isWordProblem) return "Baca ceritanya pelan-pelan..."; 
    if (!q.operator) return "Coba hitung lagi!";

    const { operandA, operandB, operator, answer } = q;
    const a = operandA || 0;
    const b = operandB || 0;

    switch(operator) {
      case Operator.ADD:
        return `Coba hitung maju dari ${Math.max(a, b)}`;
      case Operator.SUBTRACT:
        return `Ingat, ? + ${b} = ${a}`;
      case Operator.MULTIPLY:
        return `${a} kelipatan ${b}`;
      case Operator.DIVIDE:
        return `${b} kali berapa hasilnya ${a}?`;
      default:
        return "Jangan menyerah!";
    }
  };

  const handleAnswerSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!currentQuestion || feedback !== 'idle') return;

    const numAnswer = parseInt(userAnswer);
    if (isNaN(numAnswer)) return;

    if (numAnswer === currentQuestion.answer) {
      // Pick random praise words
      const rubyPraise = PRAISE_WORDS[Math.floor(Math.random() * PRAISE_WORDS.length)];
      const rabyPraise = PRAISE_WORDS[Math.floor(Math.random() * PRAISE_WORDS.length)];
      setPraise({ ruby: rubyPraise, raby: rabyPraise });

      setFeedback('correct');
      setClue('');
      setTimeout(() => {
        handleCorrectAnswer();
      }, 1500);
    } else {
      setFeedback('wrong');
      
      // Set clue for Ruby to say
      setClue(generateClue(currentQuestion));

      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 400);
      
      const newLives = playerState.lives - 1;
      setPlayerState(prev => ({ ...prev, lives: newLives }));

      if (newLives <= 0) {
        setTimeout(() => {
            setGameState(GameState.GAME_OVER);
        }, 1000);
      } else {
        setTimeout(() => {
            setUserAnswer('');
            setFeedback('idle');
            // Keep clue visible until user types again or for a bit? 
            // Currently logic resets feedback to idle, but let's keep clue until next question or user starts typing?
            // Actually, for simplicity, let's keep clue visible until they get it right or next attempt.
            inputRef.current?.focus();
        }, 2000); // Give more time to read the clue
      }
    }
  };

  const handleCorrectAnswer = () => {
    const nextCount = questionsAnsweredInLevel + 1;
    setQuestionsAnsweredInLevel(nextCount);
    setPlayerState(prev => ({ ...prev, score: prev.score + 10 }));

    if (nextCount >= QUESTIONS_PER_LEVEL) {
      if (playerState.currentLevel >= MAX_LEVELS) {
        setGameState(GameState.VICTORY);
      } else {
        setGameState(GameState.LEVEL_COMPLETE);
      }
    } else {
      loadNextQuestion(playerState.currentLevel);
    }
  };

  const nextLevel = () => {
    setGameState(GameState.PLAYING);
    startLevel(playerState.currentLevel + 1);
  };

  // Determine Character States
  const getRabbitState = (isHovered: boolean, dragState: 'idle' | 'slow' | 'fast') => {
    if (dragState === 'fast') return 'worried';
    if (dragState === 'slow') return 'celebrate';
    if (feedback === 'correct') return 'celebrate';
    if (feedback === 'wrong') return 'sad'; 
    if (isHovered) return 'hover'; // Triggers waving animation in RabbitCharacter
    return 'idle';
  };

  // Helper for Speech Bubble Text
  const getBubbleText = (
      dragState: 'idle' | 'slow' | 'fast', 
      isHovered: boolean, 
      defaultText: string,
      correctText: string,
      clueText: string
    ) => {
      if (dragState === 'fast') return "Hey pelan-pelan!";
      if (dragState === 'slow') return "Waw! ini sangat menyenangkan";
      if (clueText) return clueText;
      if (feedback === 'correct') return correctText;
      if (isHovered) return "Halo!"; // Interaction response
      return feedback !== 'idle' ? '...' : ''; // Hide if idle unless clued
  };

  // --- Background & Layout Wrappers ---

  const DecorationLayer = () => (
    <>
      <BackgroundSparkles />
      
      {/* Butterflies - Varied Gradient Colors & Sizes, More Diverse & Graceful */}
      <Butterfly primaryColor="#FF80AB" secondaryColor="#FFEB3B" delay={0} duration={12} top="10%" left="15%" size={70} />
      <Butterfly primaryColor="#4FC3F7" secondaryColor="#B388FF" delay={1} duration={14} top="20%" left="85%" size={60} />
      <Butterfly primaryColor="#FFD54F" secondaryColor="#FF6E40" delay={2} duration={10} top="60%" left="5%" size={70} />
      <Butterfly primaryColor="#69F0AE" secondaryColor="#40C4FF" delay={3} duration={16} top="15%" left="50%" size={50} />
      <Butterfly primaryColor="#E040FB" secondaryColor="#448AFF" delay={4} duration={13} top="70%" left="90%" size={65} />
      
      {/* Additional Butterflies for density */}
      <Butterfly primaryColor="#FF5722" secondaryColor="#FFAB00" delay={1.5} duration={15} top="35%" left="8%" size={55} />
      <Butterfly primaryColor="#00E5FF" secondaryColor="#64FFDA" delay={2.5} duration={11} top="25%" left="75%" size={75} />
      <Butterfly primaryColor="#FF4081" secondaryColor="#C51162" delay={0.5} duration={17} top="50%" left="20%" size={50} />
      <Butterfly primaryColor="#EEFF41" secondaryColor="#76FF03" delay={3.5} duration={12} top="85%" left="60%" size={85} />
      <Butterfly primaryColor="#536DFE" secondaryColor="#FF4081" delay={1.2} duration={14} top="5%" left="40%" size={45} />
      
      {/* More vivid and diverse variants */}
      <Butterfly primaryColor="#F48FB1" secondaryColor="#81D4FA" delay={5} duration={18} top="45%" left="88%" size={58} />
      <Butterfly primaryColor="#CE93D8" secondaryColor="#A5D6A7" delay={6} duration={15} top="80%" left="12%" size={62} />


      {/* Flower Garden Footer - DENSE Lilies with Interaction */}
      <div className="fixed bottom-0 left-0 w-full h-24 pointer-events-none z-40 overflow-hidden">
         {/* Green grass gradient backing */}
         <div className="absolute bottom-0 w-full h-12 bg-gradient-to-t from-green-300 via-green-100 to-transparent opacity-80"></div>
         
         {/* Increased width to 150% and count to 80 for density, reduced scale */}
         <div className="flex items-end justify-center w-[150%] -ml-[25%] whitespace-nowrap pointer-events-auto">
            {Array.from({ length: 80 }).map((_, i) => {
                const colors = ["#F06292", "#BA68C8", "#FFD54F", "#4FC3F7", "#FF8A65", "#FFF176", "#F48FB1", "#CE93D8", "#4DD0E1"];
                const color = colors[i % colors.length];
                const delay = Math.random() * 2;
                // Reduced scale: was 0.8 + rand*0.4, now 0.4 + rand*0.3
                const scale = 0.4 + Math.random() * 0.3;
                
                return (
                    <Lily key={i} color={color} delay={delay} scale={scale} />
                );
            })}
         </div>
      </div>
    </>
  );

  // --- Renders ---
  
  // Render current screen content based on gameState
  const renderContent = () => {
    switch(gameState) {
      case GameState.INTRO:
        return (
          <div className="min-h-screen flex items-center justify-center bg-white relative overflow-hidden">
            <CastleBackground />
            <DecorationLayer />
            
            <MotionDiv 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white/60 backdrop-blur-sm p-8 md:p-10 rounded-[3rem] shadow-2xl max-w-2xl w-full text-center border-4 border-white/50 z-10 mx-4 relative"
            >
              <div className="mb-4 flex flex-col items-center">
                <h1 className="font-serif text-4xl md:text-6xl text-primary font-bold mb-2 drop-shadow-sm">Mathafantastic</h1>
                <p className="font-sans text-gray-600 font-bold text-lg tracking-wide">Petualangan Matematika Kerajaan</p>
              </div>

              <div className="flex justify-center items-end gap-1 md:gap-8 mb-8 mt-6">
                <MotionDiv 
                  animate={{ y: [0, -5, 0] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="w-14 h-14 md:w-40 md:h-40"
                >
                    <RabbitCharacter state="idle" primaryColor="#F48FB1" secondaryColor="#FCE4EC" cheekColor="#F8BBD0" />
                </MotionDiv>

                <MotionDiv 
                  animate={{ y: [0, -3, 0], scale: [1, 1.02, 1] }}
                  transition={{ repeat: Infinity, duration: 3 }}
                  className="w-24 h-24 md:w-32 md:h-32 -mb-2 z-10 filter drop-shadow-lg"
                >
                    <ArmoredPrinceAvatar />
                </MotionDiv>

                <MotionDiv 
                  animate={{ y: [0, -6, 0] }}
                  transition={{ repeat: Infinity, duration: 4, delay: 0.5, ease: "easeInOut" }}
                  className="w-24 h-24 md:w-32 md:h-32 -mb-2 z-10 filter drop-shadow-lg"
                >
                    <PrincessAvatar />
                </MotionDiv>

                <MotionDiv 
                  animate={{ y: [0, -5, 0] }}
                  transition={{ repeat: Infinity, duration: 2, delay: 1 }}
                  className="w-14 h-14 md:w-40 md:h-40"
                >
                    <RabbitCharacter state="idle" primaryColor="#4FC3F7" secondaryColor="#E1F5FE" cheekColor="#B3E5FC" />
                </MotionDiv>
              </div>

              <p className="font-sans text-gray-700 font-medium mb-8 max-w-md mx-auto">
                Bantu <b>Pangeran Leo</b> dan <b>Putri Glicya</b> menyelesaikan teka-teki istana bersama kelinci ajaib mereka!
              </p>

              <Button onClick={startGame} className="text-xl px-16 py-4 shadow-xl hover:shadow-primary/30 transition-all bg-primary hover:bg-red-300 text-white">
                <span className="flex items-center gap-3 font-bold"><Play size={28} fill="currentColor"/> MULAI PETUALANGAN</span>
              </Button>
            </MotionDiv>
          </div>
        );

      case GameState.PLAYING:
        const rubyText = getBubbleText(rubyDragState, rubyHovered, 'Halo!', praise.ruby, clue);
        const rabyText = getBubbleText(rabyDragState, rabyHovered, 'Hai!', praise.raby, '');

        return (
          <div 
            className="min-h-screen bg-white relative flex flex-col items-center justify-center overflow-hidden"
            onMouseMove={handleMouseMove}
          >
            <DecorationLayer />
            
            <div className="mt-8 ml-8 md:mt-0 md:ml-0">
                <CharacterProfile 
                    name="Pangeran Leo" 
                    lives={playerState.lives} 
                    level={playerState.currentLevel} 
                />
            </div>
            <ProgressBar currentLevel={playerState.currentLevel} />

            <div className="w-full max-w-[90rem] px-4 flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-4 z-10 mt-14 md:mt-20 lg:mt-0 pb-20 md:pb-32 lg:pb-0">
              {/* Mobile/Tablet Rabbits */}
              <div className="flex lg:hidden gap-4 md:gap-12 justify-center w-full order-1 mb-4">
                <MotionDiv 
                    className="w-36 h-36 md:w-60 md:h-60 relative touch-none"
                    drag
                    dragConstraints={{ left: -100, right: 100, top: -100, bottom: 200 }}
                    whileDrag={{ scale: 1.1, zIndex: 50 }}
                    onDragStart={() => setRubyHovered(true)}
                    onDrag={(e: any, info: PanInfo) => handleDrag(info, setRubyDragState)}
                    onDragEnd={() => {
                        setRubyHovered(false);
                        handleDragEnd(setRubyDragState);
                    }}
                    onTap={() => setRubyHovered(true)} // Allow touch tap interaction
                >
                    <MotionDiv 
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ 
                        opacity: (rubyText) ? 1 : 0, 
                        scale: (rubyText) ? 1 : 0,
                        y: (rubyText) ? -10 : 0
                      }}
                      className="absolute -top-14 md:-top-20 left-0 w-max max-w-[150px] md:max-w-[200px] bg-white p-2 md:p-4 rounded-xl rounded-bl-none shadow-md border border-pink-200 text-xs md:text-sm font-sans text-pink-500 font-bold z-20 text-center leading-tight pointer-events-none"
                    >
                        {rubyText}
                    </MotionDiv>

                    <RabbitCharacter state={getRabbitState(rubyHovered, rubyDragState)} primaryColor="#F48FB1" secondaryColor="#FCE4EC" cheekColor="#F8BBD0" />
                </MotionDiv>
                
                <MotionDiv 
                    className="w-36 h-36 md:w-60 md:h-60 relative touch-none"
                    drag
                    dragConstraints={{ left: -100, right: 100, top: -100, bottom: 200 }}
                    whileDrag={{ scale: 1.1, zIndex: 50 }}
                    onDragStart={() => setRabyHovered(true)}
                    onDrag={(e: any, info: PanInfo) => handleDrag(info, setRabyDragState)}
                    onDragEnd={() => {
                        setRabyHovered(false);
                        handleDragEnd(setRabyDragState);
                    }}
                    onTap={() => setRabyHovered(true)}
                >
                      <MotionDiv 
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ 
                        opacity: (rabyText) ? 1 : 0, 
                        scale: (rabyText) ? 1 : 0,
                        y: (rabyText) ? -10 : 0
                      }}
                      className="absolute -top-14 md:-top-20 right-0 w-max max-w-[150px] md:max-w-[200px] bg-white p-2 md:p-4 rounded-xl rounded-br-none shadow-md border border-blue-200 text-xs md:text-sm font-sans text-blue-500 font-bold z-20 text-center leading-tight pointer-events-none"
                    >
                        {rabyText}
                    </MotionDiv>

                    <RabbitCharacter state={getRabbitState(rabyHovered, rabyDragState)} primaryColor="#4FC3F7" secondaryColor="#E1F5FE" cheekColor="#B3E5FC" />
                </MotionDiv>
              </div>

              {/* Desktop Ruby - Enhanced Physics */}
              <MotionDiv 
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="hidden lg:flex flex-col items-center shrink-0 relative order-1"
                style={{ x: rubyX, y: rubyY, rotate: rubyRotate }} // Applied banking rotation
              >
                <MotionDiv
                    drag
                    dragConstraints={{ left: -100, right: 300, top: -100, bottom: 100 }}
                    whileHover={{ scale: 1.05, cursor: 'grab' }}
                    whileDrag={{ scale: 1.1, cursor: 'grabbing', zIndex: 50 }}
                    onHoverStart={() => setRubyHovered(true)}
                    onHoverEnd={() => setRubyHovered(false)}
                    onDragStart={() => setRubyHovered(true)}
                    onDrag={(e: any, info: PanInfo) => handleDrag(info, setRubyDragState)}
                    onDragEnd={() => {
                        setRubyHovered(false);
                        handleDragEnd(setRubyDragState);
                    }}
                    className="lg:w-[500px] lg:h-[500px] flex items-center justify-center filter drop-shadow-xl relative"
                >
                    <MotionDiv 
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ 
                        opacity: (rubyText) ? 1 : 0, 
                        scale: (rubyText) ? 1 : 0,
                        y: (rubyText) ? -10 : 0
                      }}
                      className="absolute -top-16 right-20 w-max max-w-[250px] bg-white p-4 rounded-3xl rounded-bl-none shadow-md border border-pink-200 text-base font-sans text-pink-500 font-bold z-20 text-center pointer-events-none"
                    >
                        {rubyText}
                    </MotionDiv>

                    <RabbitCharacter 
                        state={getRabbitState(rubyHovered, rubyDragState)} 
                        primaryColor="#F48FB1" 
                        secondaryColor="#FCE4EC" 
                        cheekColor="#F8BBD0"
                    />
                </MotionDiv>
              </MotionDiv>

              {/* Question Area */}
              <div className="w-full max-w-2xl lg:max-w-3xl relative order-2">
                {feedback === 'correct' && <SuccessParticles />}
                <Parchment isShaking={isShaking}>
                  <div className="mb-1 md:mb-2 text-gray-400 font-serif font-bold uppercase tracking-widest text-[10px] md:text-xs">
                    Pertanyaan {questionsAnsweredInLevel + 1} / {QUESTIONS_PER_LEVEL}
                  </div>
                  
                  <h2 className={`font-sans font-bold text-gray-700 mb-4 md:mb-8 landscape:mb-2 ${currentQuestion?.isWordProblem ? 'text-lg md:text-2xl text-left leading-tight' : 'text-4xl md:text-6xl landscape:text-3xl text-primary'}`}>
                    {currentQuestion?.text}
                  </h2>

                  <form onSubmit={handleAnswerSubmit} className="flex flex-col items-center gap-4 md:gap-6 landscape:gap-3">
                    <input
                      ref={inputRef}
                      type="number"
                      inputMode="numeric"
                      value={userAnswer}
                      onChange={(e) => setUserAnswer(e.target.value)}
                      disabled={feedback !== 'idle' && feedback !== 'wrong'} 
                      onKeyDown={() => { if(feedback === 'wrong') { setFeedback('idle'); setClue(''); } }}
                      placeholder="?"
                      className={`w-28 md:w-48 landscape:w-32 text-center text-2xl md:text-4xl landscape:text-2xl font-bold py-2 md:py-3 landscape:py-1 border-b-4 bg-transparent outline-none transition-colors
                        ${feedback === 'correct' ? 'border-green-400 text-green-500' : 
                          feedback === 'wrong' ? 'border-red-400 text-red-500' : 'border-gray-200 text-gray-600 focus:border-primary'}
                      `}
                    />
                    
                    <Button 
                        type="submit" 
                        disabled={!userAnswer || feedback === 'correct'}
                        className={`${feedback === 'correct' ? '!bg-green-400 !border-green-400' : ''}`}
                    >
                        {feedback === 'correct' ? <Check size={24} /> : feedback === 'wrong' ? 'Coba Lagi' : 'Jawab'}
                    </Button>
                  </form>
                </Parchment>
              </div>

              {/* Desktop Raby - Enhanced Physics */}
              <MotionDiv 
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="hidden lg:flex flex-col items-center shrink-0 relative order-3"
                style={{ x: rabyX, y: rabyY, rotate: rabyRotate }} // Applied banking rotation
              >
                <MotionDiv
                    drag
                    dragConstraints={{ left: -300, right: 100, top: -100, bottom: 100 }}
                    whileHover={{ scale: 1.05, cursor: 'grab' }}
                    whileDrag={{ scale: 1.1, cursor: 'grabbing', zIndex: 50 }}
                    onHoverStart={() => setRabyHovered(true)}
                    onHoverEnd={() => setRabyHovered(false)}
                    onDragStart={() => setRabyHovered(true)}
                    onDrag={(e: any, info: PanInfo) => handleDrag(info, setRabyDragState)}
                    onDragEnd={() => {
                        setRabyHovered(false);
                        handleDragEnd(setRabyDragState);
                    }}
                    className="lg:w-[500px] lg:h-[500px] flex items-center justify-center filter drop-shadow-xl relative"
                >
                    <MotionDiv 
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ 
                        opacity: (rabyText) ? 1 : 0, 
                        scale: (rabyText) ? 1 : 0,
                        y: (rabyText) ? -10 : 0
                      }}
                      className="absolute -top-16 left-20 w-max max-w-[250px] bg-white p-4 rounded-3xl rounded-br-none shadow-md border border-blue-200 text-base font-sans text-blue-500 font-bold z-20 pointer-events-none"
                    >
                        {rabyText}
                    </MotionDiv>

                    <RabbitCharacter 
                        state={getRabbitState(rabyHovered, rabyDragState)} 
                        primaryColor="#4FC3F7" 
                        secondaryColor="#E1F5FE" 
                        cheekColor="#B3E5FC"
                    />
                </MotionDiv>
              </MotionDiv>

            </div>
          </div>
        );

      case GameState.LEVEL_COMPLETE:
        const levelInfo = LEVEL_CONFIGS.find(l => l.level === playerState.currentLevel);
        return (
          <div className="min-h-screen bg-white/80 backdrop-blur-sm flex items-center justify-center p-4">
            <DecorationLayer />
            <MotionDiv 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white p-10 rounded-[2.5rem] shadow-2xl max-w-md w-full text-center border-4 border-primary z-20"
            >
              <div className="mx-auto mb-4 w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                <Check size={40} className="text-green-500" />
              </div>
              <h2 className="font-serif text-3xl text-gray-700 font-bold mb-2">Hebat!</h2>
              <p className="font-sans text-gray-500 mb-6">
                Kamu berhasil melewati <span className="font-bold text-primary">{levelInfo?.description}</span>.
              </p>
              <div className="flex justify-center mb-8">
                <div className="flex gap-2">
                  {[1,2,3].map(i => (
                      <MotionDiv 
                        key={i}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: i * 0.2 }}
                      >
                        <Star size={32} className="text-yellow-400 fill-yellow-400" />
                      </MotionDiv>
                  ))}
                </div>
              </div>
              <Button onClick={nextLevel} fullWidth className="text-lg">
                <span className="flex items-center justify-center gap-2">Lanjut <ArrowRight size={20}/></span>
              </Button>
            </MotionDiv>
          </div>
        );

      case GameState.GAME_OVER:
        return (
          <div className="min-h-screen bg-black/70 flex items-center justify-center p-4">
            <MotionDiv 
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="bg-white p-8 rounded-2xl shadow-2xl max-w-md w-full text-center border-t-8 border-primary"
            >
              <h2 className="font-serif text-3xl text-gray-700 font-bold mb-4">Yah, kalah...</h2>
              <p className="font-sans text-gray-500 mb-8">
                Jangan sedih! Ayo kita coba lagi.
              </p>
              <Button 
                onClick={() => {
                    setGameState(GameState.PLAYING);
                    startLevel(playerState.currentLevel);
                }} 
                variant="secondary" 
                fullWidth 
                className="!bg-gray-100 !text-gray-600 !border-gray-300 hover:!bg-gray-200"
              >
                <span className="flex items-center justify-center gap-2"><RotateCcw size={20}/> Ulangi Level</span>
              </Button>
            </MotionDiv>
          </div>
        );

      case GameState.VICTORY:
        return (
          <div className="min-h-screen bg-gradient-to-br from-blue-100 to-pink-100 flex items-center justify-center p-4 relative overflow-hidden">
            <DecorationLayer />
            {/* Confetti */}
            <div className="absolute inset-0">
                {Array.from({length: 50}).map((_, i) => (
                    <MotionDiv
                        key={i}
                        className="absolute w-3 h-3 rounded-full"
                        style={{ backgroundColor: ['#FFB7B2', '#B5EAD7', '#E2F0CB', '#C7CEEA'][i % 4] }}
                        initial={{ 
                            x: Math.random() * window.innerWidth, 
                            y: -10 
                        }}
                        animate={{ 
                            y: window.innerHeight + 10,
                            x: Math.random() * window.innerWidth 
                        }}
                        transition={{ 
                            repeat: Infinity, 
                            duration: Math.random() * 3 + 2,
                            delay: Math.random() * 2
                        }}
                    />
                ))}
            </div>

            <MotionDiv 
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white/90 backdrop-blur p-10 rounded-[3rem] shadow-2xl max-w-lg w-full text-center border-8 border-white ring-4 ring-primary relative z-10"
            >
              <div className="mb-6">
                <h1 className="font-serif text-4xl md:text-5xl text-primary font-bold mb-2">Selamat!</h1>
                <div className="h-1 w-24 bg-secondary mx-auto rounded-full"></div>
              </div>
              
              <p className="font-sans text-xl text-gray-600 mb-8">
                Pangeran Leo dan Putri Glicya akhirnya bertemu!
              </p>
              
              <div className="bg-gray-50 p-6 rounded-3xl mb-8 border border-gray-100">
                <p className="font-serif text-gray-400 font-bold uppercase text-sm tracking-wider">Total Skor</p>
                <p className="text-6xl font-bold text-primary">{playerState.score}</p>
              </div>

              <Button onClick={startGame} className="text-xl px-10 py-4 shadow-xl hover:shadow-2xl">
                Main Lagi
              </Button>
            </MotionDiv>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <>
      {/* Audio Removed */}
      {renderContent()}
    </>
  );
};

export default App;