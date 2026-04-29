import { useState, useEffect, useRef } from "react";
import { motion, useInView, useScroll, useTransform, AnimatePresence } from "framer-motion";

const COLORS = {
  sky: "#0ea5e9",
  skyDark: "#0284c7",
  skyLight: "#e0f2fe",
  skyMid: "#38bdf8",
  dark: "#0c1a2e",
  darkMid: "#1e3a5f",
  text: "#1e293b",
  muted: "#64748b",
  white: "#ffffff",
  accent: "#f59e0b",
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

function AnimatedSection({ children, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      variants={stagger}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const services = [
  { icon: "🚿", title: "Leak Detection & Repair", desc: "Advanced leak detection using cutting-edge technology. We find and fix leaks fast before they become costly disasters." },
  { icon: "🚽", title: "Drain Cleaning", desc: "Professional hydro-jetting and snaking services to clear stubborn clogs and keep your drains flowing freely." },
  { icon: "🔧", title: "Pipe Installation", desc: "Expert installation of copper, PVC, and PEX piping systems for new construction and complete re-pipes." },
  { icon: "🌡️", title: "Water Heater Services", desc: "Installation, repair, and replacement of traditional and tankless water heaters for maximum efficiency." },
  { icon: "🏠", title: "Bathroom Remodeling", desc: "Complete bathroom plumbing overhauls — fixtures, tubs, showers, and full system upgrades." },
  { icon: "🚨", title: "24/7 Emergency", desc: "Burst pipes, severe leaks, sewer backups — we respond within 60 minutes, day or night." },
];

const stats = [
  { value: "15+", label: "Years Experience" },
  { value: "4,800+", label: "Happy Customers" },
  { value: "98%", label: "Satisfaction Rate" },
  { value: "60 min", label: "Emergency Response" },
];

const testimonials = [
  { name: "Sarah M.", location: "Brooklyn, NY", text: "Plumbing Services LLC and his crew fixed our burst pipe at 2am without hesitation. True professionals — clean, fast, and fairly priced.", stars: 5 },
  { name: "David T.", location: "Queens, NY", text: "Completely re-piped our 1940s home. The work was immaculate and they finished ahead of schedule. Highly recommend!", stars: 5 },
  { name: "Linda K.", location: "Manhattan, NY", text: "Used them three times now. Every single visit has been excellent. Plumbing Services LLC is the only plumber I'll ever call.", stars: 5 },
];

const faqs = [
  { q: "Do you offer free estimates?", a: "Yes! We provide free on-site estimates for all non-emergency services. Our technician will assess your needs and give you a transparent, upfront quote with no hidden fees." },
  { q: "Are you licensed and insured?", a: "Absolutely. Plumbing Services LLC is fully licensed, bonded, and insured in New York State. All our plumbers are certified master plumbers." },
  { q: "How quickly can you respond to emergencies?", a: "We guarantee a 60-minute response time for emergencies, 24 hours a day, 7 days a week, including holidays." },
  { q: "Do you offer a warranty on your work?", a: "All our work comes with a 1-year labor warranty, plus manufacturer warranties on all parts and fixtures we install." },
];

function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? "rgba(12,26,46,0.97)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        transition: "background 0.4s, box-shadow 0.4s",
        boxShadow: scrolled ? "0 2px 40px rgba(14,165,233,0.08)" : "none",
        padding: "0 5vw",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 70 }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 38, height: 38, borderRadius: 10, background: "linear-gradient(135deg, #0ea5e9, #0284c7)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>🔧</div>
          <div>
            <div style={{ color: COLORS.white, fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 17, lineHeight: 1.1 }}>Plumbing Services LLC</div>
            <div style={{ color: COLORS.skyMid, fontSize: 10, fontWeight: 500, letterSpacing: "0.12em", textTransform: "uppercase" }}>LLC</div>
          </div>
        </div>

        {/* Desktop nav */}
        <div style={{ display: "flex", gap: 32, alignItems: "center" }} className="desktop-nav">
          {["Services", "About", "Testimonials", "FAQ", "Contact"].map(item => (
            <a key={item} href={`#${item.toLowerCase()}`} style={{ color: "rgba(255,255,255,0.8)", textDecoration: "none", fontSize: 14, fontWeight: 500, letterSpacing: "0.02em", transition: "color 0.2s" }}
              onMouseEnter={e => e.target.style.color = COLORS.skyMid}
              onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.8)"}
            >{item}</a>
          ))}
          <motion.a href="#contact" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
            style={{ background: "linear-gradient(135deg, #0ea5e9, #0284c7)", color: COLORS.white, padding: "10px 22px", borderRadius: 8, textDecoration: "none", fontSize: 14, fontWeight: 600, boxShadow: "0 4px 20px rgba(14,165,233,0.35)" }}>
            Get a Quote
          </motion.a>
        </div>

        {/* Mobile menu btn */}
        <button onClick={() => setMenuOpen(v => !v)} style={{ display: "none", background: "none", border: "none", color: COLORS.white, fontSize: 24, cursor: "pointer" }} className="mobile-menu-btn">☰</button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            style={{ background: "rgba(12,26,46,0.98)", padding: "16px 5vw 24px", borderTop: "1px solid rgba(14,165,233,0.15)" }}>
            {["Services", "About", "Testimonials", "FAQ", "Contact"].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}
                style={{ display: "block", color: "rgba(255,255,255,0.85)", textDecoration: "none", padding: "10px 0", fontSize: 15, borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                {item}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) { .desktop-nav { display: none !important; } .mobile-menu-btn { display: block !important; } }
      `}</style>
    </motion.nav>
  );
}

function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 120]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <section style={{ minHeight: "100vh", position: "relative", overflow: "hidden", display: "flex", alignItems: "center", background: `linear-gradient(160deg, ${COLORS.dark} 0%, ${COLORS.darkMid} 60%, #0e4a7a 100%)` }}>
      {/* Animated bg blobs */}
      <motion.div style={{ position: "absolute", width: 700, height: 700, borderRadius: "50%", background: "radial-gradient(circle, rgba(14,165,233,0.18) 0%, transparent 70%)", top: -200, right: -200, y }} />
      <motion.div style={{ position: "absolute", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(56,189,248,0.12) 0%, transparent 70%)", bottom: -100, left: -100, y }} />

      {/* Grid pattern */}
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(14,165,233,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(14,165,233,0.04) 1px, transparent 1px)", backgroundSize: "50px 50px" }} />

      <motion.div style={{ position: "absolute", inset: 0, opacity }} />

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "120px 5vw 80px", position: "relative", zIndex: 1, width: "100%" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }} className="hero-grid">
          <div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }}
              style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(14,165,233,0.15)", border: "1px solid rgba(14,165,233,0.3)", borderRadius: 100, padding: "6px 16px", marginBottom: 24 }}>
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#22c55e", display: "inline-block", animation: "pulse 2s infinite" }} />
              <span style={{ color: COLORS.skyMid, fontSize: 13, fontWeight: 500 }}>Available 24/7 — Call Now</span>
            </motion.div>

            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.8 }}
              style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(42px, 6vw, 72px)", fontWeight: 900, lineHeight: 1.05, color: COLORS.white, margin: "0 0 20px" }}>
              Expert Plumbing<br />
              <span style={{ color: COLORS.skyMid }}>You Can Trust</span>
            </motion.h1>

            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.7 }}
              style={{ color: "rgba(255,255,255,0.65)", fontSize: 18, lineHeight: 1.7, marginBottom: 36, maxWidth: 480 }}>
              Plumbing Services LLC has served New York for 15+ years. Licensed master plumbers delivering fast, reliable, and affordable solutions for every plumbing need.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65 }}
              style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <motion.a href="#contact" whileHover={{ scale: 1.04, boxShadow: "0 8px 40px rgba(14,165,233,0.5)" }} whileTap={{ scale: 0.97 }}
                style={{ background: "linear-gradient(135deg, #0ea5e9, #0284c7)", color: COLORS.white, padding: "16px 32px", borderRadius: 10, textDecoration: "none", fontWeight: 700, fontSize: 16, boxShadow: "0 4px 24px rgba(14,165,233,0.4)", display: "inline-block" }}>
                Get Free Estimate
              </motion.a>
              <motion.a href="tel:+15551234567" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                style={{ border: "1.5px solid rgba(14,165,233,0.4)", color: COLORS.white, padding: "16px 28px", borderRadius: 10, textDecoration: "none", fontWeight: 600, fontSize: 16, display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(14,165,233,0.08)" }}>
                📞 (555) 123-4567
              </motion.a>
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}
              style={{ display: "flex", gap: 24, marginTop: 40, flexWrap: "wrap" }}>
              {["✅ Licensed & Insured", "⚡ 60-Min Emergency", "💯 1-Year Warranty"].map(badge => (
                <span key={badge} style={{ color: "rgba(255,255,255,0.6)", fontSize: 13, fontWeight: 500 }}>{badge}</span>
              ))}
            </motion.div>
          </div>

          {/* Hero card */}
          <motion.div initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(14,165,233,0.2)", borderRadius: 24, padding: 36, backdropFilter: "blur(12px)" }} className="hero-card">
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
              {stats.map(({ value, label }) => (
                <div key={label} style={{ background: "rgba(14,165,233,0.08)", border: "1px solid rgba(14,165,233,0.15)", borderRadius: 14, padding: "20px 16px", textAlign: "center" }}>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 32, fontWeight: 700, color: COLORS.skyMid }}>{value}</div>
                  <div style={{ color: "rgba(255,255,255,0.55)", fontSize: 12, marginTop: 4, fontWeight: 500 }}>{label}</div>
                </div>
              ))}
            </div>
            <div style={{ background: "rgba(14,165,233,0.1)", border: "1px solid rgba(14,165,233,0.2)", borderRadius: 14, padding: "18px 20px" }}>
              <div style={{ color: COLORS.white, fontWeight: 600, fontSize: 15, marginBottom: 6 }}>🚨 Emergency? We're Ready!</div>
              <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 13, lineHeight: 1.6 }}>Call us anytime — 24/7 emergency service with guaranteed 60-minute response time across New York.</div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Wave */}
      <div style={{ position: "absolute", bottom: -1, left: 0, right: 0 }}>
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display: "block" }}>
          <path d="M0 40 C240 80 480 0 720 40 C960 80 1200 0 1440 40 L1440 80 L0 80 Z" fill="white" />
        </svg>
      </div>

      <style>{`
        @keyframes pulse { 0%, 100% { opacity: 1 } 50% { opacity: 0.4 } }
        @media (max-width: 768px) { .hero-grid { grid-template-columns: 1fr !important; } .hero-card { display: none; } }
      `}</style>
    </section>
  );
}

