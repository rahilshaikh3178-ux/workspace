import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const CATEGORIES = ["ALL", "BRIDAL WEAR", "SALWAR KAMEEZ", "KURTI SETS", "GOWN", "PANT TOP", "CHANIYA CHOLI"];

const ITEMS = [
  { id: 1, cat: "BRIDAL WEAR",    img: "/images/suit-bridal.png",   label: "Bridal Lehenga",      price: "Rs. 2000+" },
  { id: 2, cat: "SALWAR KAMEEZ",  img: "/images/suit-salwar.png",   label: "Designer Salwar",     price: "Rs. 800+" },
  { id: 3, cat: "GOWN",           img: "/images/suit-gown.png",     label: "Anarkali Gown",       price: "Rs. 2000+" },
  { id: 4, cat: "CHANIYA CHOLI",  img: "/images/suit-chaniya.png",  label: "Chaniya Choli",       price: "Rs. 2000+" },
  { id: 5, cat: "PANT TOP",       img: "/images/suit-pant-top.png", label: "Pant Top Full Star",  price: "Rs. 1500+" },
  { id: 6, cat: "KURTI SETS",     img: "/images/suit-kurti.png",    label: "Designer Kurti Set",  price: "Rs. 800+" },
];

function GalleryCard({ item, index }: { item: typeof ITEMS[0]; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      layout
      key={item.id}
      initial={{ opacity: 0, y: 40, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.88 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      style={{ perspective: 1000 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <motion.div
        animate={{
          rotateY: hovered ? 5 : 0,
          rotateX: hovered ? -3 : 0,
          scale: hovered ? 1.03 : 1,
        }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="aspect-[3/4] relative rounded-2xl overflow-hidden cursor-pointer"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Real photo */}
        <img
          src={item.img}
          alt={item.label}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700"
          style={{ transform: hovered ? "scale(1.07)" : "scale(1)" }}
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a1612]/90 via-transparent to-transparent" />

        {/* Gold shimmer on hover */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#c9a96e]/15 to-transparent pointer-events-none"
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        />

        {/* Border glow */}
        <motion.div
          className="absolute inset-0 rounded-2xl border-2 border-[#c9a96e] pointer-events-none"
          animate={{ opacity: hovered ? 0.7 : 0.15 }}
          transition={{ duration: 0.3 }}
        />

        {/* Category badge */}
        <div className="absolute top-4 left-4 bg-[#0a2420]/80 backdrop-blur-sm border border-[#c9a96e]/40 px-3 py-1 rounded-full">
          <span className="text-[#c9a96e] text-xs uppercase tracking-widest">{item.cat}</span>
        </div>

        {/* Bottom info */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 p-6"
          animate={{ y: hovered ? 0 : 6, opacity: hovered ? 1 : 0.8 }}
          transition={{ duration: 0.3 }}
        >
          <h3 className="font-display text-xl text-[#f5f0e8] mb-1">{item.label}</h3>
          <div className="flex justify-between items-center">
            <span className="text-[#c9a96e] font-bold text-lg">{item.price}</span>
            <motion.a
              href="tel:+918488910779"
              className="text-xs bg-[#c9a96e] text-[#0a2420] px-3 py-1 rounded-full font-semibold"
              animate={{ scale: hovered ? 1 : 0.9, opacity: hovered ? 1 : 0 }}
              transition={{ duration: 0.2 }}
              onClick={e => e.stopPropagation()}
            >
              Book Now
            </motion.a>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default function Gallery() {
  const [activeTab, setActiveTab] = useState("ALL");

  const filteredItems = activeTab === "ALL"
    ? ITEMS
    : ITEMS.filter(item => item.cat === activeTab);

  return (
    <div className="min-h-screen text-[#f5f0e8] overflow-x-hidden pt-6">
      <header className="px-6 py-4 flex justify-between items-center border-b border-[#c9a96e]/20 max-w-7xl mx-auto">
        <Link href="/" className="text-[#c9a96e] hover:text-[#f5f0e8] uppercase tracking-widest text-sm flex items-center gap-2 transition-colors">
          <span>←</span> BACK
        </Link>
        <div className="font-display text-xl text-[#f5f0e8] tracking-widest hidden md:block">NOOR — Collection</div>
        <a href="tel:+918488910779" className="text-[#c9a96e] text-sm tracking-wider hover:text-[#f5f0e8] transition-colors">
          +91 84889 10779
        </a>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-[#c07a5f] uppercase tracking-[0.4em] text-xs mb-4">Anwer Mansuri — Afzal Tower, Juhapura, Ahmedabad</p>
          <h1 className="font-display italic text-5xl md:text-7xl text-[#c9a96e] mb-6">Our Collection</h1>
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-[1px] w-16 bg-gradient-to-r from-transparent to-[#c9a96e]" />
            <span className="text-[#c9a96e]">✦</span>
            <div className="h-[1px] w-16 bg-gradient-to-l from-transparent to-[#c9a96e]" />
          </div>
          <p className="text-[#f5f0e8]/60 max-w-2xl mx-auto font-light">
            Each piece is hand-crafted to perfection — a quiet testament to the art of tailoring.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-14"
        >
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`text-xs uppercase tracking-widest px-5 py-2 rounded-full border transition-all duration-300 ${
                activeTab === cat
                  ? "bg-[#c9a96e] text-[#0a2420] border-[#c9a96e] scale-105"
                  : "border-[#c9a96e]/30 text-[#c9a96e]/70 hover:border-[#c9a96e] hover:text-[#c9a96e]"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" style={{ perspective: 1200 }}>
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, i) => (
              <GalleryCard key={item.id} item={item} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mt-20 pt-16 border-t border-[#c9a96e]/20"
        >
          <p className="text-[#f5f0e8]/60 mb-6 text-sm tracking-wider">Want something custom? Let's create it together.</p>
          <a
            href="tel:+918488910779"
            className="inline-block bg-[#c9a96e] px-10 py-4 rounded-full text-[#0a2420] font-bold text-lg hover:bg-[#e0c087] transition-colors"
          >
            📞 +91 84889 10779
          </a>
          <p className="text-[#f5f0e8]/40 text-xs mt-4 uppercase tracking-widest">Owner: Anwer Mansuri</p>
        </motion.div>
      </main>
    </div>
  );
}
