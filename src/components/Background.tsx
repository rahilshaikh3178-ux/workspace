import { motion } from "framer-motion";

export default function Background() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#0a2420]">
      <motion.div
        animate={{
          rotate: [0, 360],
        }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="absolute -top-[50%] -left-[50%] w-[200%] h-[200%] opacity-30"
        style={{
          background: "radial-gradient(circle at center, #0d3028 0%, transparent 60%)",
        }}
      />
      <motion.div
        animate={{
          rotate: [360, 0],
        }}
        transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
        className="absolute -top-[50%] -left-[50%] w-[200%] h-[200%] opacity-20"
        style={{
          background: "radial-gradient(circle at 30% 70%, #0d3028 0%, transparent 50%)",
        }}
      />
      
      {/* Gold floating particles effect */}
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#c9a96e_1px,transparent_1px)] [background-size:40px_40px]" />
    </div>
  );
}