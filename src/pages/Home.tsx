import { Link } from "wouter";
import { motion } from "framer-motion";
import { useState } from "react";
import logoImg from "@assets/image_1778166073366.png";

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
    gradient: "from-[#0d3028] to-[#1a4a38]",
  },
  {
    category: "A-Star Suit",
    price: "Rs. 1,200",
    details: ["Pattern charge extra"],
    gradient: "from-[#1a2a1a] to-[#2a3a20]",
  },
  {
    category: "Pant Top Full Star",
    price: "Rs. 1,500",
    details: ["1 Suit", "Return charge extra"],
    gradient: "from-[#1a1a2a] to-[#2a1a3a]",
  },
  {
    category: "Chaniya Choli",
    price: "Rs. 2,000",
    details: ["1 Suit", "Pattern charges extra"],
    gradient: "from-[#2a1a1a] to-[#3a2010]",
  },
  {
    category: "Gown",
    price: "Rs. 2,000",
    details: ["1 Suit", "Then charge extra"],
    gradient: "from-[#0a2420] to-[#1a3030]",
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
          z: hovered ? 30 : 0,
        }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className={`relative bg-gradient-to-br ${item.gradient} border border-[#c9a96e]/30 rounded-2xl p-8 overflow-hidden cursor-default`}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Shimmer overlay */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#c9a96e]/10 to-transparent rounded-2xl pointer-events-none"
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        />

        {/* Floating glow */}
        <motion.div
          className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-[#c9a96e]/10 blur-3xl pointer-events-none"
          animate={{ scale: hovered ? 1.5 : 1, opacity: hovered ? 0.8 : 0.3 }}
          transition={{ duration: 0.5 }}
        />

        {/* Badge */}
        {item.badge && (
          <motion.div
            className="absolute top-4 right-4 bg-[#c9a96e] text-[#0a2420] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider"
            animate={{ y: hovered ? -2 : 0 }}
            transition={{ duration: 0.3 }}
          >
            {item.badge}
          </motion.div>
        )}

        {/* Category */}
        <motion.h3
          className="font-display text-2xl text-[#f5f0e8] mb-2 relative z-10"
          animate={{ y: hovered ? -2 : 0 }}
          transition={{ duration: 0.3 }}
        >
          {item.category}
        </motion.h3>

        {/* Divider line */}
        <motion.div
          className="h-[1px] bg-gradient-to-r from-[#c9a96e] to-transparent mb-4 relative z-10"
          animate={{ scaleX: hovered ? 1.1 : 1 }}
          style={{ originX: 0 }}
          transition={{ duration: 0.4 }}
        />

        {/* Price */}
        <motion.div
          className="font-display text-4xl text-[#c9a96e] font-bold mb-6 relative z-10"
          animate={{ scale: hovered ? 1.08 : 1 }}
          transition={{ duration: 0.3, type: "spring", stiffness: 300 }}
        >
          {item.price}
        </motion.div>

        {/* Details */}
        <div className="space-y-2 relative z-10">
          {item.details.map((d, i) => (
            <motion.div
              key={i}
              className="flex items-center gap-2 text-[#f5f0e8]/70 text-sm"
              animate={{ x: hovered ? 4 : 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#c9a96e] flex-shrink-0" />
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
    <div className="min-h-screen text-[#f5f0e8] overflow-x-hidden">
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
              style={{ filter: "drop-shadow(0 0 30px rgba(201,169,110,0.4))" }}
            />
          </motion.div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="font-display text-6xl md:text-8xl text-[#c9a96e] mb-4 tracking-wider"
        >
          NOOR
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-[#c07a5f] tracking-[0.3em] text-sm md:text-base mb-12 text-center"
        >
          LADIES TAILOR & BOUTIQUE
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="flex flex-col md:flex-row gap-6 items-center"
        >
          <a href="tel:+918488910779" className="flex items-center gap-2 border border-[#c9a96e] px-6 py-3 rounded-full text-[#c9a96e] hover:bg-[#c9a96e] hover:text-[#0a2420] transition-colors">
            📞 +91 84889 10779
          </a>
          <Link href="/gallery" className="bg-[#c9a96e] px-6 py-3 rounded-full text-[#0a2420] font-semibold hover:bg-[#e0c087] transition-colors">
            VIEW COLLECTION
          </Link>
        </motion.div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 flex flex-col items-center gap-2 text-sm text-[#c9a96e] uppercase tracking-widest"
        >
          <span>Discover</span>
          <span>↓</span>
        </motion.div>
      </section>

      {/* Master's Touch */}
      <section className="py-24 px-4 md:px-12 lg:px-24 bg-[#081d1a]/80 backdrop-blur-sm">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} className="max-w-6xl mx-auto">
          <h2 className="font-display text-4xl md:text-5xl text-[#c9a96e] mb-12 text-center md:text-left">The Master's Touch</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <p className="text-lg leading-relaxed text-[#f5f0e8]/80 font-light">
              Led by Anwer Mansuri, NOOR is an atelier where traditional craftsmanship meets modern elegance. Every stitch is intentional, every cut precise. We believe that clothing should not just fit your body, but complement your spirit. Our bespoke services ensure that you don't just wear an outfit — you inhabit a piece of art tailored exclusively for you.
            </p>
            <div className="border border-[#c07a5f]/30 p-8 rounded-xl bg-[#0a2420]">
              <p className="font-display italic text-2xl text-[#c9a96e] mb-6">
                "True elegance lies in the details that only the wearer and the maker know exist."
              </p>
              <div className="text-sm uppercase tracking-widest text-[#c07a5f]">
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
            <h2 className="font-display text-4xl md:text-5xl text-[#c9a96e] mb-4">Our Services</h2>
            <p className="text-[#f5f0e8]/70 max-w-2xl mx-auto">From everyday elegance to your grandest moments, our needle and thread are at your service.</p>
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
              <div key={i} className="bg-[#081d1a]/60 border border-[#c9a96e]/20 p-8 rounded-xl hover:border-[#c9a96e]/50 transition-colors">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="font-display text-2xl text-[#c9a96e] mb-3">{service.title}</h3>
                <p className="text-[#f5f0e8]/70 text-sm leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ─── PRICE LIST — 3D Motion ─── */}
      <section className="py-24 px-4 md:px-12 lg:px-24 bg-[#081d1a]/90 backdrop-blur-md overflow-hidden">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-4"
          >
            <p className="text-[#c07a5f] uppercase tracking-[0.4em] text-xs mb-4">Transparent Pricing</p>
            <h2 className="font-display text-4xl md:text-6xl text-[#c9a96e] mb-4">Our Price List</h2>
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-[1px] w-20 bg-gradient-to-r from-transparent to-[#c9a96e]" />
              <span className="text-[#c9a96e] text-lg">✦</span>
              <div className="h-[1px] w-20 bg-gradient-to-l from-transparent to-[#c9a96e]" />
            </div>
            <p className="text-[#f5f0e8]/60 max-w-xl mx-auto text-sm">Quality craftsmanship at honest prices. Every outfit stitched with love.</p>
          </motion.div>

          {/* Floating logo behind cards */}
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
                animate={{ rotate: [0, 5, 0, -5, 0], scale: [1, 1.02, 1] }}
                transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
              />
            </motion.div>

            {/* Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10 mt-12" style={{ perspective: 1200 }}>
              {priceItems.map((item, i) => (
                <PriceCard key={i} item={item} index={i} />
              ))}

              {/* Trailer note card */}
              <motion.div
                initial={{ opacity: 0, y: 60, rotateX: -15 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, delay: priceItems.length * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="bg-gradient-to-br from-[#c9a96e]/10 to-[#c07a5f]/5 border border-[#c9a96e]/40 rounded-2xl p-8 flex flex-col items-center justify-center text-center"
              >
                <div className="text-3xl mb-4">📏</div>
                <h3 className="font-display text-xl text-[#c9a96e] mb-3">Trailer for Requirements</h3>
                <p className="text-[#f5f0e8]/60 text-sm leading-relaxed">
                  Simple Suit with home delivery free. Call us for custom requirements and heavy pattern pricing.
                </p>
                <a
                  href="tel:+918488910779"
                  className="mt-6 border border-[#c9a96e] px-5 py-2 rounded-full text-[#c9a96e] text-sm hover:bg-[#c9a96e] hover:text-[#0a2420] transition-colors"
                >
                  Call for Quote
                </a>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Fine Fabric */}
      <section className="py-24 px-4 md:px-12 lg:px-24 bg-[#081d1a]/80 backdrop-blur-sm">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} className="max-w-6xl mx-auto">
          <h2 className="font-display text-4xl md:text-5xl text-[#c9a96e] mb-12 text-center md:text-left">The Weight of Fine Fabric</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg leading-relaxed text-[#f5f0e8]/80 font-light mb-8">
                We source the finest silks, velvets, and cottons — treating them with the reverence they deserve. Our embroidery uses genuine techniques that catch the light like liquid gold, ensuring that when you step into a room, the room notices.
              </p>
              <Link href="/gallery" className="inline-block border border-[#c9a96e] px-8 py-3 rounded-full text-[#c9a96e] hover:bg-[#c9a96e] hover:text-[#0a2420] transition-colors">
                Browse Full Collection
              </Link>
            </div>
            <div className="relative aspect-[4/3] border-4 border-[#c9a96e]/30 rounded-lg p-2">
              <div className="w-full h-full bg-gradient-to-br from-[#0a2420] to-[#c07a5f]/20 rounded flex items-center justify-center overflow-hidden">
                <img src={logoImg} alt="NOOR" className="w-3/4 h-3/4 object-contain opacity-60" />
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4 md:px-12 lg:px-24">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} className="max-w-6xl mx-auto">
          <h2 className="font-display text-4xl md:text-5xl text-[#c9a96e] mb-16 text-center">Client Reverie</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { quote: "Anwer bhai's attention to detail is unmatched. My bridal lehenga was a masterpiece.", author: "Ayesha S." },
              { quote: "The fit is always perfect on the first try. A true hidden gem in Ahmedabad.", author: "Priya R." },
              { quote: "Beautiful embroidery and excellent fabric knowledge. They treat every garment like art.", author: "Zainab M." }
            ].map((t, i) => (
              <div key={i} className="text-center px-6">
                <div className="text-4xl text-[#c07a5f] mb-4">"</div>
                <p className="font-light italic text-lg text-[#f5f0e8]/80 mb-6">"{t.quote}"</p>
                <p className="text-sm uppercase tracking-widest text-[#c9a96e]">— {t.author}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Contact & Footer */}
      <section className="py-24 px-4 md:px-12 lg:px-24 bg-[#081d1a]/90 backdrop-blur-md text-center">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} className="max-w-4xl mx-auto">
          <h2 className="font-display text-4xl md:text-5xl text-[#c9a96e] mb-12">Visit the Atelier</h2>
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="border border-[#c9a96e]/20 p-8 rounded-xl">
              <h3 className="text-[#c07a5f] uppercase tracking-widest mb-4">Address</h3>
              <p className="text-[#f5f0e8]/80 font-light">Afzal Tower, Juhapura<br/>Ahmedabad, Gujarat</p>
            </div>
            <div className="border border-[#c9a96e]/20 p-8 rounded-xl">
              <h3 className="text-[#c07a5f] uppercase tracking-widest mb-4">Hours</h3>
              <p className="text-[#f5f0e8]/80 font-light">Mon-Sat: 10:00 AM - 8:00 PM<br/>Sunday: Closed</p>
            </div>
          </div>
          <div className="mb-24">
            <h3 className="font-display text-3xl text-[#f5f0e8] mb-6">Book an Appointment</h3>
            <a href="tel:+918488910779" className="inline-block bg-[#c9a96e] px-8 py-4 rounded-full text-[#0a2420] font-bold text-xl hover:bg-[#e0c087] transition-colors mb-4">
              +91 84889 10779
            </a>
            <p className="text-[#f5f0e8]/60 uppercase tracking-widest text-sm">Owner: Anwer Mansuri</p>
          </div>
          <div className="border-t border-[#c9a96e]/20 pt-8 mt-12">
            <p className="text-[#f5f0e8]/50 text-sm">Made with love · NOOR Ladies Tailor & Boutique</p>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