function Services() {
  return (
    <section id="services" style={{ padding: "100px 5vw", background: COLORS.white }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <AnimatedSection>
          <motion.div variants={fadeUp} style={{ textAlign: "center", marginBottom: 64 }}>
            <div style={{ color: COLORS.sky, fontWeight: 700, fontSize: 13, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12 }}>What We Do</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 800, color: COLORS.dark, margin: "0 0 16px" }}>
              Complete Plumbing Solutions
            </h2>
            <p style={{ color: COLORS.muted, fontSize: 18, maxWidth: 560, margin: "0 auto" }}>From dripping faucets to full system overhauls — we handle it all with precision and care.</p>
          </motion.div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
            {services.map((s, i) => (
              <motion.div key={s.title} variants={fadeUp} whileHover={{ y: -6, boxShadow: "0 20px 60px rgba(14,165,233,0.15)" }}
                style={{ background: COLORS.white, border: "1px solid #e2e8f0", borderRadius: 18, padding: "32px 28px", transition: "box-shadow 0.3s", cursor: "default", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, ${COLORS.sky}, ${COLORS.skyMid})`, borderRadius: "18px 18px 0 0" }} />
                <div style={{ fontSize: 36, marginBottom: 16 }}>{s.icon}</div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, color: COLORS.dark, margin: "0 0 12px" }}>{s.title}</h3>
                <p style={{ color: COLORS.muted, fontSize: 15, lineHeight: 1.7, margin: 0 }}>{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" style={{ padding: "100px 5vw", background: "#f8fafc" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }} className="about-grid">
          <AnimatedSection>
            <motion.div variants={fadeUp} style={{ color: COLORS.sky, fontWeight: 700, fontSize: 13, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12 }}>Our Story</motion.div>
            <motion.h2 variants={fadeUp} style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(30px, 4vw, 48px)", fontWeight: 800, color: COLORS.dark, margin: "0 0 24px", lineHeight: 1.15 }}>
              Built on Trust,<br />Driven by Quality
            </motion.h2>
            <motion.p variants={fadeUp} style={{ color: COLORS.muted, fontSize: 16, lineHeight: 1.8, marginBottom: 20 }}>
              Founded in 2009 by Plumbing Services LLC, a master plumber with a passion for honest work and fair pricing. What started as a one-man operation has grown into a trusted team of certified plumbers serving thousands of New York households.
            </motion.p>
            <motion.p variants={fadeUp} style={{ color: COLORS.muted, fontSize: 16, lineHeight: 1.8, marginBottom: 32 }}>
              We believe great plumbing is about more than fixing pipes — it's about giving homeowners peace of mind. Every technician on our team is background-checked, licensed, and committed to leaving your home cleaner than we found it.
            </motion.p>
            <motion.div variants={fadeUp} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {["Master Plumber License #MPL-2009-4821", "Better Business Bureau A+ Rating", "Home Advisor Top Rated Pro 2020–2024", "EPA WaterSense Certified Partner"].map(item => (
                <div key={item} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 22, height: 22, borderRadius: "50%", background: "linear-gradient(135deg, #0ea5e9, #0284c7)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: COLORS.white, flexShrink: 0 }}>✓</div>
                  <span style={{ color: COLORS.text, fontSize: 15, fontWeight: 500 }}>{item}</span>
                </div>
              ))}
            </motion.div>
          </AnimatedSection>

          <AnimatedSection>
            <motion.div variants={fadeUp} style={{ position: "relative" }}>
              <div style={{ background: `linear-gradient(135deg, ${COLORS.dark} 0%, ${COLORS.darkMid} 100%)`, borderRadius: 24, padding: 48, color: COLORS.white }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, marginBottom: 8 }}>Plumbing Services LLC</div>
                <div style={{ color: COLORS.skyMid, fontSize: 14, fontWeight: 600, marginBottom: 24 }}>Founder & Master Plumber</div>
                <p style={{ color: "rgba(255,255,255,0.7)", lineHeight: 1.8, fontSize: 15, marginBottom: 28 }}>
                  "Every job we take on gets the same attention and care I'd give my own home. My name is on the company, and I take that personally."
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                  {[["15+", "Years Licensed"], ["12", "Team Members"], ["4,800+", "Jobs Completed"], ["5⭐", "Avg. Rating"]].map(([val, lab]) => (
                    <div key={lab} style={{ textAlign: "center", background: "rgba(14,165,233,0.1)", borderRadius: 12, padding: "16px 8px" }}>
                      <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, fontWeight: 700, color: COLORS.skyMid }}>{val}</div>
                      <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 12 }}>{lab}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ position: "absolute", top: -12, right: -12, width: 80, height: 80, borderRadius: 20, background: `linear-gradient(135deg, ${COLORS.sky}, ${COLORS.skyMid})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, boxShadow: "0 8px 30px rgba(14,165,233,0.4)" }}>🏆</div>
            </motion.div>
          </AnimatedSection>
        </div>
      </div>
      <style>{`@media (max-width: 768px) { .about-grid { grid-template-columns: 1fr !important; gap: 40px !important; } }`}</style>
    </section>
  );
}

function Testimonials() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActive(a => (a + 1) % testimonials.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="testimonials" style={{ padding: "100px 5vw", background: `linear-gradient(160deg, ${COLORS.dark} 0%, ${COLORS.darkMid} 100%)`, position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: -200, right: -200, width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle, rgba(14,165,233,0.12) 0%, transparent 70%)" }} />

      <div style={{ maxWidth: 900, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <AnimatedSection>
          <motion.div variants={fadeUp} style={{ textAlign: "center", marginBottom: 60 }}>
            <div style={{ color: COLORS.skyMid, fontWeight: 700, fontSize: 13, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12 }}>What Clients Say</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(30px, 5vw, 48px)", fontWeight: 800, color: COLORS.white, margin: 0 }}>Trusted by New Yorkers</h2>
          </motion.div>
        </AnimatedSection>

        <AnimatePresence mode="wait">
          <motion.div key={active} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.5 }}
            style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(14,165,233,0.2)", borderRadius: 24, padding: "48px 40px", textAlign: "center", backdropFilter: "blur(12px)" }}>
            <div style={{ fontSize: 24, marginBottom: 24, color: COLORS.accent }}>{"★".repeat(testimonials[active].stars)}</div>
            <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(18px, 3vw, 24px)", color: COLORS.white, lineHeight: 1.7, marginBottom: 28, fontStyle: "italic" }}>
              "{testimonials[active].text}"
            </p>
            <div style={{ color: COLORS.skyMid, fontWeight: 700, fontSize: 16 }}>{testimonials[active].name}</div>
            <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 13, marginTop: 4 }}>{testimonials[active].location}</div>
          </motion.div>
        </AnimatePresence>

        <div style={{ display: "flex", justifyContent: "center", gap: 10, marginTop: 28 }}>
          {testimonials.map((_, i) => (
            <button key={i} onClick={() => setActive(i)}
              style={{ width: i === active ? 28 : 10, height: 10, borderRadius: 5, background: i === active ? COLORS.sky : "rgba(255,255,255,0.2)", border: "none", cursor: "pointer", transition: "all 0.3s" }} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const [open, setOpen] = useState(null);

  return (
    <section id="faq" style={{ padding: "100px 5vw", background: COLORS.white }}>
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        <AnimatedSection>
          <motion.div variants={fadeUp} style={{ textAlign: "center", marginBottom: 60 }}>
            <div style={{ color: COLORS.sky, fontWeight: 700, fontSize: 13, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12 }}>FAQ</div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(30px, 5vw, 48px)", fontWeight: 800, color: COLORS.dark, margin: 0 }}>Common Questions</h2>
          </motion.div>

          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {faqs.map((faq, i) => (
              <motion.div key={i} variants={fadeUp}
                style={{ border: `1.5px solid ${open === i ? COLORS.sky : "#e2e8f0"}`, borderRadius: 14, overflow: "hidden", transition: "border-color 0.3s" }}>
                <button onClick={() => setOpen(open === i ? null : i)}
                  style={{ width: "100%", textAlign: "left", padding: "22px 24px", background: open === i ? COLORS.skyLight : COLORS.white, border: "none", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", transition: "background 0.3s" }}>
                  <span style={{ fontWeight: 600, fontSize: 16, color: COLORS.dark }}>{faq.q}</span>
                  <motion.span animate={{ rotate: open === i ? 45 : 0 }} transition={{ duration: 0.3 }}
                    style={{ fontSize: 22, color: COLORS.sky, lineHeight: 1, flexShrink: 0, marginLeft: 12 }}>+</motion.span>
                </button>
                <AnimatePresence>
                  {open === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35 }}
                      style={{ overflow: "hidden" }}>
                      <div style={{ padding: "0 24px 22px", color: COLORS.muted, lineHeight: 1.8, fontSize: 15 }}>{faq.a}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", service: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = () => {
    if (form.name && form.phone) setSent(true);
  };

  return (
    <section id="contact" style={{ padding: "100px 5vw", background: "#f8fafc" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 70, alignItems: "start" }} className="contact-grid">
          <AnimatedSection>
            <motion.div variants={fadeUp} style={{ color: COLORS.sky, fontWeight: 700, fontSize: 13, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12 }}>Get In Touch</motion.div>
            <motion.h2 variants={fadeUp} style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(30px, 4vw, 46px)", fontWeight: 800, color: COLORS.dark, margin: "0 0 20px", lineHeight: 1.15 }}>
              Ready to Fix It?<br />Let's Talk.
            </motion.h2>
            <motion.p variants={fadeUp} style={{ color: COLORS.muted, lineHeight: 1.8, marginBottom: 40, fontSize: 16 }}>
              Contact us for a free estimate or emergency service. We respond fast and get the job done right.
            </motion.p>
            {[
              { icon: "📞", label: "Phone", val: "(555) 123-4567", href: "tel:+15551234567" },
              { icon: "✉️", label: "Email", val: "hello@plumbingservicesllc.com", href: "mailto:hello@plumbingservicesllc.com" },
              { icon: "📍", label: "Service Area", val: "All 5 NYC Boroughs", href: "#" },
              { icon: "🕐", label: "Hours", val: "24/7 Emergency Available", href: "#" },
            ].map(({ icon, label, val, href }) => (
              <motion.a key={label} variants={fadeUp} href={href}
                style={{ display: "flex", alignItems: "center", gap: 16, padding: "16px 0", borderBottom: "1px solid #e2e8f0", textDecoration: "none", transition: "color 0.2s" }}
                onMouseEnter={e => { e.currentTarget.querySelector('.ci-val').style.color = COLORS.sky; }}
                onMouseLeave={e => { e.currentTarget.querySelector('.ci-val').style.color = COLORS.dark; }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: COLORS.skyLight, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>{icon}</div>
                <div>
                  <div style={{ color: COLORS.muted, fontSize: 12, fontWeight: 500 }}>{label}</div>
                  <div className="ci-val" style={{ color: COLORS.dark, fontSize: 15, fontWeight: 600, transition: "color 0.2s" }}>{val}</div>
                </div>
              </motion.a>
            ))}
          </AnimatedSection>

          <AnimatedSection>
            <motion.div variants={fadeUp} style={{ background: COLORS.white, borderRadius: 24, padding: 40, boxShadow: "0 8px 60px rgba(14,165,233,0.1)", border: "1px solid #e2e8f0" }}>
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div key="success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} style={{ textAlign: "center", padding: "40px 20px" }}>
                    <div style={{ fontSize: 64, marginBottom: 20 }}>✅</div>
                    <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: COLORS.dark, marginBottom: 12 }}>Message Sent!</h3>
                    <p style={{ color: COLORS.muted }}>We'll reach out within 30 minutes to schedule your service.</p>
                    <button onClick={() => { setSent(false); setForm({ name: "", phone: "", service: "", message: "" }); }}
                      style={{ marginTop: 20, background: "none", border: `1.5px solid ${COLORS.sky}`, color: COLORS.sky, borderRadius: 8, padding: "10px 24px", cursor: "pointer", fontWeight: 600 }}>
                      Send Another
                    </button>
                  </motion.div>
                ) : (
                  <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, color: COLORS.dark, marginBottom: 24 }}>Request a Free Quote</h3>
                    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                      {[
                        { name: "name", placeholder: "Your Full Name", type: "text" },
                        { name: "phone", placeholder: "Phone Number", type: "tel" },
                      ].map(({ name, placeholder, type }) => (
                        <input key={name} type={type} placeholder={placeholder} value={form[name]} onChange={e => setForm(f => ({ ...f, [name]: e.target.value }))}
                          style={{ padding: "14px 18px", border: "1.5px solid #e2e8f0", borderRadius: 10, fontSize: 15, outline: "none", fontFamily: "inherit", transition: "border-color 0.2s", width: "100%", boxSizing: "border-box" }}
                          onFocus={e => e.target.style.borderColor = COLORS.sky}
                          onBlur={e => e.target.style.borderColor = "#e2e8f0"} />
                      ))}
                      <select value={form.service} onChange={e => setForm(f => ({ ...f, service: e.target.value }))}
                        style={{ padding: "14px 18px", border: "1.5px solid #e2e8f0", borderRadius: 10, fontSize: 15, outline: "none", fontFamily: "inherit", background: COLORS.white, transition: "border-color 0.2s", boxSizing: "border-box" }}
                        onFocus={e => e.target.style.borderColor = COLORS.sky}
                        onBlur={e => e.target.style.borderColor = "#e2e8f0"}>
                        <option value="">Select Service Type</option>
                        {services.map(s => <option key={s.title} value={s.title}>{s.title}</option>)}
                        <option value="Other">Other / Not Sure</option>
                      </select>
                      <textarea placeholder="Describe the issue (optional)" value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} rows={4}
                        style={{ padding: "14px 18px", border: "1.5px solid #e2e8f0", borderRadius: 10, fontSize: 15, outline: "none", fontFamily: "inherit", resize: "vertical", transition: "border-color 0.2s", boxSizing: "border-box" }}
                        onFocus={e => e.target.style.borderColor = COLORS.sky}
                        onBlur={e => e.target.style.borderColor = "#e2e8f0"} />
                      <motion.button onClick={handleSubmit} whileHover={{ scale: 1.02, boxShadow: "0 8px 30px rgba(14,165,233,0.4)" }} whileTap={{ scale: 0.97 }}
                        style={{ background: "linear-gradient(135deg, #0ea5e9, #0284c7)", color: COLORS.white, border: "none", borderRadius: 10, padding: "16px", fontSize: 16, fontWeight: 700, cursor: "pointer", boxShadow: "0 4px 20px rgba(14,165,233,0.3)" }}>
                        Request Free Quote →
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </AnimatedSection>
        </div>
      </div>
      <style>{`@media (max-width: 768px) { .contact-grid { grid-template-columns: 1fr !important; gap: 40px !important; } }`}</style>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ background: COLORS.dark, color: "rgba(255,255,255,0.6)", padding: "60px 5vw 30px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 48, marginBottom: 48 }} className="footer-grid">
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <div style={{ width: 36, height: 36, borderRadius: 9, background: "linear-gradient(135deg, #0ea5e9, #0284c7)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🔧</div>
              <div>
                <div style={{ color: COLORS.white, fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 16 }}>Plumbing Services LLC</div>
                <div style={{ color: COLORS.skyMid, fontSize: 10, letterSpacing: "0.1em" }}>NEW YORK'S TRUSTED PLUMBER</div>
              </div>
            </div>
            <p style={{ fontSize: 14, lineHeight: 1.8, maxWidth: 280 }}>Serving New York City with expert plumbing solutions since 2009. Licensed, bonded, and always available.</p>
          </div>
          {[
            { title: "Services", links: ["Leak Detection", "Drain Cleaning", "Pipe Installation", "Water Heater", "Emergency Service"] },
            { title: "Company", links: ["About Us", "Our Team", "Reviews", "Service Areas", "Careers"] },
            { title: "Contact", links: ["(555) 123-4567", "hello@plumbingservicesllc.com", "Mon–Fri 7am–8pm", "24/7 Emergency", "Free Estimates"] },
          ].map(col => (
            <div key={col.title}>
              <div style={{ color: COLORS.white, fontWeight: 600, fontSize: 14, marginBottom: 16, letterSpacing: "0.05em" }}>{col.title}</div>
              {col.links.map(l => <div key={l} style={{ fontSize: 14, marginBottom: 10, cursor: "pointer", transition: "color 0.2s" }}
                onMouseEnter={e => e.target.style.color = COLORS.skyMid}
                onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.6)"}>{l}</div>)}
            </div>
          ))}
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <span style={{ fontSize: 13 }}>© 2025 Plumbing Services LLC. All rights reserved.</span>
          <span style={{ fontSize: 13 }}>License #MPL-2009-4821 · Fully Insured</span>
        </div>
      </div>
      <style>{`@media (max-width: 768px) { .footer-grid { grid-template-columns: 1fr 1fr !important; gap: 28px !important; } }`}</style>
    </footer>
  );
}

export default function App() {
  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", overflowX: "hidden" }}>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,800;0,900;1,700&family=DM+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
      <NavBar />
      <Hero />
      <Services />
      <About />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
}