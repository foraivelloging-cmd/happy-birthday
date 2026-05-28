import { motion, AnimatePresence } from 'motion/react';
import { useEffect, useState } from 'react';
import { Heart, Sparkles, Snowflake, Flower } from 'lucide-react';

interface FloatingItem {
  id: number;
  x: number;
  delay: number;
  duration: number;
  size: number;
  color: string;
  char?: string;
}

const COLORS_DICT: Record<string, string[]> = {
  hearts: ['text-red-400', 'text-pink-400', 'text-rose-400', 'text-red-500', 'text-pink-500'],
  balloons: ['text-blue-400', 'text-pink-400', 'text-violet-400', 'text-yellow-400', 'text-red-400', 'text-indigo-400'],
  stars: ['text-amber-300', 'text-yellow-200', 'text-amber-400', 'text-yellow-300', 'text-orange-200'],
  sakura: ['text-pink-200', 'text-pink-300', 'text-rose-200', 'text-rose-300', 'text-pink-400'],
  snow: ['text-sky-100', 'text-blue-100', 'text-slate-100', 'text-white', 'text-sky-50']
};

interface FloatingHeartsProps {
  effect?: string;
}

export function FloatingHearts({ effect = 'hearts' }: FloatingHeartsProps) {
  const [items, setItems] = useState<FloatingItem[]>([]);

  useEffect(() => {
    const listColors = COLORS_DICT[effect] || COLORS_DICT['hearts'];
    const balloonsEmojis = ['🎈', '🎈', '🎈', '🫧', '🎈'];
    
    const newItems = Array.from({ length: 32 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // random start horizontal position (percentage)
      delay: Math.random() * 10,
      duration: Math.random() * 6 + 10, // 10 to 16 seconds to float up
      size: Math.random() * 24 + 16, // 16px to 40px
      color: listColors[Math.floor(Math.random() * listColors.length)],
      char: effect === 'balloons' ? balloonsEmojis[Math.floor(Math.random() * balloonsEmojis.length)] : undefined
    }));
    setItems(newItems);
  }, [effect]);

  const renderComponent = (h: FloatingItem) => {
    switch (effect) {
      case 'balloons':
        return <span style={{ fontSize: `${h.size}px` }}>{h.char}</span>;
      case 'stars':
        return <Sparkles size={h.size} className="fill-current" />;
      case 'sakura':
        return <Flower size={h.size} className="transform rotate-45" />;
      case 'snow':
        return <Snowflake size={h.size} />;
      case 'hearts':
      default:
        return <Heart size={h.size} className="fill-current" />;
    }
  };

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <AnimatePresence>
        {items.map((h) => (
          <motion.div
            key={`${effect}-${h.id}`}
            className={`absolute bottom-0 ${h.color} opacity-60`}
            style={{ left: `${h.x}%` }}
            initial={{ y: '100vh', opacity: 0, scale: 0 }}
            animate={{
              y: '-120vh',
              opacity: [0, 0.8, 0.8, 0],
              scale: [0, 1, 1, 0.8],
              rotate: [0, 25, -25, 0]
            }}
            transition={{
              y: {
                duration: h.duration,
                repeat: Infinity,
                delay: h.delay,
                ease: 'linear'
              },
              opacity: {
                duration: h.duration,
                repeat: Infinity,
                delay: h.delay,
                times: [0, 0.1, 0.9, 1]
              },
              scale: {
                duration: h.duration,
                repeat: Infinity,
                delay: h.delay,
                times: [0, 0.1, 0.9, 1]
              },
              rotate: {
                duration: 4,
                repeat: Infinity,
                repeatType: 'mirror',
                ease: 'easeInOut',
                delay: h.delay
              }
            }}
          >
            {renderComponent(h)}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
