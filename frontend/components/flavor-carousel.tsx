"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence, useScroll, useTransform, type Variants } from "framer-motion"
import { Lock, Shield, EyeOff, Zap, Activity, Cpu } from "lucide-react"

const mechanisms = [
  {
    id: "fhe-reserves",
    name: "CONFIDENTIAL_RESERVES",
    tagline: "OPAQUE STATE",
    description: "ShadePool reserves are stored as euint128 handles. Unlike Uniswap, bots cannot read the pool balances to calculate price impact.",
    color: "#10B981",
    bgColor: "#f0fdf4",
    icon: Lock,
    stats: { opacity: "100%", leakage: "0.00%", precision: "euint128" }
  },
  {
    id: "mev-shield",
    name: "MEV_STRUCTURAL_IMMUNITY",
    tagline: "SANDWICH_PROOF",
    description: "Since the profit of a sandwich attack depends on knowing the reserve state, SHADEFI's encryption makes sandwiching mathematically impossible.",
    color: "#10B981",
    bgColor: "#f0fdf4",
    icon: Shield,
    stats: { risk: "ZERO", delta: "0.0", vector: "VOID" }
  },
  {
    id: "zama-evm",
    name: "ZAMA_fhEVM_NATIVE",
    tagline: "HARDWARE_PRIVACY",
    description: "Direct integration with the Zama fhEVM driver enables atomic confidential swaps with only 6s finality.",
    color: "#10B981",
    bgColor: "#f0fdf4",
    icon: Cpu,
    stats: { latency: "6s", hardware: "TFHE", engine: "v2.1" }
  },
]

export function FlavorCarousel() {
  const [activeIndex, setActiveIndex] = useState(0)
  const containerRef = useRef(null)
  
  const next = () => setActiveIndex((prev) => (prev + 1) % mechanisms.length)
  const prev = () => setActiveIndex((prev) => (prev - 1 + mechanisms.length) % mechanisms.length)

  const Icon = mechanisms[activeIndex].icon

  return (
    <section id="mechanisms" className="py-32 bg-white relative overflow-hidden border-y-8 border-black">
      <div 
        className="absolute inset-0 opacity-10"
        style={{ 
          backgroundImage: 'radial-gradient(circle at 1px 1px, #000 1px, transparent 0)',
          backgroundSize: '24px 24px' 
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="space-y-4">
            <span className="font-mono text-[#10B981] text-sm tracking-[0.4em] font-black uppercase">CORE_MECHANISMS</span>
            <h2 className="text-4xl md:text-6xl font-black text-black tracking-tighter uppercase italic leading-none">
              INSIDE THE <br />
              <span className="text-[#10B981]">SHADEFI ENGINE.</span>
            </h2>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={prev}
              className="w-16 h-16 border-4 border-black bg-white flex items-center justify-center hover:bg-black hover:text-white transition-all shadow-[6px_6px_0px_0px_#10B981] active:shadow-none translate-x-[-2px] translate-y-[-2px]"
            >
              <Activity className="rotate-180" />
            </button>
            <button 
              onClick={next}
              className="w-16 h-16 border-4 border-black bg-white flex items-center justify-center hover:bg-black hover:text-white transition-all shadow-[6px_6px_0px_0px_#10B981] active:shadow-none translate-x-[-2px] translate-y-[-2px]"
            >
              <Activity />
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[600px]">
          <div className="relative h-full flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={mechanisms[activeIndex].id}
                initial={{ opacity: 0, x: -100, rotate: -5 }}
                animate={{ opacity: 1, x: 0, rotate: 0 }}
                exit={{ opacity: 0, x: 100, rotate: 5 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="w-full max-w-[500px] bg-white border-8 border-black p-12 shadow-[30px_30px_0px_0px_#10B981] relative group"
              >
                 <div className="absolute top-4 right-4 text-[10px] font-mono text-black/20 font-black tracking-widest italic group-hover:text-[#10B981]/40 transition-colors">
                   VERIFIED: {mechanisms[activeIndex].id.toUpperCase()}
                 </div>

                 <motion.div
                    className="w-24 h-24 bg-[#10B981] text-white flex items-center justify-center mb-10 border-4 border-black shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] rotate-3"
                    whileHover={{ rotate: -5, scale: 1.1 }}
                 >
                    {Icon && <Icon className="w-12 h-12" />}
                 </motion.div>

                 <div className="space-y-8">
                    <div>
                       <div className="font-mono text-xs font-black text-[#10B981] tracking-[0.3em] mb-2">{mechanisms[activeIndex].tagline}</div>
                       <div className="text-4xl font-black text-black tracking-tighter uppercase italic leading-none">{mechanisms[activeIndex].name}</div>
                    </div>
                    <p className="text-xl text-black/60 font-medium leading-relaxed italic">{mechanisms[activeIndex].description}</p>
                 </div>

                 <div className="mt-12 pt-12 border-t-4 border-black/5 grid grid-cols-3 gap-4">
                    {Object.entries(mechanisms[activeIndex].stats).map(([key, val], i) => (
                      <div key={i} className="space-y-1">
                         <div className="text-[10px] font-black uppercase text-black/30 tracking-widest">{key}</div>
                         <div className="font-black text-black text-lg italic">{val}</div>
                      </div>
                    ))}
                 </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="space-y-12 h-full flex flex-col justify-center">
             {mechanisms.map((mech, index) => (
               <motion.div 
                 key={mech.id}
                 onClick={() => setActiveIndex(index)}
                 className={`cursor-pointer p-8 transition-all relative ${
                   activeIndex === index 
                     ? "bg-white border-8 border-black shadow-[15px_15px_0px_0px_#10B981] translate-x-4" 
                     : "bg-white border-4 border-black/10 hover:border-black/30 opacity-40 hover:opacity-100"
                 }`}
               >
                  <div className="flex justify-between items-center">
                     <span className="text-2xl font-black text-black tracking-tighter uppercase italic">{mech.name}</span>
                     <span className="font-mono text-xs font-black text-[#10B981]">0{index + 1}</span>
                  </div>
               </motion.div>
             ))}
          </div>
        </div>
      </div>
    </section>
  )
}

