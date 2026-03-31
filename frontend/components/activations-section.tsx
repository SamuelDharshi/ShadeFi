"use client"

import { motion, useScroll, useTransform, type Variants } from "framer-motion"
import { useRef } from "react"
import { Globe, Users, Database, Zap, ArrowRight, ShieldCheck, Cpu } from "lucide-react"

const partners = [
  { name: "Zama", label: "fhEVM_PROVIDER", color: "#10B981" },
  { name: "Sepolia", label: "TEST_NETWORK", color: "#10B981" },
  { name: "Starknet", label: "L2_INTEGRATION", color: "#10B981" },
  { name: "Protocol Labs", label: "STORAGE_LAYER", color: "#10B981" },
  { name: "ETH Foundation", label: "ECOSYSTEM_SUPPORT", color: "#10B981" },
  { name: "TFHE-rs", label: "CRYPTO_ENGINE", color: "#10B981" },
]

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.2,
    },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      type: "spring" as const,
      stiffness: 100,
      damping: 20,
    },
  },
}

export function ActivationsSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const x1 = useTransform(scrollYProgress, [0, 1], [0, -200])
  const x2 = useTransform(scrollYProgress, [0, 1], [0, 200])

  return (
    <section ref={containerRef} id="activations" className="py-32 bg-white overflow-hidden border-y-8 border-black">
      <div className="max-w-7xl mx-auto px-6 mb-16 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8">
          <div className="space-y-4">
             <span className="font-mono text-[#10B981] text-xs tracking-[0.4em] font-black uppercase">ECOSYSTEM_GROWTH</span>
             <h2 className="text-3xl md:text-5xl font-black text-black tracking-tighter uppercase italic leading-none">
               POWERED BY <br />
               <span className="text-[#10B981]">THE BEST.</span>
             </h2>
          </div>
          <p className="text-lg text-black/40 font-black italic max-w-sm uppercase tracking-tighter leading-tight">
            Integrated with the core protocols defining the future of confidential computation.
          </p>
        </div>
      </div>

      {/* Marquee 1 */}
      <div className="mb-8 border-y-4 border-black/5 py-4">
        <motion.div style={{ x: x1 }} className="flex gap-12 whitespace-nowrap">
           {Array.from({ length: 4 }).map((_, i) => (
             <div key={i} className="flex gap-12 items-center">
                {partners.map((p) => (
                  <div key={p.name} className="flex flex-col">
                    <span className="font-mono text-[10px] text-black/30 uppercase tracking-widest">{p.label}</span>
                    <span className="text-4xl md:text-6xl font-black text-black uppercase italic tracking-tighter hover:text-[#10B981] transition-colors cursor-default stroke-black" style={{ WebkitTextStroke: '1px black' }}>
                      {p.name}
                    </span>
                  </div>
                ))}
             </div>
           ))}
        </motion.div>
      </div>

      {/* Marquee 2 */}
      <div className="border-b-4 border-black/5 py-4">
        <motion.div style={{ x: x2 }} className="flex gap-12 whitespace-nowrap translate-x-[-1000px]">
           {Array.from({ length: 4 }).map((_, i) => (
             <div key={i} className="flex gap-12 items-center">
                {partners.slice().reverse().map((p) => (
                  <div key={p.name} className="flex flex-col">
                    <span className="font-mono text-[10px] text-black/30 uppercase tracking-widest">{p.label}</span>
                    <span className="text-4xl md:text-6xl font-black text-[#10B981] uppercase italic tracking-tighter hover:text-black transition-colors cursor-default stroke-black" style={{ WebkitTextStroke: '1px black' }}>
                      {p.name}
                    </span>
                  </div>
                ))}
             </div>
           ))}
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-20 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            <div className="brutalist-card p-12 space-y-8 bg-zinc-50 border-8 border-black shadow-[15px_15px_0px_0px_#10B981] relative group overflow-hidden">
                <Globe className="w-16 h-16 text-[#10B981] mb-4" />
                <h3 className="text-2xl font-black text-black uppercase italic">DeFi Summer 2.0</h3>
                <p className="text-black/60 font-black italic uppercase">
                  Confidential pools unlock institutional liquidity that was previously afraid of being front-run.
                </p>
                <div className="absolute top-0 right-0 w-2 h-full bg-[#10B981]/5" />
            </div>

            <div className="brutalist-card p-12 space-y-8 bg-zinc-50 border-8 border-black shadow-[15px_15px_0px_0px_#10B981] relative group overflow-hidden rotate-2">
                <Users className="w-16 h-16 text-[#10B981] mb-4" />
                <h3 className="text-2xl font-black text-black uppercase italic">100k+ Users</h3>
                <p className="text-black/60 font-black italic uppercase">
                  Join the growing ecosystem of traders who value state-level privacy and MEV protection.
                </p>
                <div className="absolute top-0 right-0 w-2 h-full bg-[#10B981]/5" />
            </div>

            <div className="brutalist-card p-12 space-y-8 bg-zinc-50 border-8 border-black shadow-[15px_15px_0px_0px_#10B981] relative group overflow-hidden -rotate-1">
                <Zap className="w-16 h-16 text-[#10B981] mb-4" />
                <h3 className="text-2xl font-black text-black uppercase italic">Speed Test</h3>
                <p className="text-black/60 font-black italic uppercase">
                  Atomic swaps in as little as 6 seconds. Confidentiality without the wait.
                </p>
                <div className="absolute top-0 right-0 w-2 h-full bg-[#10B981]/5" />
            </div>
        </div>
      </div>
    </section>
  )
}

