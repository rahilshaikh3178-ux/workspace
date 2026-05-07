import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import logoImg from "@assets/ChatGPT_Image_May_7,_2026,_07_53_26_PM_1778163817760.png";

export function Scene1() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 300),
      setTimeout(() => setPhase(2), 1200),
      setTimeout(() => setPhase(3), 3200),
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  return (
    <motion.div 
      className="absolute inset-0 flex items-center justify-center"
      initial={{ opacity: 0, scale: 1.1 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.2, filter: 'blur(10px)' }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="relative z-10 flex flex-col items-center">
        {/* Glow behind logo */}
        <motion.div 
          className="absolute inset-0 w-[40vw] h-[40vw] -ml-[10vw] -mt-[10vw] rounded-full bg-[#d3ae79]/20 blur-[100px] mix-blend-screen"
          initial={{ opacity: 0, scale: 0 }}
          animate={phase >= 1 ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
          transition={{ duration: 2, ease: "easeOut" }}
        />

        <motion.div
          className="relative w-[35vw] h-auto drop-shadow-2xl"
          initial={{ opacity: 0, y: 40, rotateX: 20 }}
          animate={phase >= 1 ? { opacity: 1, y: 0, rotateX: 0 } : { opacity: 0, y: 40, rotateX: 20 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <img src={logoImg} alt="NOOR Logo" className="w-full h-auto object-contain" />
        </motion.div>

        <motion.div
          className="mt-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={phase >= 2 ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <h2 className="font-display text-[2.5vw] tracking-[0.3em] uppercase text-gradient-gold">
            Premium Tailoring
          </h2>
          <div className="h-[1px] w-0 bg-gradient-to-r from-transparent via-[#d3ae79] to-transparent mx-auto mt-4" 
               style={{ width: phase >= 2 ? '100%' : '0%', transition: 'width 1s ease-out 0.2s' }} />
        </motion.div>
      </div>
    </motion.div>
  );
}