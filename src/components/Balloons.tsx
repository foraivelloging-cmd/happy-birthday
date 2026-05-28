import { motion, AnimatePresence } from 'motion/react';
import { useEffect, useState, useRef } from 'react';

const COLORS = [
  { bg: 'bg-red-400', tie: 'border-b-red-400' },
  { bg: 'bg-blue-400', tie: 'border-b-blue-400' },
  { bg: 'bg-green-400', tie: 'border-b-green-400' },
  { bg: 'bg-yellow-400', tie: 'border-b-yellow-400' },
  { bg: 'bg-pink-400', tie: 'border-b-pink-400' },
  { bg: 'bg-purple-400', tie: 'border-b-purple-400' },
  { bg: 'bg-orange-400', tie: 'border-b-orange-400' },
  { bg: 'bg-teal-400', tie: 'border-b-teal-400' }
];

interface Balloon {
  id: number;
  x: number;
  delay: number;
  duration: number;
  size: number;
  color: { bg: string; tie: string };
  drift: number;
}

export function Balloons() {
  const [balloons, setBalloons] = useState<Balloon[]>([]);

  useEffect(() => {
    // Generate an array of random balloons
    const newBalloons = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // random start horizontal position (percentage)
      delay: Math.random() * 15, // random delay before starting
      duration: Math.random() * 8 + 12, // 12 to 20 seconds to float up
      size: Math.random() * 25 + 40, // 40px to 65px width
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      drift: Math.random() * 40 - 20 // random horizontal drift
    }));
    setBalloons(newBalloons);
  }, []);

  const playPopSound = () => {
    const audio = new Audio("https://actions.google.com/sounds/v1/cartoon/pop.ogg");
    audio.volume = 0.6;
    audio.play().catch(() => {});
  };

  const popBalloon = (id: number) => {
    playPopSound();
    setBalloons(prev => prev.filter(b => b.id !== id));
  };

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <AnimatePresence>
        {balloons.map((b) => (
          <motion.div
            key={b.id}
            className="absolute bottom-0 pointer-events-auto"
            style={{ left: `${b.x}%` }}
            initial={{ y: '100vh', opacity: 0 }}
            animate={{
              y: '-120vh',
              opacity: [0, 0.9, 0.9, 0],
              x: [0, b.drift, -b.drift, 0]
            }}
            exit={{ scale: 0, opacity: 0, transition: { duration: 0.2 } }}
            transition={{
              y: {
                duration: b.duration,
                repeat: Infinity,
                delay: b.delay,
                ease: 'linear'
              },
              opacity: {
                duration: b.duration,
                repeat: Infinity,
                delay: b.delay,
                times: [0, 0.05, 0.9, 1]
              },
              x: {
                duration: b.duration / 2,
                repeat: Infinity,
                repeatType: 'mirror',
                ease: 'easeInOut',
                delay: b.delay
              }
            }}
          >
            {/* Balloon Body */}
            <motion.div
              onClick={() => popBalloon(b.id)}
              whileHover={{ 
                scale: 1.15, 
                y: -10,
                rotate: [0, -5, 5, -5, 0], 
                transition: { rotate: { repeat: Infinity, duration: 0.5 } } 
              }}
              whileTap={{ scale: 0.9 }}
              className={`relative rounded-[50%] ${b.color.bg} shadow-inner opacity-80 backdrop-blur-sm cursor-pointer`}
              style={{
                width: b.size,
                height: b.size * 1.25,
                borderRadius: '50% 50% 50% 50% / 40% 40% 60% 60%'
              }}
            >
              {/* Balloon Highlight */}
              <div className="absolute top-2 left-2 w-1/4 h-1/4 bg-white/30 rounded-full blur-[2px] rotate-[-45deg]" />
              
              {/* Balloon Tie */}
              <div
                className={`absolute -bottom-[5px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[5px] border-r-[5px] border-b-[8px] border-l-transparent border-r-transparent ${b.color.tie}`}
              />
              {/* Balloon String */}
              <div className="absolute top-[100%] left-1/2 -translate-x-1/2 w-[1px] h-[80px] bg-slate-400/40 pointer-events-none" />
            </motion.div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
