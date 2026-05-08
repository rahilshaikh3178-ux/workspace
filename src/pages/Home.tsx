import { Link } from "wouter";
import { motion } from "framer-motion";
import { useState } from "react";
import logoImg from "@assets/image_1778222857135.png";
import SuitShowcase from "../components/SuitShowcase";

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const priceItems = [
  {
    category: "Simple Suit",
    price: "Rs. 800",
    details: ["Pattern charge extra", "Paint pattern: +Rs. 50", "Top pattern: +Rs. 100", "Heavy pattern: As per design"],
    badge: "Home Delivery Free",
    gradient: "from-[#031C1C] to-[#053535]",
  },
  {
    category: "A-Star Suit",
    price: "Rs. 1,200",
    details: ["Pattern charge extra"],
    gradient: "from-[#042222] to-[#064040]",
  },
  {
    category: "Pant Top Full Star",
    price: "Rs. 1,500",
    details: ["1 Suit", "Return charge extra"],
    gradient: "from-[#031E1E] to-[#054A4A]",
  },
  {
    category: "Chaniya Choli",
    price: "Rs. 2,000",
    details: ["1 Suit", "Pattern charges extra"],
    gradient: "from-[#032424] to-[#055050]",
  },
  {
    category: "Gown",
    price: "Rs. 2,000",
    details: ["1 Suit", "Then charge extra"],
    gradient: "from-[#021A1A] to-[#043C3C]",
  },
];

