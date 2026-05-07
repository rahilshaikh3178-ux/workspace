import { Link } from "wouter";
import { motion } from "framer-motion";
import logoImg from "@assets/ChatGPT_Image_May_7,_2026,_07_53_26_PM_1778163817760.png";

const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

export default function Home() {
  return (
    <div className="min-h-screen text-[#f5f0e8] overflow-x-hidden">
      {/* Hero */}
      <section className="h-screen flex flex-col items-center justify-center relative px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="mb-8"
        >
          <img src={logoImg} alt="NOOR Logo" className="w-32 h-32 rounded-full border-2 border-[#c9a96e]" />
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-display text-6xl md:text-8xl text-[#c9a96e] mb-4 tracking-wider"
        >
          NOOR
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-[#c07a5f] tracking-[0.3em] text-sm md:text-base mb-12 text-center"
        >
          LADIES TAILOR & BOUTIQUE
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="flex flex-col md:flex-row gap-6 items-center"
        >
          <a href="tel:+918488910779" className="flex items-center gap-2 border border-[#c9a96e] px-6 py-3 rounded-full text-[#c9a96e] hover:bg-[#c9a96e] hover:text-[#0a2420] transition-colors">
            <span>📞</span> +91 84889 10779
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
              <div className="w-full h-full bg-gradient-to-br from-[#0a2420] to-[#c07a5f]/20 rounded flex items-center justify-center">
                <span className="font-display text-[#c9a96e]/50 text-2xl">Visual Placeholder</span>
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