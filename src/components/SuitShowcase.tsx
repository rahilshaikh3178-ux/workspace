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
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-[#00B4A0] uppercase tracking-[0.4em] text-xs mb-4">Handcrafted with Love</p>
          <h2 className="font-display text-4xl md:text-6xl text-[#00D4BC] mb-4">Designer Collection</h2>
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-[1px] w-16 bg-gradient-to-r from-transparent to-[#00B4A0]" />
            <span className="text-[#00B4A0]">✦</span>
            <div className="h-[1px] w-16 bg-gradient-to-l from-transparent to-[#00B4A0]" />
          </div>
          <p className="text-[#e8f5f4]/50 text-sm max-w-lg mx-auto">Each outfit is stitched to perfection — hover to explore.</p>
        </motion.div>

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
                }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="relative rounded-2xl overflow-hidden cursor-pointer"
                style={{ transformStyle: "preserve-3d", aspectRatio: "3/4" }}
              >
                <img
                  src={suit.img}
                  alt={suit.label}
                  className="absolute inset-0 w-full h-full object-cover"
                  style={{ transform: hovered === i ? "scale(1.1)" : "scale(1)", transition: "transform 0.6s ease" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#031C1C]/95 via-[#031C1C]/20 to-transparent" />
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-transparent via-[#00D4BC]/12 to-transparent pointer-events-none"
                  animate={{ opacity: hovered === i || active === i ? 1 : 0 }}
                  transition={{ duration: 0.4 }}
                />
                <motion.div
                  className="absolute inset-0 rounded-2xl border-2 border-[#00B4A0] pointer-events-none"
                  animate={{ opacity: hovered === i ? 0.9 : active === i ? 0.5 : 0.15 }}
                  transition={{ duration: 0.3 }}
                />
                <div className="absolute top-3 left-3 backdrop-blur-sm border border-[#00B4A0]/40 px-2.5 py-1 rounded-full" style={{ background: "rgba(3,28,28,0.8)" }}>
                  <span className="text-[#00D4BC] text-[10px] uppercase tracking-widest">{suit.cat}</span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <motion.div animate={{ y: hovered === i ? 0 : 4 }} transition={{ duration: 0.3 }}>
                    <h3 className="font-display text-base md:text-lg text-[#e8f5f4] leading-tight">{suit.label}</h3>
                    <div className="flex items-center justify-between mt-1">
                      <span className="text-[#00D4BC] font-bold text-sm">{suit.price}</span>
                      <motion.span
                        className="text-[10px] px-2 py-0.5 rounded-full font-bold uppercase"
                        style={{ background: "#00B4A0", color: "#031C1C" }}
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

        <div className="flex justify-center gap-2 mb-10">
          {suits.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`rounded-full transition-all duration-300`}
              style={{
                width: active === i ? "24px" : "8px",
                height: "8px",
                background: active === i ? "#00B4A0" : "rgba(0,180,160,0.3)"
              }}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <Link
            href="/gallery"
            className="inline-block border border-[#00B4A0] px-10 py-3 rounded-full text-[#00B4A0] hover:bg-[#00B4A0] hover:text-[#031C1C] transition-colors tracking-widest text-sm uppercase"
          >
            View Full Collection →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
