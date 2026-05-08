import { motion } from "framer-motion";

export default function Background() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden" style={{ backgroundColor: "#031C1C" }}>
      {/* Main rotating peacock vortex */}
      <motion.div
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
        className="absolute -top-[50%] -left-[50%] w-[200%] h-[200%] opacity-40"
        style={{
          background: "radial-gradient(ellipse at center, #005858 0%, #003A3A 30%, transparent 65%)",
        }}
      />
      {/* Counter-rotating peacock layer */}
      <motion.div
        animate={{ rotate: [360, 0] }}
        transition={{ duration: 75, repeat: Infinity, ease: "linear" }}
        className="absolute -top-[50%] -left-[50%] w-[200%] h-[200%] opacity-25"
        style={{
          background: "radial-gradient(ellipse at 35% 65%, #00B4A0 0%, #004040 25%, transparent 55%)",
        }}
      />
      {/* Slow drift teal glow */}
      <motion.div
        animate={{ x: ["0%", "20%", "0%", "-15%", "0%"], y: ["0%", "-20%", "10%", "20%", "0%"] }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-[50vw] h-[50vh] rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, #00D4BC, transparent)" }}
      />
      {/* Peacock shimmer particles dot grid */}
      <div
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage: "radial-gradient(#00B4A0 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      {/* Corner glow */}
      <div
        className="absolute bottom-0 right-0 w-[40vw] h-[40vh] opacity-10 blur-3xl rounded-full"
        style={{ background: "radial-gradient(circle, #00D4BC, transparent)" }}
      />
    </div>
  );
}