function PriceCard({ item, index }: { item: typeof priceItems[0]; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 60, rotateX: -15 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      style={{ perspective: 1000 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <motion.div
        animate={{
          rotateY: hovered ? 6 : 0,
          rotateX: hovered ? -4 : 0,
          scale: hovered ? 1.04 : 1,
        }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className={`relative bg-gradient-to-br ${item.gradient} border border-[#00B4A0]/30 rounded-2xl p-8 overflow-hidden cursor-default`}
        style={{ transformStyle: "preserve-3d" }}
      >
        <motion.div
          className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#00D4BC]/10 to-transparent rounded-2xl pointer-events-none"
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        />
        <motion.div
          className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-[#00D4BC]/15 blur-3xl pointer-events-none"
          animate={{ scale: hovered ? 1.5 : 1, opacity: hovered ? 0.8 : 0.3 }}
          transition={{ duration: 0.5 }}
        />
        {item.badge && (
          <motion.div
            className="absolute top-4 right-4 bg-[#00B4A0] text-[#031C1C] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider"
            animate={{ y: hovered ? -2 : 0 }}
            transition={{ duration: 0.3 }}
          >
            {item.badge}
          </motion.div>
        )}
        <motion.h3
          className="font-display text-2xl text-[#e8f5f4] mb-2 relative z-10"
          animate={{ y: hovered ? -2 : 0 }}
          transition={{ duration: 0.3 }}
        >
          {item.category}
        </motion.h3>
        <motion.div
          className="h-[1px] bg-gradient-to-r from-[#00B4A0] to-transparent mb-4 relative z-10"
          animate={{ scaleX: hovered ? 1.1 : 1 }}
          style={{ originX: 0 }}
          transition={{ duration: 0.4 }}
        />
        <motion.div
          className="font-display text-4xl text-[#00D4BC] font-bold mb-6 relative z-10"
          animate={{ scale: hovered ? 1.08 : 1 }}
          transition={{ duration: 0.3, type: "spring", stiffness: 300 }}
        >
          {item.price}
        </motion.div>
        <div className="space-y-2 relative z-10">
          {item.details.map((d, i) => (
            <motion.div
              key={i}
              className="flex items-center gap-2 text-[#e8f5f4]/70 text-sm"
              animate={{ x: hovered ? 4 : 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#00B4A0] flex-shrink-0" />
              {d}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen text-[#e8f5f4] overflow-x-hidden">

      {/* Hero */}
      <section className="h-screen flex flex-col items-center justify-center relative px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.85, rotateY: -20 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8"
          style={{ perspective: 1000 }}
        >
          <motion.div
            animate={{ rotateY: [0, 3, 0, -3, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformStyle: "preserve-3d" }}
          >
            <img
              src={logoImg}
              alt="NOOR Logo"
              className="w-56 h-56 object-contain drop-shadow-2xl"
              style={{ filter: "drop-shadow(0 0 30px rgba(0,212,188,0.5))" }}
            />
          </motion.div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="font-display text-6xl md:text-8xl mb-4 tracking-wider text-gradient-peacock"
          style={{ WebkitTextFillColor: undefined }}
        >
          NOOR
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-[#00B4A0] tracking-[0.3em] text-sm md:text-base mb-12 text-center"
        >
          LADIES TAILOR & BOUTIQUE
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="flex flex-col md:flex-row gap-6 items-center"
        >
          <a
            href="tel:+918488910779"
            className="flex items-center gap-2 border border-[#00B4A0] px-6 py-3 rounded-full text-[#00B4A0] hover:bg-[#00B4A0] hover:text-[#031C1C] transition-colors font-medium"
          >
            📞 +91 84889 10779
          </a>
          <Link
            href="/gallery"
            className="bg-[#00B4A0] px-6 py-3 rounded-full text-[#031C1C] font-semibold hover:bg-[#00D4BC] transition-colors"
          >
            VIEW COLLECTION
          </Link>
        </motion.div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 flex flex-col items-center gap-2 text-sm text-[#00B4A0] uppercase tracking-widest"
        >
          <span>Discover</span>
          <span>↓</span>
        </motion.div>
      </section>

      {/* Master's Touch */}
      <section className="py-24 px-4 md:px-12 lg:px-24" style={{ background: "rgba(4,42,42,0.8)", backdropFilter: "blur(8px)" }}>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} className="max-w-6xl mx-auto">
          <h2 className="font-display text-4xl md:text-5xl text-[#00D4BC] mb-12 text-center md:text-left">The Master's Touch</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <p className="text-lg leading-relaxed text-[#e8f5f4]/80 font-light">
              Led by Anwer Mansuri, NOOR is an atelier where traditional craftsmanship meets modern elegance. Every stitch is intentional, every cut precise. We believe that clothing should not just fit your body, but complement your spirit. Our bespoke services ensure that you don't just wear an outfit — you inhabit a piece of art tailored exclusively for you.
            </p>
            <div className="border border-[#00B4A0]/30 p-8 rounded-xl" style={{ background: "#031C1C" }}>
              <p className="font-display italic text-2xl text-[#00D4BC] mb-6">
                "True elegance lies in the details that only the wearer and the maker know exist."
              </p>
              <div className="text-sm uppercase tracking-widest text-[#00B4A0]">
                Anwer Mansuri / Master Tailor
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Our Services */}
      <section className="py-24 px-4 md:px-12 lg:px-24">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl text-[#00D4BC] mb-4">Our Services</h2>
            <p className="text-[#e8f5f4]/60 max-w-2xl mx-auto">From everyday elegance to your grandest moments, our needle and thread are at your service.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: "👑", title: "Bridal Wear", desc: "Exquisite hand-finished lehengas and bridal ensembles crafted for your most important day." },
              { icon: "✂️", title: "Custom Stitching", desc: "Perfectly tailored outfits designed exclusively for your measurements and style preferences." },
              { icon: "🪡", title: "Designer Blouses", desc: "Intricate threadwork and modern silhouettes to complement any saree." },
              { icon: "👘", title: "Salwar Kameez", desc: "Elegant everyday and occasional wear with flawless drape and fit." },
              { icon: "🌸", title: "Kurti Sets", desc: "Contemporary and traditional kurtis blending comfort with high fashion." },
              { icon: "🧵", title: "Expert Alterations", desc: "Breathe new life into your wardrobe with precise, master-level alterations." }
            ].map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="border border-[#00B4A0]/20 p-8 rounded-xl hover:border-[#00B4A0]/60 transition-colors group"
                style={{ background: "rgba(4,42,42,0.6)" }}
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="font-display text-2xl text-[#00D4BC] mb-3 group-hover:text-[#7FFFD4] transition-colors">{service.title}</h3>
                <p className="text-[#e8f5f4]/60 text-sm leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 3D Designer Suit Showcase */}
      <SuitShowcase />

      {/* Price List */}
      <section className="py-24 px-4 md:px-12 lg:px-24 overflow-hidden" style={{ background: "rgba(3,28,28,0.95)", backdropFilter: "blur(12px)" }}>
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-4"
          >
            <p className="text-[#00B4A0] uppercase tracking-[0.4em] text-xs mb-4">Transparent Pricing</p>
            <h2 className="font-display text-4xl md:text-6xl text-[#00D4BC] mb-4">Our Price List</h2>
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-[1px] w-20 bg-gradient-to-r from-transparent to-[#00B4A0]" />
              <span className="text-[#00B4A0] text-lg">✦</span>
              <div className="h-[1px] w-20 bg-gradient-to-l from-transparent to-[#00B4A0]" />
            </div>
            <p className="text-[#e8f5f4]/50 max-w-xl mx-auto text-sm">Quality craftsmanship at honest prices. Every outfit stitched with love.</p>
          </motion.div>

          <div className="relative">
            <motion.div
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              <motion.img
                src={logoImg}
                alt=""
                className="w-96 h-96 object-contain opacity-5"
                animate={{ rotate: [0, 5, 0, -5, 0] }}
                transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
              />
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10 mt-12" style={{ perspective: 1200 }}>
              {priceItems.map((item, i) => (
                <PriceCard key={i} item={item} index={i} />
              ))}
              <motion.div
                initial={{ opacity: 0, y: 60, rotateX: -15 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: priceItems.length * 0.12 }}
                className="border border-[#00B4A0]/40 rounded-2xl p-8 flex flex-col items-center justify-center text-center"
                style={{ background: "rgba(0,180,160,0.08)" }}
              >
                <div className="text-3xl mb-4">📏</div>
                <h3 className="font-display text-xl text-[#00D4BC] mb-3">Trailer for Requirements</h3>
                <p className="text-[#e8f5f4]/60 text-sm leading-relaxed">
                  Simple Suit with home delivery free. Call us for custom requirements and heavy pattern pricing.
                </p>
                <a
                  href="tel:+918488910779"
                  className="mt-6 border border-[#00B4A0] px-5 py-2 rounded-full text-[#00B4A0] text-sm hover:bg-[#00B4A0] hover:text-[#031C1C] transition-colors"
                >
                  Call for Quote
                </a>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Fine Fabric */}
      <section className="py-24 px-4 md:px-12 lg:px-24" style={{ background: "rgba(4,42,42,0.8)", backdropFilter: "blur(8px)" }}>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} className="max-w-6xl mx-auto">
          <h2 className="font-display text-4xl md:text-5xl text-[#00D4BC] mb-12 text-center md:text-left">The Weight of Fine Fabric</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg leading-relaxed text-[#e8f5f4]/80 font-light mb-8">
                We source the finest silks, velvets, and cottons — treating them with the reverence they deserve. Our embroidery uses genuine techniques that catch the light like liquid gold, ensuring that when you step into a room, the room notices.
              </p>
              <Link href="/gallery" className="inline-block border border-[#00B4A0] px-8 py-3 rounded-full text-[#00B4A0] hover:bg-[#00B4A0] hover:text-[#031C1C] transition-colors">
                Browse Full Collection
              </Link>
            </div>
            <div className="relative aspect-[4/3] border-4 border-[#00B4A0]/30 rounded-lg p-2">
              <div className="w-full h-full rounded flex items-center justify-center overflow-hidden" style={{ background: "linear-gradient(135deg, #031C1C, #005858)" }}>
                <img src={logoImg} alt="NOOR" className="w-3/4 h-3/4 object-contain opacity-60" style={{ filter: "drop-shadow(0 0 20px rgba(0,212,188,0.4))" }} />
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4 md:px-12 lg:px-24">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} className="max-w-6xl mx-auto">
          <h2 className="font-display text-4xl md:text-5xl text-[#00D4BC] mb-16 text-center">Client Reverie</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { quote: "Anwer bhai's attention to detail is unmatched. My bridal lehenga was a masterpiece.", author: "Ayesha S." },
              { quote: "The fit is always perfect on the first try. A true hidden gem in Ahmedabad.", author: "Priya R." },
              { quote: "Beautiful embroidery and excellent fabric knowledge. They treat every garment like art.", author: "Zainab M." }
            ].map((t, i) => (
              <div key={i} className="text-center px-6">
                <div className="text-4xl text-[#00B4A0] mb-4">"</div>
                <p className="font-light italic text-lg text-[#e8f5f4]/80 mb-6">"{t.quote}"</p>
                <p className="text-sm uppercase tracking-widest text-[#00D4BC]">— {t.author}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Contact & Footer */}
      <section className="py-24 px-4 md:px-12 lg:px-24 text-center" style={{ background: "rgba(3,28,28,0.95)", backdropFilter: "blur(12px)" }}>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} className="max-w-4xl mx-auto">
          <h2 className="font-display text-4xl md:text-5xl text-[#00D4BC] mb-12">Visit the Atelier</h2>
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="border border-[#00B4A0]/20 p-8 rounded-xl">
              <h3 className="text-[#00B4A0] uppercase tracking-widest mb-4">Address</h3>
              <p className="text-[#e8f5f4]/80 font-light">Afzal Tower, Juhapura<br />Ahmedabad, Gujarat</p>
            </div>
            <div className="border border-[#00B4A0]/20 p-8 rounded-xl">
              <h3 className="text-[#00B4A0] uppercase tracking-widest mb-4">Hours</h3>
              <p className="text-[#e8f5f4]/80 font-light">Mon-Sat: 10:00 AM - 8:00 PM<br />Sunday: Closed</p>
            </div>
          </div>
          <div className="mb-24">
            <h3 className="font-display text-3xl text-[#e8f5f4] mb-6">Book an Appointment</h3>
            <a href="tel:+918488910779" className="inline-block px-8 py-4 rounded-full font-bold text-xl transition-colors mb-4" style={{ background: "#00B4A0", color: "#031C1C" }}>
              +91 84889 10779
            </a>
            <p className="text-[#e8f5f4]/50 uppercase tracking-widest text-sm">Owner: Anwer Mansuri</p>
          </div>
          <div className="border-t border-[#00B4A0]/20 pt-8 mt-12">
            <p className="text-[#e8f5f4]/40 text-sm">Made with love · NOOR Ladies Tailor & Boutique</p>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
