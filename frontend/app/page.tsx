"use client"

import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { FlavorCarousel } from "@/components/flavor-carousel"
import { BentoGrid } from "@/components/bento-grid"
import { ActivationsSection } from "@/components/activations-section"
import { LifestyleSection } from "@/components/lifestyle-section"
import { SocialSection } from "@/components/social-section"
import { Footer } from "@/components/footer"
import { LiveSwaps } from "@/components/live-swaps"
import { motion, useScroll, useSpring, useTransform } from "framer-motion"
import { ShieldAlert, Activity, ArrowRight, Lock, ShieldCheck, Zap } from "lucide-react"

export default function Home() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  })

  return (
    <div className="flex min-h-screen flex-col bg-white text-black selection:bg-[#10B981] selection:text-white overflow-x-hidden">
        <Navigation />
        
        {/* Progress Bar */}
        <motion.div
          className="fixed top-0 left-0 right-0 h-2 bg-[#10B981] z-60 origin-left border-b-2 border-black"
          style={{ scaleX }}
        />

        <main className="flex-1">
          <HeroSection />

          {/* Problem/Analysis Section */}
          <section id="insight" className="relative py-32 bg-white overflow-hidden border-t-8 border-black">
             <div 
               className="absolute inset-0 opacity-5 pointer-events-none"
               style={{ 
                 backgroundImage: 'radial-gradient(circle at 1px 1px, #000 1px, transparent 0)',
                 backgroundSize: '40px 40px' 
               }}
             />

             <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-24 items-center relative z-10">
                <motion.div 
                   initial={{ opacity: 0, x: -50 }}
                   whileInView={{ opacity: 1, x: 0 }}
                   viewport={{ once: true }}
                   transition={{ duration: 0.8, ease: "easeOut" }}
                   className="space-y-10"
                >
                   <div className="inline-flex items-center gap-3 bg-red-600 text-white px-6 py-3 font-black uppercase text-[10px] tracking-[0.3em] italic border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                     <ShieldAlert className="w-5 h-5 animate-pulse" /> STATE_VULNERABILITY_DETECTED
                   </div>
                   <h2 className="text-3xl md:text-6xl font-black text-black tracking-tighter uppercase leading-[0.8] italic">
                     MEV IS A <span className="text-[#10B981] stroke-black" style={{ WebkitTextStroke: '1px black' }}>STATE</span> PROBLEM.
                   </h2>
                   <p className="text-xl text-black/60 font-black italic max-w-xl uppercase tracking-tighter leading-tight">
                     Standard DEXs protect your transaction, but the <span className="text-black italic underline decoration-[#10B981] decoration-8">pool state</span> remains public. Bots read reserves, calculate impact, and sandwich you with mathematical certainty.
                   </p>
                   
                   <div className="grid gap-6 pt-6">
                      {[
                        { label: "0x1", text: "BOTS READ_PENDING_TRADE." },
                        { label: "0x2", text: "BOTS READ_PUBLIC_RESERVES." },
                        { label: "0x3", text: "BOTS CALCULATE_PRICE_IMPACT." },
                        { label: "0x4", text: "BOTS FRONT-RUN_IMMEDIATELY." }
                      ].map((item, i) => (
                        <motion.div 
                          key={i}
                          initial={{ opacity: 0, y: 10 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.1 }}
                          className="flex items-center gap-10 group"
                        >
                          <span className="text-[#10B981] font-mono text-sm font-black italic underline decoration-2">{item.label}</span>
                          <span className="text-black/40 font-black uppercase tracking-widest text-xs group-hover:text-black transition-colors italic">{item.text}</span>
                        </motion.div>
                      ))}
                   </div>
                </motion.div>

                <motion.div 
                   initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
                   whileInView={{ opacity: 1, scale: 1, rotate: -1 }}
                   viewport={{ once: true }}
                   transition={{ duration: 1, ease: "easeOut" }}
                   className="relative"
                >
                   <div className="bg-white border-12 border-black p-12 space-y-12 font-mono shadow-[30px_30px_0px_0px_#10B981] relative">
                      <div className="space-y-6">
                        <div className="flex justify-between items-center text-[10px] text-[#10B981] font-black uppercase tracking-[0.5em] border-b-4 border-black/5 pb-4">
                           <span>UNISWAP_V3_RESERVES</span>
                           <span className="text-red-500 animate-pulse">[VULNERABLE]</span>
                        </div>
                        <div className="space-y-4 text-2xl md:text-3xl font-black text-black/20 italic line-through decoration-red-600 decoration-8">
                           <div className="flex justify-between">
                             <span>ETH:</span>
                             <span>4,821.30</span>
                           </div>
                           <div className="flex justify-between">
                             <span>USDC:</span>
                             <span>12.11M</span>
                           </div>
                        </div>
                      </div>

                      <div className="flex flex-col items-center gap-4 py-4">
                         <div className="w-full h-2 bg-black/5 relative overflow-hidden">
                             <motion.div 
                               className="h-full bg-[#10B981]"
                               animate={{ width: ["0%", "100%"] }}
                               transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                             />
                         </div>
                         <span className="text-[10px] text-[#10B981] font-black uppercase tracking-[0.5em] italic">SHIELDING_STATE_TRANSITION...</span>
                      </div>

                      <div className="space-y-6 bg-zinc-50 p-10 border-4 border-black shadow-[10px_10px_0px_0px_rgba(0,0,0,1)]">
                        <div className="flex justify-between items-center text-xs text-[#10B981] font-black uppercase tracking-[0.5em] border-b-4 border-black/10 pb-4">
                           <span>SHADEFI_PROTOCOL</span>
                           <span className="text-[#10B981] animate-pulse glow-emerald-sm">[ FULLY_SEALED ]</span>
                        </div>
                        <div className="space-y-4 text-2xl md:text-3xl font-black text-black italic encrypted-text p-2 hover:blur-none transition-all">
                           <div className="flex justify-between">
                             <span>ETH:</span>
                             <span>0x73...8a</span>
                           </div>
                           <div className="flex justify-between">
                             <span>USDC:</span>
                             <span>0xd9...c2</span>
                           </div>
                        </div>
                      </div>
                   </div>
                   
                   {/* Mechanical stamp decoration */}
                   <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white border-8 border-black flex items-center justify-center p-8 rotate-12 shadow-[15px_15px_0px_0px_#10B981]">
                      <ShieldCheck className="w-full h-full text-[#10B981]" />
                   </div>
                </motion.div>
             </div>
          </section>

          <LiveSwaps />
          <FlavorCarousel />
          <BentoGrid />
          
          {/* Marquee Section */}
          <section className="bg-white py-16 overflow-hidden border-y-8 border-black relative">
             <div className="absolute top-0 left-0 w-full h-1 bg-[#10B981]/10" />
             <motion.div 
               animate={{ x: ["0%", "-50%"] }}
               transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
               className="flex whitespace-nowrap gap-24"
             >
                {Array.from({ length: 4 }).map((_, i) => (
                  <span key={i} className="text-5xl md:text-7xl font-black tracking-tighter text-black uppercase italic stroke-black" style={{ WebkitTextStroke: '2px black' }}>
                    <span className="text-[#10B981]">CONFIDENTIAL</span> BY DEFAULT • <span className="text-white bg-black px-8">NO MEV LEAKAGE</span> • fhEVM POWERED • 
                  </span>
                ))}
             </motion.div>
          </section>

          <LifestyleSection />
          <SocialSection />
          <ActivationsSection />

          {/* Institutional Grade Info */}
          <section className="py-40 bg-zinc-50 overflow-hidden border-t-8 border-black">
             <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16">
                <div className="brutalist-card p-16 space-y-8 bg-white border-8 border-black shadow-[20px_20px_0px_0px_#10B981] relative">
                   <div className="bg-[#10B981] text-white w-20 h-20 flex items-center justify-center font-black italic text-4xl border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] rotate-3">01</div>
                   <h3 className="text-3xl font-black uppercase italic tracking-tighter leading-none">ATOMIC<br />PRIVACY.</h3>
                   <div className="h-1.5 w-24 bg-[#10B981]" />
                   <p className="text-lg text-black/60 font-black uppercase leading-tight tracking-tight italic">
                      Every pool reserve interaction is processed as a ciphertext handle. The state update is cryptographically proven without revealing underlying values.
                   </p>
                </div>
                <div className="brutalist-card p-16 space-y-8 bg-white border-8 border-black shadow-[20px_20px_0px_0px_#10B981] relative -rotate-1">
                   <div className="bg-black text-white w-20 h-20 flex items-center justify-center font-black italic text-4xl border-4 border-black shadow-[6px_6px_0px_0px_#10B981] -rotate-3">02</div>
                   <h3 className="text-3xl font-black uppercase italic tracking-tighter leading-none">ZAMA<br />ENGINE.</h3>
                   <div className="h-1.5 w-24 bg-black" />
                   <p className="text-lg text-black/60 font-black uppercase leading-tight tracking-tight italic">
                      Direct integration with the fhEVM driver enables 6-second block finality with encrypted state transitions, making SHADEFI suitable for institutional liquidity.
                   </p>
                </div>
             </div>
             
             <div className="flex justify-center mt-32">
                <motion.button 
                   whileHover={{ scale: 1.05 }}
                   whileTap={{ scale: 0.95 }}
                   onClick={() => (window as any).ethereum?.request({ method: 'eth_requestAccounts' })}
                   className="bg-black text-white px-20 py-10 text-2xl font-black uppercase tracking-widest border-8 border-black shadow-[20px_20px_0px_0px_#10B981] hover:shadow-none hover:translate-x-4 hover:translate-y-4 transition-all italic"
                >
                  CONNECT WALLET
                </motion.button>
             </div>
          </section>
        </main>

        <Footer />
      </div>
  )
}
