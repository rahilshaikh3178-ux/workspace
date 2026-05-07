import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const CATEGORIES = [
  "ALL",
  "BRIDAL WEAR",
  "SALWAR KAMEEZ",
  "KURTI SETS",
  "DESIGNER BLOUSES",
  "CUSTOM STITCHING"
];

const ITEMS = [
  { id: 1, cat: "BRIDAL WEAR" },
  { id: 2, cat: "SALWAR KAMEEZ" },
  { id: 3, cat: "DESIGNER BLOUSES" },
  { id: 4, cat: "KURTI SETS" },
  { id: 5, cat: "CUSTOM STITCHING" },
  { id: 6, cat: "BRIDAL WEAR" },
];

export default function Gallery() {
  const [activeTab, setActiveTab] = useState("ALL");

  const filteredItems = activeTab === "ALL" 
    ? ITEMS 
    : ITEMS.filter(item => item.cat === activeTab);

  return (
    <div className="min-h-screen text-[#f5f0e8] overflow-x-hidden pt-6">
      <header className="px-6 py-4 flex justify-between items-center border-b border-[#c9a96e]/20 max-w-7xl mx-auto">
        <Link href="/" className="text-[#c9a96e] hover:text-[#f5f0e8] uppercase tracking-widest text-sm flex items-center gap-2">
          <span>←</span> BACK
        </Link>
        <div className="font-display text-xl text-[#f5f0e8] tracking-widest hidden md:block">NOOR — Collection</div>
        <a href="tel:+918488910779" className="text-[#c9a96e] text-sm tracking-wider hover:text-[#f5f0e8]">
          +91 84889 10779
        </a>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-16">
        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="text-center mb-16">
          <h1 className="font-display italic text-5xl md:text-6xl text-[#c9a96e] mb-6">Our Collection</h1>
          <p className="text-[#f5f0e8]/70 max-w-2xl mx-auto font-light">
            Each piece is hand-crafted to perfection — a quiet testament to the art of tailoring.
          </p>
        </motion.div>

        <motion.div initial="hidden" animate="visible" variants={fadeUp} className="flex flex-wrap justify-center gap-4 mb-12">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`text-xs md:text-sm uppercase tracking-widest px-4 py-2 rounded-full border transition-colors ${
                activeTab === cat 
                  ? "bg-[#c9a96e] text-[#0a2420] border-[#c9a96e]" 
                  : "border-[#c9a96e]/30 text-[#c9a96e]/70 hover:border-[#c9a96e] hover:text-[#c9a96e]"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredItems.map(item => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="aspect-[3/4] relative rounded-xl overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#081d1a] via-[#0a2420] to-[#c07a5f]/40 transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 border-2 border-[#c9a96e]/20 m-4 rounded-lg pointer-events-none" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-[#0a2420]/80 backdrop-blur px-6 py-3 border border-[#c9a96e]/50 rounded text-center">
                    <span className="text-[#c9a96e] font-display uppercase tracking-widest text-sm block">
                      {item.cat}
                    </span>
                    <span className="text-[#f5f0e8]/50 text-xs mt-1 block">Piece {item.id}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </main>
    </div>
  );
}