"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { Mic, Sliders, Ghost, Shield, Monitor, Apple, ChevronDown, X } from "lucide-react";


const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

type ModalType = "privacy" | "terms" | "contact" | null;

export default function SlapLaptopLanding() {
  const [activeModal, setActiveModal] = useState<ModalType>(null);

  useEffect(() => {
    if (activeModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [activeModal]);

  return (
    <>

      <main className="min-h-screen bg-[#0A0A0A] text-white font-sans selection:bg-[#FF007F] selection:text-white overflow-x-hidden">
        
        {/* SECTION 1: HERO */}
        <section className="relative px-6 pt-32 pb-24 md:pt-40 md:pb-32 flex flex-col items-center text-center max-w-5xl mx-auto">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="flex flex-col items-center w-full">
            <motion.span variants={fadeUp} className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[#A3A3A3] text-xs font-semibold tracking-widest uppercase mb-8">
              Works on macOS & Windows
            </motion.span>
            
            <motion.h1 variants={fadeUp} className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-[0.85] mb-6 uppercase">
              Slap your laptop.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF007F] to-[#8A2BE2]">
                It screams back.
              </span>
            </motion.h1>

            <motion.p variants={fadeUp} className="text-xl md:text-3xl text-[#A3A3A3] mb-12 font-bold tracking-tight">
              That's it. That's the entire app.
            </motion.p>

            {/* <motion.div variants={fadeUp} className="w-full max-w-4xl aspect-video rounded-2xl border border-white/10 bg-[#121212] shadow-[0_0_60px_rgba(138,43,226,0.15)] flex items-center justify-center mb-14 relative group">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#FF007F]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
              <span className="text-[#A3A3A3] font-bold tracking-widest uppercase flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-[#FF007F] animate-pulse" />
                Viral Video Placeholder
              </span>
            </motion.div> */}

            <motion.div variants={fadeUp} className="flex flex-col items-center w-full max-w-md">
              <a 
                href="https://e-bookstore.lemonsqueezy.com/checkout/buy/09224ca3-a2a9-4cdb-8333-fb1b88a7a040?logo=0&discount=0"
                className="w-full relative px-8 py-6 rounded-xl bg-[#FF007F] text-white font-black text-2xl md:text-3xl uppercase tracking-wide hover:bg-[#E60073] shadow-[0_0_30px_rgba(255,0,127,0.4)] hover:shadow-[0_0_50px_rgba(255,0,127,0.8)] transition-all duration-300 scale-100 hover:scale-[1.02] active:scale-95 text-center flex items-center justify-center"
              >
                Get it for $3
              </a>
              <span className="text-[#A3A3A3] text-sm mt-4 font-semibold uppercase tracking-wider">
                Universal compatibility. No special hardware required.
              </span>
            </motion.div>
          </motion.div>
        </section>

        {/* SECTION 2: PURE MAGIC */}
        <section className="py-24 border-y border-white/10 bg-[#121212]">
          <div className="max-w-6xl mx-auto px-6">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-5xl md:text-6xl font-black tracking-tighter mb-6 uppercase leading-none">
                  Your laptop has <span className="text-[#8A2BE2]">feelings</span> now.
                </h2>
                <p className="text-[#A3A3A3] text-xl leading-relaxed font-medium">
                  Powered by smart acoustic peak analysis. Slap the chassis or hit the desk—our algorithm detects the spike and triggers the reaction. Flawless execution on any device with a built-in microphone.
                </p>
              </div>
              <div className="flex justify-center md:justify-end gap-12">
                <Apple className="w-32 h-32 text-white/20 drop-shadow-[0_0_20px_rgba(255,255,255,0.1)]" />
                <Monitor className="w-32 h-32 text-white/20 drop-shadow-[0_0_20px_rgba(255,255,255,0.1)]" />
              </div>
            </motion.div>
          </div>
        </section>

        {/* SECTION 3: CORE FEATURES */}
        <section className="py-32 px-6 max-w-6xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}>
            <motion.h2 variants={fadeUp} className="text-5xl md:text-7xl font-black tracking-tighter text-center mb-20 uppercase">
              Inside the Box
            </motion.h2>
            <div className="grid md:grid-cols-2 gap-6">
              <FeatureCard icon={Mic} title="Smart Detection" desc="Reacts instantly to sudden acoustic spikes, not just physical movement." />
              <FeatureCard icon={Sliders} title="Custom Sensitivity" desc="Dial it in. From a feather landing to a full commitment strike." />
              <FeatureCard icon={Ghost} title="Stealth Mode" desc="Lurks silently in your menu bar or system tray. No annoying dock icons." />
              <FeatureCard icon={Shield} title="Spam Protection" desc="Built-in cooldown timer prevents audio meltdowns during rapid typing." />
            </div>
          </motion.div>
        </section>

        {/* SECTION 4: PRICING / CTA */}
        <section className="py-32 px-6 text-center border-t border-white/10 bg-[#121212]">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} className="max-w-4xl mx-auto flex flex-col items-center">
            <h2 className="text-5xl md:text-8xl font-black tracking-tighter mb-12 uppercase leading-[0.9]">
              <span className="text-[#FF007F] block mb-4 drop-shadow-[0_0_20px_rgba(255,0,127,0.5)]">$3.</span>
              Less than an espresso.<br />
              Way more fun.
            </h2>
            <a 
              href="https://e-bookstore.lemonsqueezy.com/checkout/buy/09224ca3-a2a9-4cdb-8333-fb1b88a7a040?logo=0&discount=0"
              className="w-full max-w-md relative px-8 py-6 rounded-xl bg-[#FF007F] text-white font-black text-2xl md:text-3xl uppercase tracking-wide hover:bg-[#E60073] shadow-[0_0_40px_rgba(255,0,127,0.5)] hover:shadow-[0_0_60px_rgba(255,0,127,0.9)] transition-all duration-300 scale-100 hover:scale-[1.03] active:scale-95 text-center flex items-center justify-center"
            >
              Get it for $3
            </a>
          </motion.div>
        </section>

        {/* SECTION 5: FAQ */}
        <section className="py-32 px-6 max-w-3xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-12 uppercase">Questions?</h2>
            <div className="space-y-4">
              <FAQItem question="Will I void my warranty?" answer="No. The app reacts to acoustic volume (RMS), not physical destruction. A sharp clap on the desk works just as well. Don't break your hardware." />
              <FAQItem question="Does it work on older laptops?" answer="Yes. If it has a microphone and runs macOS or Windows, it works perfectly." />
              <FAQItem question="Are you recording my conversations?" answer="Absolutely not. The app only monitors raw volume levels in real-time. It doesn't save audio and works 100% offline." />
            </div>
          </motion.div>
        </section>

        {/* SECTION 6: FOOTER */}
        <footer className="border-t border-white/10 py-10 px-6 bg-[#0A0A0A]">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-[#A3A3A3] font-semibold text-sm uppercase tracking-wider">
            <p>© 2026 SlapLaptop.</p>
            <div className="flex gap-8">
              <button onClick={() => setActiveModal("privacy")} className="hover:text-white transition-colors">PRIVACY</button>
              <button onClick={() => setActiveModal("terms")} className="hover:text-white transition-colors">TERMS</button>
              <button onClick={() => setActiveModal("contact")} className="hover:text-white transition-colors">CONTACT</button>
            </div>
          </div>
        </footer>

        {/* MODAL OVERLAYS */}
        <AnimatePresence>
          {activeModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
              onClick={() => setActiveModal(null)}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 20 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="w-full max-w-3xl max-h-[85vh] bg-[#121212] border border-white/10 rounded-2xl flex flex-col shadow-2xl relative"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="absolute top-0 right-0 p-6 z-10">
                  <button
                    onClick={() => setActiveModal(null)}
                    className="p-2 bg-black/40 hover:bg-white/10 rounded-full transition-colors text-white"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
                <div className="overflow-y-auto p-8 sm:p-12 custom-scrollbar">
                  <ModalContent type={activeModal} />
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </>
  );
}

function FeatureCard({ icon: Icon, title, desc }: { icon: any, title: string, desc: string }) {
  return (
    <motion.div variants={fadeUp} className="bg-[#121212] border border-white/10 p-10 rounded-2xl hover:border-[#8A2BE2] transition-colors group">
      <Icon className="w-12 h-12 text-[#8A2BE2] mb-8 group-hover:scale-110 transition-transform duration-300 drop-shadow-[0_0_15px_rgba(138,43,226,0.6)]" />
      <h3 className="text-3xl font-black mb-4 uppercase tracking-tight">{title}</h3>
      <p className="text-[#A3A3A3] text-lg leading-relaxed font-medium">{desc}</p>
    </motion.div>
  );
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-white/10 bg-[#121212] rounded-xl overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-8 py-6 flex justify-between items-center text-left hover:bg-white/5 transition-colors focus:outline-none"
      >
        <span className="font-bold text-xl md:text-2xl tracking-tight">{question}</span>
        <ChevronDown className={`w-6 h-6 text-[#A3A3A3] transition-transform duration-300 shrink-0 ${isOpen ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="px-8 pb-6 text-[#A3A3A3] text-lg leading-relaxed font-medium">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ModalContent({ type }: { type: ModalType }) {
  if (type === "privacy") {
    return (
      <div className="text-[#A3A3A3] space-y-6 text-base md:text-lg leading-relaxed">
        <h2 className="text-4xl md:text-5xl font-black text-[#FF007F] uppercase tracking-tight mb-2">Privacy Policy</h2>
        <p className="font-bold text-white mb-8">Effective Date: April 2, 2026</p>
        
        <p>SlapLaptop ("we", "us", or "our") is committed to protecting your privacy. This policy explains our data practices for the SlapLaptop desktop application.</p>
        
        <h3 className="text-2xl font-bold text-white mt-8 uppercase tracking-tight">No Data Collection</h3>
        <p>The SlapLaptop application does not collect, store, transmit, or share any personal data, telemetry, or analytics.</p>
        
        <h3 className="text-2xl font-bold text-white mt-8 uppercase tracking-tight">Microphone Usage and Audio Processing</h3>
        <ul className="list-disc pl-6 space-y-2">
          <li>SlapLaptop requires access to your device's microphone solely to calculate real-time audio volume levels (RMS) to detect acoustic spikes.</li>
          <li>All audio processing happens 100% locally on your device.</li>
          <li>No audio is ever recorded, saved to your hard drive, or sent over the internet.</li>
          <li>The application operates completely offline.</li>
        </ul>
        
        <h3 className="text-2xl font-bold text-white mt-8 uppercase tracking-tight">Changes to this Policy</h3>
        <p>We may update this policy from time to time. Any changes will be posted on this page.</p>
        
        <h3 className="text-2xl font-bold text-white mt-8 uppercase tracking-tight">Contact</h3>
        <p>If you have any questions about this Privacy Policy, please contact us at: <a href="mailto:alpamisli@yandex.com" className="text-[#8A2BE2] hover:text-white transition-colors">alpamisli@yandex.com</a></p>
      </div>
    );
  }

  if (type === "terms") {
    return (
      <div className="text-[#A3A3A3] space-y-6 text-base md:text-lg leading-relaxed">
        <h2 className="text-4xl md:text-5xl font-black text-[#FF007F] uppercase tracking-tight mb-2">Terms of Service</h2>
        <p className="font-bold text-white mb-8">Effective Date: April 2, 2026</p>
        
        <p>By downloading, installing, or using the SlapLaptop software ("Application"), you agree to be bound by these Terms of Service.</p>
        
        <h3 className="text-2xl font-bold text-white mt-8 uppercase tracking-tight">Assumption of Risk and Limitation of Liability (CRITICAL)</h3>
        <p>SlapLaptop is a novelty/entertainment application. You are entirely responsible for how you physically interact with your hardware. Under no circumstances shall the creator of SlapLaptop be held liable for any physical damage, hardware failure, warranty voidance, or data loss that occurs to your computer, laptop, or peripherals while using this Application. Do not strike your device with excessive force. A light tap on the desk is sufficient.</p>
        
        <h3 className="text-2xl font-bold text-white mt-8 uppercase tracking-tight">"As Is" Software</h3>
        <p>The Application is provided "as is" and "as available", without warranty of any kind, express or implied. We do not guarantee that the Application will be error-free or compatible with all future operating system updates.</p>
        
        <h3 className="text-2xl font-bold text-white mt-8 uppercase tracking-tight">Refunds</h3>
        <p>Due to the non-returnable digital nature of the software, all sales are final. We do not offer refunds once the software has been downloaded.</p>
        
        <h3 className="text-2xl font-bold text-white mt-8 uppercase tracking-tight">Intellectual Property</h3>
        <p>You may not reverse-engineer, decompile, or redistribute the Application without explicit permission.</p>
      </div>
    );
  }

  if (type === "contact") {
    return (
      <div className="text-[#A3A3A3] space-y-6 text-base md:text-lg leading-relaxed">
        <h2 className="text-4xl md:text-5xl font-black text-[#FF007F] uppercase tracking-tight mb-8">Contact Support</h2>
        
        <h3 className="text-2xl font-bold text-white uppercase tracking-tight">Need Help?</h3>
        <p>SlapLaptop is a simple utility, but if you run into critical bugs or need support with your purchase, reach out.</p>
        
        <div className="bg-white/5 border border-white/10 rounded-xl p-6 my-8 space-y-4">
          <div>
            <span className="block text-sm font-bold uppercase tracking-wider text-white/50 mb-1">Email</span>
            <a href="mailto:alpamisli@yandex.com" className="text-[#8A2BE2] hover:text-white font-bold transition-colors">alpamisli@yandex.com</a>
          </div>
          <div>
            <span className="block text-sm font-bold uppercase tracking-wider text-white/50 mb-1">LinkedIn</span>
            <a href="https://www.linkedin.com/in/alpamis-adilbekov/" target="_blank" rel="noopener noreferrer" className="text-[#8A2BE2] hover:text-white font-bold transition-colors break-all">LinkedIn</a>
          </div>
        </div>
        
        <p className="italic text-sm">(Please include your OS version and order number in the email).</p>
        <p className="font-bold text-white mt-8">We aim to respond to all inquiries within 24-48 hours.</p>
      </div>
    );
  }

  return null;
}