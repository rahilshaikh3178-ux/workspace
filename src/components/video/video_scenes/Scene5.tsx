import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import logoImg from "@assets/ChatGPT_Image_May_7,_2026,_07_53_26_PM_1778163817760.png";

export function Scene5() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 500),
      setTimeout(() => setPhase(2), 1200),
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  return (
    <motion.div 
      className="absolute inset-0 flex items-center justify-center"
      initial={{ opacity: 0, rotateX: -90, z: -1000 }}
      animate={{ opacity: 1, rotateX: 0, z: 0 }}
      exit={{ opacity: 0, filter: 'blur(20px)' }}
      transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
      style={{ transformStyle: 'preserve-3d' }}
    >
      <div className="relative z-10 flex flex-col items-center">
        <motion.div
          className="w-[25vw] h-auto drop-shadow-2xl mb-8"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={phase >= 1 ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <img src={logoImg} alt="NOOR Logo" className="w-full h-auto object-contain" />
        </motion.div>

        <motion.div
          className="text-center overflow-hidden"
          initial={{ opacity: 0 }}
          animate={phase >= 2 ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.div 
            initial={{ y: 50 }} 
            animate={phase >= 2 ? { y: 0 } : { y: 50 }} 
            transition={{ duration: 0.8, ease: "backOut" }}
          >
            <h3 className="font-body text-[1.2vw] tracking-[0.4em] text-white/80 uppercase">
              Book Your Appointment
            </h3>
            <p className="font-display text-[2vw] text-gradient-gold italic mt-2">
              Experience the perfect fit.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}