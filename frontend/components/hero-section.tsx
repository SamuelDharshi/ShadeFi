"use client"

import { motion, useScroll, useTransform, type Variants } from "framer-motion"
import { useRef } from "react"
import { ShieldCheck, Lock, ArrowRight, Activity, Cpu } from "lucide-react"

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 100,
      damping: 20,
    },
  },
}

export function HeroSection() {
  const containerRef = useRef(null)
  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 500], [0, 200])
  const y2 = useTransform(scrollY, [0, 500], [0, -150])
  const opacity = useTransform(scrollY, [0, 300], [1, 0])

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-white">
      {/* Decorative background grid */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{ 
          backgroundImage: 'radial-gradient(circle at 2px 2px, #10B981 1px, transparent 0)',
          backgroundSize: '40px 40px' 
        }}
      />
      
      {/* Dynamic light green glow */}
      <motion.div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#10B981]/10 rounded-full blur-[120px]"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10 py-20 lg:py-0">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-10"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-3 bg-white border-2 border-black px-5 py-3 shadow-[6px_6px_0px_0px_#10B981]">
            <Activity className="w-5 h-5 text-[#10B981]" />
            <span className="font-mono text-xs font-black uppercase tracking-widest text-black">Zama_fhEVM_Integration_Verified</span>
          </motion.div>

          <motion.h1 
            variants={itemVariants}
            className="text-5xl md:text-7xl font-black text-black tracking-tighter leading-[0.8] uppercase italic"
          >
            SHADEFI <br />
            <span className="text-[#10B981] stroke-black" style={{ WebkitTextStroke: '2px black' }}>PROTOCOL.</span>
          </motion.h1>

          <motion.p 
            variants={itemVariants}
            className="text-lg md:text-xl text-black/60 font-medium leading-relaxed max-w-xl italic border-l-8 border-[#10B981] pl-8 py-2"
          >
            The first confidential AMM on Ethereum. Encrypted pool state. <span className="text-black font-black">Zero MEV Leakage.</span> Structurally private by default.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-6 pt-6">
                   <motion.button 
                     onClick={() => (window as any).ethereum?.request({ method: 'eth_requestAccounts' })}
                     className="w-full bg-[#10B981] text-white px-10 py-5 rounded-none text-lg font-black uppercase tracking-widest border-4 border-black shadow-[10px_10px_0px_0px_#10B981] transition-all hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-none"
                   >
                     CONNECT WALLET
                   </motion.button>
            <button className="bg-white text-black px-10 py-5 rounded-none text-lg font-black uppercase tracking-widest border-4 border-black hover:bg-black hover:text-white transition-all shadow-[10px_10px_0px_0px_rgba(0,0,0,0.1)]">
              READ_FHE_DOCS
            </button>
          </motion.div>
          
          <motion.div variants={itemVariants} className="flex items-center gap-10 pt-12 border-t-4 border-black/5">
             <div className="space-y-1">
                <div className="text-[10px] font-black uppercase text-black/40 tracking-[0.2em]">Block_Finality</div>
                <div className="font-black text-xl text-[#10B981] italic">~6.0s</div>
             </div>
             <div className="space-y-1">
                <div className="text-[10px] font-black uppercase text-black/40 tracking-[0.2em]">State_Privacy</div>
                <div className="font-black text-xl text-[#10B981] italic">100.0%</div>
             </div>
             <div className="space-y-1">
                <div className="text-[10px] font-black uppercase text-black/40 tracking-[0.2em]">FHE_Precision</div>
                <div className="font-black text-xl text-[#10B981] italic">euint128</div>
             </div>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: y1 }}
          className="relative hidden lg:block"
        >
          {/* Main Monolith Visualization — Updated to White and Green */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: -2 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="w-[500px] h-[650px] bg-white border-12 border-black shadow-[30px_30px_0px_0px_#10B981] p-12 flex flex-col justify-between relative overflow-hidden"
          >
             {/* Glowing lines effect */}
             <div className="absolute top-0 left-12 w-2 h-full bg-[#10B981]/10" />
             <div className="absolute top-1/4 right-0 w-full h-2 bg-[#10B981]/10" />

             <div className="flex justify-between items-start">
               <Cpu className="w-16 h-16 text-[#10B981]" />
               <div className="text-right">
                  <div className="font-mono text-xs font-black text-[#10B981]">OPACITY_LEVEL: MAX</div>
                  <div className="font-mono text-[8px] font-medium text-black/40">NODE_VERSION: ZAMA_V2.1</div>
               </div>
             </div>

             <div className="space-y-6">
                <div className="space-y-2 border-b-4 border-black pb-4">
                   <div className="text-[10px] font-black uppercase tracking-[0.5em] text-[#10B981]">PUBLIC_RESERVES</div>
                   <div className="text-5xl font-black text-black/20 italic line-through">0xVISIBLE</div>
                </div>
                <div className="space-y-2">
                   <div className="text-[10px] font-black uppercase tracking-[0.5em] text-[#10B981]">FHE_CIPHERTEXT</div>
                   <div className="text-4xl font-black text-black italic encrypted-text p-2 hover:blur-none transition-all">0x738a...92cf</div>
                </div>
             </div>

             <div className="space-y-8 bg-zinc-50 p-6 border-4 border-black shadow-[10px_10px_0px_0px_#10B981] rotate-2">
                <div className="flex items-center gap-4">
                   <div className="w-4 h-4 bg-[#10B981] rounded-none animate-pulse" />
                   <div className="font-mono text-[10px] font-black text-black uppercase tracking-widest italic">CRYPTOGRAPHICALLY_IMMUNE</div>
                </div>
                <div className="h-2 bg-[#10B981]/20 w-full">
                    <motion.div 
                      className="h-full bg-[#10B981]" 
                      animate={{ width: ["0%", "100%", "0%"] }}
                      transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                    />
                </div>
             </div>
          </motion.div>

          <motion.div 
            style={{ y: y2 }}
            className="absolute -bottom-10 md:-bottom-20 -left-10 md:-left-20 w-48 h-48 md:w-64 md:h-64 bg-white border-8 border-black shadow-[20px_20px_0px_0px_rgba(0,0,0,0.1)] p-8 flex flex-col justify-center items-center text-center rotate-6"
          >
             <Lock className="w-8 h-8 md:w-12 md:h-12 text-[#10B981] mb-2 md:mb-4" />
             <div className="font-black text-xl md:text-2xl text-black italic uppercase leading-tight">FULLY<br />SEALED</div>
             <div className="font-mono text-[8px] mt-2 font-black uppercase tracking-widest text-[#10B981]">NO_LEAKAGE_DETECTED</div>
          </motion.div>
        </motion.div>
      </div>

      {/* Hero shadow overlay for scroll transitions */}
      <motion.div 
        style={{ opacity }}
        className="absolute bottom-0 left-0 w-full h-[300px] bg-linear-to-t from-white to-transparent pointer-events-none"
      />
    </section>
  )
}

