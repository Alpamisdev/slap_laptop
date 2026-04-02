"use client";

import { motion, Variants } from "framer-motion";
import { Hand, Sliders, Zap, AlertTriangle } from "lucide-react";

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

export default function WelcomePage() {
  return (
    <main className="min-h-screen bg-[#0A0A0A] text-white font-sans selection:bg-[#FF007F] selection:text-white flex flex-col items-center py-24 px-6 overflow-x-hidden">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="w-full max-w-3xl flex flex-col"
      >
        {/* HEADER */}
        <motion.div variants={fadeUp} className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-[0.9] mb-6">
            You're in.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF007F] to-[#8A2BE2]">
              Let's make some noise.
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-[#A3A3A3] font-bold tracking-tight">
            SlapLaptop is now running silently in the background. Here is how to use it.
          </p>
        </motion.div>

        {/* STEPS */}
        <motion.div variants={fadeUp} className="space-y-6 mb-16">
          <StepCard 
            icon={Hand} 
            number="01"
            title="Find the Hand." 
            desc="Look for the 👋 icon in your macOS Menu Bar (top right) or Windows System Tray (bottom right). That's your control center." 
          />
          <StepCard 
            icon={Sliders} 
            number="02"
            title="Calibrate." 
            desc="Everyone's desk is different. Click the icon to adjust the Sensitivity. If it triggers while you type, lower it." 
          />
          <StepCard 
            icon={Zap} 
            number="03"
            title="Strike." 
            desc="Give your desk or the chassis of your laptop a firm, quick tap." 
          />
        </motion.div>

        {/* WARNING BLOCK */}
        <motion.div 
          variants={fadeUp} 
          className="border-2 border-[#FF3333]/30 bg-[#FF3333]/5 p-8 rounded-2xl mb-16 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-1 h-full bg-[#FF3333]" />
          <h2 className="text-2xl md:text-3xl font-black text-[#FF3333] uppercase tracking-tight mb-4 flex items-center gap-3">
            <AlertTriangle className="w-8 h-8" />
            ⚠️ Don't break your laptop.
          </h2>
          <p className="text-[#A3A3A3] text-lg leading-relaxed font-medium">
            We are not buying you a new motherboard. The app detects acoustic spikes. You do NOT need to physically abuse your screen or keyboard. A solid thump on the table right next to the microphone works perfectly.
          </p>
        </motion.div>

        {/* FOOTER CTA */}
        <motion.div variants={fadeUp} className="text-center">
          <button 
            onClick={() => window.close()}
            className="group relative inline-flex items-center justify-center px-8 py-4 rounded-xl bg-transparent border border-[#FF007F]/50 text-[#FF007F] font-black text-xl md:text-2xl uppercase tracking-wide hover:bg-[#FF007F]/10 shadow-[0_0_20px_rgba(255,0,127,0.2)] hover:shadow-[0_0_40px_rgba(255,0,127,0.6)] transition-all duration-300"
          >
            You can close this window now.
            <br className="md:hidden" />
            <span className="md:ml-2 text-white group-hover:text-[#FF007F] transition-colors">Go slap something.</span>
          </button>
        </motion.div>

      </motion.div>
    </main>
  );
}

function StepCard({ icon: Icon, number, title, desc }: { icon: any, number: string, title: string, desc: string }) {
  return (
    <div className="bg-[#121212] border border-white/10 p-6 md:p-8 rounded-2xl flex flex-col md:flex-row gap-6 md:items-center hover:border-[#8A2BE2]/50 transition-colors group">
      <div className="flex-shrink-0 w-16 h-16 bg-[#0A0A0A] rounded-xl border border-white/5 flex items-center justify-center relative overflow-hidden">
        <span className="absolute text-[#222] font-black text-6xl -right-2 -bottom-4 select-none">{number}</span>
        <Icon className="w-8 h-8 text-[#8A2BE2] relative z-10 group-hover:scale-110 transition-transform duration-300 drop-shadow-[0_0_10px_rgba(138,43,226,0.6)]" />
      </div>
      <div>
        <h3 className="text-2xl font-black mb-2 uppercase tracking-tight">{title}</h3>
        <p className="text-[#A3A3A3] text-lg leading-relaxed font-medium">{desc}</p>
      </div>
    </div>
  );
}