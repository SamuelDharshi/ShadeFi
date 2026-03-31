"use client"

import { motion, useScroll, useTransform, type Variants } from "framer-motion"
import { ShieldCheck, Lock, ArrowRight, Zap, Target, Database, Activity, EyeOff } from "lucide-react"

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.4,
    },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, scale: 0.95, y: 30 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 100,
      damping: 20,
    },
  },
}

export function BentoGrid() {
  return (
    <section id="specs" className="relative py-32 bg-white overflow-hidden border-y-8 border-black">
      <div 
        className="absolute inset-0 opacity-5"
        style={{ 
          backgroundImage: 'radial-gradient(circle at 1px 1px, #000 1px, transparent 0)',
          backgroundSize: '24px 24px' 
        }}
      />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-24"
        >
          <span className="font-mono text-[#10B981] text-xs tracking-[0.5em] inline-block uppercase font-black">TECHNICAL_SPECIFICATION</span>
          <h2 className="text-3xl md:text-5xl font-black text-black tracking-tighter mt-4 overflow-hidden uppercase italic leading-none">
            THE <span className="text-[#10B981]">SHADEFI</span> CORE.
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {/* Card 1: Confidentiality */}
          <motion.div 
            variants={itemVariants}
            whileHover={{ y: -8, scale: 1.02, transition: { type: "spring", stiffness: 400, damping: 17 } }}
            className="lg:col-span-2 brutalist-card p-12 bg-white border-8 border-black shadow-[20px_20px_0px_0px_#10B981] transition-all relative overflow-hidden"
          >
             <div className="flex flex-col md:flex-row gap-12 items-center relative z-10">
                <div className="w-40 h-40 bg-zinc-50 border-4 border-black flex items-center justify-center shadow-[10px_10px_0px_0px_rgba(0,0,0,0.1)] rotate-3">
                   <Lock className="w-16 h-16 text-[#10B981]" />
                </div>
                <div className="space-y-6 flex-1">
                   <h3 className="text-3xl font-black text-black tracking-tighter uppercase italic">Confidential State</h3>
                   <p className="text-base text-black/60 leading-relaxed font-black uppercase tracking-tight italic">
                      Traditional AMMs store reserves in plaintext. ShadePool reserves are euint128handles. MEV bots see opaque ciphertexts, making sandwich attacks structurally impossible.
                   </p>
                </div>
             </div>
             <motion.div 
               className="absolute -bottom-10 -right-10 w-40 h-40 bg-[#10B981]/5 border-8 border-black/5 rotate-12"
               animate={{ rotate: 360 }}
               transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
             />
          </motion.div>

          {/* Card 2: Speed */}
          <motion.div 
            variants={itemVariants}
            whileHover={{ y: -8, scale: 1.02, transition: { type: "spring", stiffness: 400, damping: 17 } }}
            className="brutalist-card p-10 flex flex-col justify-between bg-white border-8 border-black shadow-[20px_20px_0px_0px_#10B981] transition-all"
          >
             <Activity className="w-12 h-12 text-[#10B981] mb-8" />
             <div className="space-y-4">
                <h3 className="text-3xl font-black text-black uppercase italic">6s Finality</h3>
                <p className="text-sm text-black/50 font-bold uppercase tracking-widest leading-loose">
                   Atomic confidential transactions with sub-10 second confirmation via fhEVM.
                </p>
             </div>
          </motion.div>

          {/* Card 3: Invariant */}
          <motion.div 
            variants={itemVariants}
            whileHover={{ y: -8, scale: 1.02, transition: { type: "spring", stiffness: 400, damping: 17 } }}
            className="brutalist-card p-10 flex flex-col justify-between bg-white border-8 border-black shadow-[20px_20px_0px_0px_#10B981] transition-all"
          >
             <Target className="w-12 h-12 text-[#10B981] mb-8" />
             <div className="space-y-4">
                <h3 className="text-3xl font-black text-black uppercase italic">X*Y=K FHE</h3>
                <p className="text-sm text-black/50 font-bold uppercase tracking-widest leading-loose">
                   The constant product invariant is maintained entirely in encrypted space.
                </p>
             </div>
          </motion.div>

          {/* Card 4: Hardware */}
          <motion.div 
            variants={itemVariants}
            whileHover={{ y: -8, scale: 1.02, transition: { type: "spring", stiffness: 400, damping: 17 } }}
            className="lg:col-span-2 brutalist-card p-12 bg-white border-8 border-black shadow-[20px_20px_0px_0px_#10B981] transition-all relative overflow-hidden"
          >
             <div className="flex flex-col md:flex-row gap-12 items-center relative z-10">
                <div className="space-y-6 flex-1">
                   <h3 className="text-3xl font-black text-black tracking-tighter uppercase italic">TFHE Engine</h3>
                   <p className="text-base text-black/60 leading-relaxed font-black uppercase tracking-tight italic">
                      Powered by the TFHE-rs library. Fully homomorphic encryption allows for mathematical operations on ciphertexts without decryption.
                   </p>
                </div>
                <div className="w-40 h-40 bg-zinc-50 border-4 border-black flex items-center justify-center shadow-[10px_10px_0px_0px_rgba(0,0,0,0.1)] -rotate-3 overflow-hidden">
                    <Database className="w-16 h-16 text-[#10B981]" />
                    <motion.div 
                      className="absolute inset-0 bg-[#10B981]/10"
                      animate={{ scale: [1, 2, 1], opacity: [0.1, 0.3, 0.1] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    />
                </div>
             </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

