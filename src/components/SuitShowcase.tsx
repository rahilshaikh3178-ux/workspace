import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Link } from "wouter";

const suits = [
  { img: "/images/suit-bridal.png",   label: "Bridal Lehenga",     price: "Rs. 2000+", cat: "Bridal Wear" },
  { img: "/images/suit-salwar.png",   label: "Designer Salwar",    price: "Rs. 800+",  cat: "Salwar Kameez" },
  { img: "/images/suit-gown.png",     label: "Anarkali Gown",      price: "Rs. 2000+", cat: "Gown" },
  { img: "/images/suit-chaniya.png",  label: "Chaniya Choli",      price: "Rs. 2000+", cat: "Chaniya Choli" },
  { img: "/images/suit-pant-top.png", label: "Pant Top Full Star", price: "Rs. 1500+", cat: "Pant Top" },
  { img: "/images/suit-kurti.png",    label: "Designer Kurti",     price: "Rs. 800+",  cat: "Kurti Sets" },
];

export default function SuitShowcase() {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive(prev => (prev + 1) % suits.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 px-4 md:px-12 lg:px-24 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-[#c07a5f] uppercase tracking-[0.4em] text-xs mb-4">Handcrafted with Love</p>
          <h2 className="font-display text-4xl md:text-6xl text-[#c9a96e] mb-4">Designer Collection</h2>
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-[1px] w-16 bg-gradient-to-r from-transparent to-[#c9a96e]" />
            <span className="text-[#c9a96e]">✦</span>
            <div className="h-[1px] w-16 bg-gradient-to-l from-transparent to-[#c9a96e]" />
          </div>
          <p className="text-[#f5f0e8]/50 text-sm max-w-lg mx-auto">Each outfit is stitched to perfection — hover to explore, tap to book.</p>
        </motion.div>

        {/* 3D Card Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-5 mb-14" style={{ perspective: 1400 }}>
          {suits.map((suit, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50, rotateX: -10 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{ perspective: 800 }}
            >
              <motion.div
                animate={{
                  rotateY: hovered === i ? 8 : active === i ? 4 : 0,
                  rotateX: hovered === i ? -5 : active === i ? -2 : 0,
                  scale: hovered === i ? 1.05 : active === i ? 1.02 : 1,
                  z: hovered === i ? 50 : active === i ? 20 : 0,
                }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="relative rounded-2xl overflow-hidden cursor-pointer group"
                style={{ transformStyle: "preserve-3d", aspectRatio: "3/4" }}
              >
                {/* Image */}
                <img
                  src={suit.img}
                  alt={suit.label}
                  className="absolute inset-0 w-full h-full object-cover"
                  style={{
                    transform: hovered === i ? "scale(1.1)" : "scale(1)",
                    transition: "transform 0.6s ease"
                  }}
                />

                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#020d0b]/95 via-[#0a2420]/30 to-transparent" />

                {/* Gold shimmer */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-[#c9a96e]/0 via-[#c9a96e]/12 to-[#c9a96e]/0 pointer-events-none"
                  animate={{ opacity: hovered === i || active === i ? 1 : 0 }}
                  transition={{ duration: 0.4 }}
                />

                {/* Active ring */}
                <motion.div
                  className="absolute inset-0 rounded-2xl border-2 border-[#c9a96e] pointer-events-none"
                  animate={{ opacity: hovered === i ? 0.9 : active === i ? 0.5 : 0.15 }}
                  transition={{ duration: 0.3 }}
                />

                {/* Floating glow */}
                <motion.div
                  className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-32 h-16 bg-[#c9a96e]/30 blur-2xl rounded-full pointer-events-none"
                  animate={{ opacity: hovered === i ? 1 : 0, scaleX: hovered === i ? 1.5 : 1 }}
                  transition={{ duration: 0.4 }}
                />

                {/* Category pill */}
                <div className="absolute top-3 left-3 bg-[#0a2420]/80 backdrop-blur-sm border border-[#c9a96e]/40 px-2.5 py-1 rounded-full">
                  <span className="text-[#c9a96e] text-[10px] uppercase tracking-widest">{suit.cat}</span>
                </div>

                {/* Bottom info */}
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <motion.div
                    animate={{ y: hovered === i ? 0 : 4 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h3 className="font-display text-base md:text-lg text-[#f5f0e8] leading-tight">{suit.label}</h3>
                    <div className="flex items-center justify-between mt-1">
                      <span className="text-[#c9a96e] font-bold text-sm">{suit.price}</span>
                      <motion.span
                        className="text-[10px] bg-[#c9a96e] text-[#0a2420] px-2 py-0.5 rounded-full font-bold uppercase"
                        animate={{ opacity: hovered === i ? 1 : 0, scale: hovered === i ? 1 : 0.8 }}
                        transition={{ duration: 0.2 }}
                      >
                        Order
                      </motion.span>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Dot indicator */}
        <div className="flex justify-center gap-2 mb-10">
          {suits.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`rounded-full transition-all duration-300 ${
                active === i ? "w-6 h-2 bg-[#c9a96e]" : "w-2 h-2 bg-[#c9a96e]/30"
              }`}
            />
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <Link
            href="/gallery"
            className="inline-block border border-[#c9a96e] px-10 py-3 rounded-full text-[#c9a96e] hover:bg-[#c9a96e] hover:text-[#0a2420] transition-colors tracking-widest text-sm uppercase"
          >
            View Full Collection →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
