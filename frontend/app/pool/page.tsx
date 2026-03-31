"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Shield, Plus, Minus, Lock, ExternalLink, Activity, Info, Zap } from "lucide-react"
import { motion } from "framer-motion"
import { EncryptedValue } from "@/components/ui/encrypted-value"
import { useShadeFactory } from "@/hooks/use-shade-pool"

export default function PoolPage() {
  const [activeTab, setActiveTab] = useState("add")
  const { poolCount, isLoading } = useShadeFactory()

  const pools = [
    { pair: "WETH / USDC", liquidity: "$1.2m", myShare: "0.45%", status: "ACTIVE", fee: "0.3%", apr: "12.4%" },
    { pair: "WBTC / WETH", liquidity: "$840k", myShare: "0.22%", status: "ACTIVE", fee: "0.3%", apr: "18.2%" },
    { pair: "DAI / USDC", liquidity: "$2.1m", myShare: "1.10%", status: "HIDDEN", fee: "0.05%", apr: "4.1%" },
  ]

  return (
    <div className="flex min-h-screen flex-col bg-white text-black selection:bg-[#10B981] selection:text-white">
      <Header />
      
      <main className="flex-1 flex flex-col items-center p-6 py-20 relative overflow-hidden">
        <div 
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{ 
            backgroundImage: 'radial-gradient(circle at 1px 1px, #000 1px, transparent 0)',
            backgroundSize: '40px 40px' 
          }}
        />

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-[1280px] relative z-10"
        >
          {/* Header Section */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-20 gap-12 border-b-8 border-black pb-12">
            <div className="space-y-4">
               <span className="font-mono text-[#10B981] text-[10px] font-black uppercase tracking-[0.5em] italic">LIQUIDITY_PROTOCOL_V01</span>
               <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter italic leading-none strike-black" style={{ WebkitTextStroke: '2px black' }}>LIQUIDITY.</h1>
               <p className="text-black font-black text-xs uppercase tracking-widest mt-6 flex items-center gap-4 italic max-w-xl leading-relaxed">
                 <Shield className="h-4 w-4 text-[#10B981] shrink-0" /> ShadePool reserves are stored as ciphertexts, preventing LP signals from leaking to the open market.
               </p>
            </div>
            
            <div className="grid grid-cols-2 gap-8 bg-zinc-50 border-8 border-black p-10 shadow-[15px_15px_0px_0px_#10B981] rotate-1">
               <div className="space-y-2">
                  <div className="text-[10px] font-black text-black/30 uppercase tracking-widest italic">TVL_FHE_SUM</div>
                  <div className="text-2xl font-black text-[#10B981] encrypted-text italic leading-none">$EUINT256</div>
               </div>
               <div className="space-y-2 border-l-4 border-black/10 pl-8">
                  <div className="text-[10px] font-black text-black/30 uppercase tracking-widest italic">24H_VOL_EST</div>
                  <div className="text-2xl font-black text-black encrypted-text italic leading-none">$EUINT128</div>
               </div>
               <div className="col-span-2 pt-4 flex items-center gap-2">
                  <div className="h-1.5 bg-[#10B981] flex-1 animate-pulse" />
                  <span className="font-mono text-[8px] text-black/40 font-black uppercase tracking-tighter">TFHE_VERIFICATION_STREAMING</span>
               </div>
            </div>
          </div>

          <div className="grid gap-16 lg:grid-cols-12 items-start">
             {/* Left Column: Active Pools */}
             <div className="lg:col-span-8 space-y-12">
                <div className="flex items-center justify-between">
                   <h2 className="text-3xl font-black uppercase tracking-tighter italic border-b-4 border-[#10B981] pb-2">ACTIVE_POOL_REGISTRY</h2>
                   <button className="bg-black text-white px-8 py-4 font-black text-xs uppercase tracking-[0.2em] border-4 border-black shadow-[6px_6px_0px_0px_#10B981] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all italic">
                      NEW_POOL_INIT
                   </button>
                </div>

                <div className="space-y-8">
                  {pools.map((pool, i) => (
                    <motion.div 
                      key={i} 
                      whileHover={{ scale: 1.01, x: 10 }}
                      className="bg-white border-8 border-black p-10 shadow-[10px_10px_0px_0px_rgba(0,0,0,0.05)] hover:shadow-[10px_10px_0px_0px_#10B981] transition-all relative overflow-hidden group"
                    >
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center relative z-10">
                        <div className="space-y-2">
                          <span className="text-[10px] font-black text-black/30 uppercase tracking-widest italic">IDENTIFIER</span>
                          <div className="font-black text-2xl italic tracking-tighter">{pool.pair}</div>
                        </div>
                        <div className="space-y-2">
                          <span className="text-[10px] font-black text-black/30 uppercase tracking-widest italic">TOTAL_LIQUIDITY</span>
                          <div className="font-black text-xl text-[#10B981] italic">
                            <EncryptedValue value={pool.liquidity} isEncrypted />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <span className="text-[10px] font-black text-black/30 uppercase tracking-widest italic">ANNUAL_YIELD</span>
                          <div className="font-black text-xl italic">{pool.apr} <span className="text-[10px] text-black/20 italic">(EST)</span></div>
                        </div>
                        <div className="flex justify-end gap-4">
                           <button className="w-14 h-14 bg-white border-4 border-black flex items-center justify-center hover:bg-black hover:text-white transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                             <Activity className="h-6 w-6" />
                           </button>
                           <button className="w-14 h-14 bg-[#10B981] text-white border-4 border-black flex items-center justify-center hover:bg-black transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                             <Plus className="h-6 w-6 stroke-[3px]" />
                           </button>
                        </div>
                      </div>
                      <div className="absolute top-0 right-0 w-2 h-full bg-[#10B981]/5 group-hover:bg-[#10B981] transition-colors" />
                    </motion.div>
                  ))}
                </div>

                <div className="p-10 border-4 border-black/5 bg-zinc-50 flex items-center gap-8 italic font-black uppercase text-xs tracking-widest text-black/40">
                   <Info className="w-8 h-8 text-[#10B981]" />
                   <span>Note: Pool data is refreshed every block (6.0s) but total liquidity is only decodable by the smart contract during atomic swap pathfinding.</span>
                </div>
             </div>

             {/* Right Column: Manage Position */}
             <div className="lg:col-span-4">
                <div className="bg-black text-white p-2 border-8 border-black shadow-[15px_15px_0px_0px_#10B981] overflow-hidden -rotate-1 sticky top-32">
                   <div className="bg-white text-black px-8 py-5 font-black uppercase text-xl italic tracking-tighter border-4 border-black mb-1 text-center">
                     MANAGE_ENTITY
                   </div>
                   
                   <Tabs defaultValue="add" className="w-full bg-white text-black border-4 border-black">
                      <TabsList className="w-full grid grid-cols-2 rounded-none p-0 h-16 border-b-4 border-black bg-zinc-100">
                         <TabsTrigger value="add" className="font-black text-xs uppercase h-full data-[state=active]:bg-[#10B981] data-[state=active]:text-white transition-all italic border-r-4 border-black">PROVISION</TabsTrigger>
                         <TabsTrigger value="remove" className="font-black text-xs uppercase h-full data-[state=active]:bg-black data-[state=active]:text-white transition-all italic">WITHDRAW</TabsTrigger>
                      </TabsList>
                      
                      <div className="p-10">
                        <TabsContent value="add" className="space-y-10 mt-0">
                           <div className="space-y-4">
                              <label className="text-[10px] font-black text-black/30 uppercase tracking-widest italic">TOKEN_ALPHA_INPUT</label>
                              <div className="flex border-4 border-black bg-zinc-50 p-6 items-center gap-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                                 <input type="number" placeholder="0.0" className="bg-transparent border-none focus:ring-0 text-4xl font-black italic flex-1 placeholder:text-black/10" />
                                 <span className="font-black text-xl italic tracking-tighter">WETH</span>
                              </div>
                           </div>
                           <div className="space-y-4">
                              <label className="text-[10px] font-black text-black/30 uppercase tracking-widest italic">TOKEN_BETA_INPUT</label>
                              <div className="flex border-4 border-black bg-zinc-50 p-6 items-center gap-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                                 <input type="number" placeholder="0.0" className="bg-transparent border-none focus:ring-0 text-4xl font-black italic flex-1 placeholder:text-black/10" />
                                 <span className="font-black text-xl italic tracking-tighter">USDC</span>
                              </div>
                           </div>
                           <button className="w-full bg-black text-white font-black py-6 text-xl uppercase italic border-8 border-black shadow-[10px_10px_0px_0px_#10B981] hover:shadow-none hover:translate-x-2 hover:translate-y-2 transition-all flex items-center justify-center gap-4">
                              <Lock className="h-6 w-6 text-[#10B981]" /> OPAQUE_ADD
                           </button>
                        </TabsContent>
                        
                        <TabsContent value="remove" className="space-y-10 mt-0">
                           <div className="space-y-8 bg-zinc-50 p-8 border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,0.05)]">
                              <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest italic text-black/40">
                                 <span>Entity_Shares</span>
                                 <div className="text-[#10B981]">
                                   <EncryptedValue value="24.5k" isEncrypted />
                                 </div>
                              </div>
                              <div className="h-6 bg-black/5 border-2 border-black p-1 w-full relative overflow-hidden">
                                 <motion.div 
                                   className="h-full bg-[#10B981] border-r-2 border-black" 
                                   initial={{ width: 0 }}
                                   whileInView={{ width: "45%" }}
                                   transition={{ duration: 1.5, ease: "easeOut" }}
                                 />
                              </div>
                              <div className="text-center text-[10px] font-black text-black/40 uppercase tracking-widest italic">SLIPPAGE_LIMIT: 0.5% | FEES: 0.3%</div>
                           </div>
                           <button className="w-full border-8 border-black bg-white text-black font-black py-6 text-xl uppercase italic shadow-[10px_10px_0px_0px_rgba(0,0,0,0.1)] hover:bg-black hover:text-white transition-all flex items-center justify-center gap-4">
                              <Minus className="h-6 w-6 text-[#10B981] stroke-[4px]" /> BURN_LP
                           </button>
                        </TabsContent>
                      </div>
                   </Tabs>
                </div>

                <div className="mt-12 bg-[#10B981] text-white p-8 border-8 border-black rotate-1 shadow-[10px_10px_0px_0px_rgba(0,0,0,1)]">
                   <div className="flex gap-6 items-start">
                      <Zap className="h-8 w-8 text-white shrink-0" />
                      <div className="space-y-2">
                        <h4 className="text-base font-black uppercase italic tracking-tighter">LIQUIDITY_SHIELD</h4>
                        <p className="text-[10px] font-black uppercase leading-relaxed italic opacity-80">Providing liquidity on SHADEFI hides your exposure from predatory arbitrage bots who monitor pool drift.</p>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        </motion.div>
      </main>
    </div>
  )
}

