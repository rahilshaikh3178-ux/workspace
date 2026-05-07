import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export function Scene2() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 200),
      setTimeout(() => setPhase(2), 800),
      setTimeout(() => setPhase(3), 1400),
      setTimeout(() => setPhase(4), 3200),
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  return (
    <motion.div 
      className="absolute inset-0 flex flex-col items-center justify-center px-[10vw]"
      initial={{ opacity: 0, rotateY: 90, z: -500 }}
      animate={{ opacity: 1, rotateY: 0, z: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: -50 }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      style={{ transformStyle: 'preserve-3d' }}
    >
      <motion.div 
        className="text-center relative"
        initial={{ opacity: 0, y: 30 }}
        animate={phase >= 1 ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <span className="font-body text-[1vw] tracking-[0.5em] text-[#d3ae79] uppercase mb-4 block">
          Our Services
        </span>
        <h1 className="font-display text-[6vw] leading-[1.1] font-semibold">
          <span className="block text-white">Exquisite Craftsmanship,</span>
          <span className="block text-gradient-gold italic">Tailored to Perfection</span>
        </h1>
      </motion.div>

      <motion.div 
        className="mt-12 flex gap-[4vw]"
        initial={{ opacity: 0 }}
        animate={phase >= 2 ? { opacity: 1 } : { opacity: 0 }}
      >
        {["Simple Suits", "A-Star Suits", "Chaniya Choli", "Gowns"].map((item, i) => (
          <motion.div 
            key={item}
            className="flex items-center gap-3"
            initial={{ opacity: 0, x: -20 }}
            animate={phase >= 3 ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ duration: 0.8, delay: i * 0.15, ease: "easeOut" }}
          >
            <div className="w-[4px] h-[4px] rounded-full bg-[#d3ae79]" />
            <span className="font-body text-[1.2vw] tracking-wider text-white/80 uppercase">{item}</span>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}