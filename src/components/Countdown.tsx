import { useState, useEffect } from 'react';
import { motion } from 'motion/react';

export const Countdown = ({ targetDate }: { targetDate: string }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = +new Date(targetDate) - +new Date();
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="flex gap-3 md:gap-4 items-center justify-center pt-2">
      {[
        { label: 'Days', value: timeLeft.days },
        { label: 'Hours', value: timeLeft.hours },
        { label: 'Mins', value: timeLeft.minutes },
        { label: 'Secs', value: timeLeft.seconds }
      ].map((item, index) => (
        <motion.div 
          key={item.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="flex flex-col items-center bg-white/80 backdrop-blur-sm border-2 border-pink-100 shadow-md rounded-2xl p-3 md:p-4 min-w-[70px] md:min-w-[90px]"
        >
          <span className="text-3xl md:text-4xl font-bold text-pink-500 font-mono drop-shadow-sm">
            {String(item.value).padStart(2, '0')}
          </span>
          <span className="text-[10px] md:text-xs font-bold tracking-wider text-slate-500 uppercase mt-1">
            {item.label}
          </span>
        </motion.div>
      ))}
    </div>
  );
};
