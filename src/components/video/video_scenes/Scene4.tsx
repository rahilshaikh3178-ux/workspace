import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export function Scene4() {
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
      className="absolute inset-0 flex flex-row-reverse items-center justify-between px-[15vw]"
      initial={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
      animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="w-1/3 text-right">
        <motion.h2 
          className="font-display text-[4.5vw] leading-none text-white"
          initial={{ opacity: 0, x: 40 }}
          animate={phase >= 1 ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
          transition={{ duration: 1 }}
        >
          Festive <br/>
          <span className="text-gradient-gold italic">Couture</span>
        </motion.h2>
        <motion.div 
          className="w-12 h-[2px] bg-[#d3ae79] mt-6 ml-auto"
          initial={{ scaleX: 0 }}
          animate={phase >= 1 ? { scaleX: 1 } : { scaleX: 0 }}
          style={{ originX: 1 }}
          transition={{ duration: 0.8 }}
        />
      </div>

      <div className="w-2/3 pr-[8vw] flex flex-col gap-[3vw]">
        {/* Item 1 */}
        <motion.div 
          className="relative border-b border-white/10 pb-[2vw]"
          initial={{ opacity: 0, y: 30 }}
          animate={phase >= 2 ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex justify-between items-baseline mb-2">
            <h3 className="font-display text-[2.5vw] text-white">Pant Top Full Star</h3>
            <span className="font-display text-[2.5vw] text-[#d3ae79]">Rs. 1500</span>
          </div>
          <div className="text-[1vw] text-white/60 font-body">
            1 Suit | Return charge extra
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
            <h3 className="font-display text-[2.5vw] text-white">Chaniya Choli</h3>
            <span className="font-display text-[2.5vw] text-[#d3ae79]">Rs. 2000</span>
          </div>
          <div className="text-[1vw] text-white/60 font-body">
            1 Suit | Pattern charges extra
          </div>
        </motion.div>

        {/* Item 3 */}
        <motion.div 
          className="relative border-b border-white/10 pb-[2vw]"
          initial={{ opacity: 0, y: 30 }}
          animate={phase >= 4 ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex justify-between items-baseline mb-2">
            <h3 className="font-display text-[2.5vw] text-white">Gown</h3>
            <span className="font-display text-[2.5vw] text-[#d3ae79]">Rs. 2000</span>
          </div>
          <div className="text-[1vw] text-white/60 font-body">
            1 Suit | Then charge extra
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}