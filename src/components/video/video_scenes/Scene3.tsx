import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export function Scene3() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 300),
      setTimeout(() => setPhase(2), 800),
      setTimeout(() => setPhase(3), 1300),
      setTimeout(() => setPhase(4), 1800),
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  return (
    <motion.div 
      className="absolute inset-0 flex items-center justify-between px-[15vw]"
      initial={{ opacity: 0, clipPath: 'inset(0 100% 0 0)' }}
      animate={{ opacity: 1, clipPath: 'inset(0 0% 0 0)' }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="w-1/3">
        <motion.h2 
          className="font-display text-[4.5vw] leading-none text-white"
          initial={{ opacity: 0, x: -40 }}
          animate={phase >= 1 ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
          transition={{ duration: 1 }}
        >
          Daily <br/>
          <span className="text-gradient-gold italic">Elegance</span>
        </motion.h2>
        <motion.div 
          className="w-12 h-[2px] bg-[#d3ae79] mt-6"
          initial={{ scaleX: 0 }}
          animate={phase >= 1 ? { scaleX: 1 } : { scaleX: 0 }}
          style={{ originX: 0 }}
          transition={{ duration: 0.8 }}
        />
      </div>

      <div className="w-2/3 pl-[8vw] flex flex-col gap-[3vw]">
        {/* Item 1 */}
        <motion.div 
          className="relative border-b border-white/10 pb-[2vw]"
          initial={{ opacity: 0, y: 30 }}
          animate={phase >= 2 ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex justify-between items-baseline mb-2">
            <h3 className="font-display text-[2.5vw] text-white">Simple Suit <span className="text-[1.2vw] text-white/50 font-body ml-2">(1 Suit)</span></h3>
            <span className="font-display text-[2.5vw] text-[#d3ae79]">Rs. 800</span>
          </div>
          <div className="flex flex-wrap gap-4 text-[1vw] text-white/60 font-body">
            <span>Pattern charge extra</span>
            <span>• Paint: +Rs.50</span>
            <span>• Top: +Rs.100</span>
            <span>• Heavy: As per design</span>
          </div>
          <div className="absolute -right-4 -top-4 bg-[#c07a5f]/20 text-[#d3ae79] text-[0.8vw] px-3 py-1 rounded-full border border-[#c07a5f]/30">
            Home delivery free
          </div>
        </motion.div>

        {/* Item 2 */}
        <motion.div 
          className="relative border-b border-white/10 pb-[2vw]"
          initial={{ opacity: 0, y: 30 }}
          animate={phase >= 3 ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex justify-between items-baseline mb-2">
            <h3 className="font-display text-[2.5vw] text-white">A-Star Suit <span className="text-[1.2vw] text-white/50 font-body ml-2">(1 Suit)</span></h3>
            <span className="font-display text-[2.5vw] text-[#d3ae79]">Rs. 1200</span>
          </div>
          <div className="text-[1vw] text-white/60 font-body">
            Pattern charge extra
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}