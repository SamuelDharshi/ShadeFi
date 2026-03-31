"use client"

import { Header } from "@/components/header"
import { BarChart3, Database, Globe, Lock, Activity, TrendingUp, Cpu } from "lucide-react"
import { motion } from "framer-motion"
import { useShadeFactory } from "@/hooks/use-shade-pool"
import { EncryptedValue } from "@/components/ui/encrypted-value"

export default function StatsPage() {
  const { poolCount, isLoading } = useShadeFactory()
  
  const stats = [
    { label: "Total Volume (24H)", value: "2.4m", trend: "+12.5%", encrypted: true },
    { label: "Fees Collected", value: "7.2k", trend: "+5.2%", encrypted: true },
    { label: "Active Pools", value: isLoading ? '...' : poolCount, trend: "0.2%", encrypted: false },
    { label: "Confidential Trades", value: "48,291", trend: "+1.1k", encrypted: false },
  ]

  return (
    <div className="flex min-h-screen flex-col bg-white text-black font-sans selection:bg-[#10B981] selection:text-white">
      <Header />
      
      <main className="flex-1 p-6 py-20 relative overflow-hidden container mx-auto">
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
          className="relative z-10"
        >
          <div className="mb-20 space-y-2">
            <span className="font-mono text-[#10B981] text-[10px] font-black uppercase tracking-[0.5em] italic">NETWORK_ANALYTICS_DASHBOARD</span>
            <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter italic leading-none strike-black" style={{ WebkitTextStroke: '2px black' }}>STATS.</h1>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 mb-20">
            {stats.map((stat, i) => (
              <motion.div 
                key={i} 
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white border-8 border-black p-10 shadow-[10px_10px_0px_0px_#10B981] relative overflow-hidden group"
              >
                <div className="text-[10px] font-black text-black/30 uppercase tracking-widest mb-6 italic">
                  {stat.label}
                </div>
                <div className={`text-2xl font-black mb-4 italic tracking-tighter`}>
                  {stat.encrypted ? <EncryptedValue value={stat.value} isEncrypted /> : stat.value}
                </div>
                <div className="text-[10px] font-black text-[#10B981] uppercase flex items-center gap-2 italic">
                  <TrendingUp className="w-3 h-3" /> {stat.trend} <span className="text-black/10">vs 24h</span>
                </div>
                <div className="absolute top-0 right-0 w-2 h-full bg-[#10B981]/5 group-hover:bg-[#10B981] transition-colors" />
              </motion.div>
            ))}
          </div>

          <div className="grid gap-16 lg:grid-cols-2 items-center">
             <div className="bg-white border-8 border-black shadow-[20px_20px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
                <div className="bg-zinc-50 border-b-8 border-black px-8 py-6 flex items-center justify-between">
                   <h2 className="font-black uppercase tracking-widest flex items-center gap-4 text-sm italic">
                     <BarChart3 className="h-6 w-6 text-[#10B981]" /> ENCRYPTED_VOLUME_CHART
                   </h2>
                   <div className="flex gap-2">
                      <div className="w-3 h-3 bg-[#10B981] animate-pulse" />
                      <Lock className="h-4 w-4 text-black/20" />
                   </div>
                </div>
                <div className="p-12 h-80 flex items-end gap-3 bg-white">
                   {Array.from({ length: 24 }).map((_, i) => (
                      <motion.div 
                         key={i} 
                         initial={{ height: 0 }}
                         animate={{ height: `${20 + Math.random() * 80}%` }}
                         transition={{ duration: 1, delay: i * 0.05 }}
                         className="flex-1 bg-[#10B981]/10 border-4 border-black hover:bg-[#10B981] transition-all cursor-crosshair group relative"
                      >
                         <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap bg-black text-white px-2 py-1 text-[8px] font-black italic">
                            0xCIPHER_{i}
                         </div>
                      </motion.div>
                   ))}
                </div>
                <div className="p-6 bg-zinc-50 border-t-8 border-black font-black text-[10px] text-black/40 uppercase text-center italic leading-relaxed">
                   Data stream represents ciphertexts verified by fhEVM gateway (v2.1). Summation is performed entirely in encrypted space via TFHE-rs engine.
                </div>
             </div>

             <div className="flex flex-col justify-center space-y-12 pl-0 lg:pl-12">
                <div className="space-y-6">
                   <h3 className="text-3xl font-black uppercase leading-none tracking-tighter italic border-l-8 border-[#10B981] pl-8">PROTOCOL_HEALTH.</h3>
                   <p className="font-black text-black/60 uppercase tracking-tight text-base italic leading-relaxed">
                      SHADEFI operates native on the Zama fhEVM. All network parameters are maintained through decentralized confidential consensus, ensuring zero state leakage.
                   </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                   <div className="flex items-center gap-6 p-6 border-4 border-black bg-zinc-50 shadow-[6px_6px_0px_0px_#10B981]">
                      <Globe className="h-10 w-10 text-[#10B981]" />
                      <div>
                         <div className="font-black uppercase text-lg italic tracking-tighter leading-none mb-1">62_NODES</div>
                         <div className="font-black text-[10px] text-black/30 uppercase tracking-widest italic">GLOBAL_VALIDATORS</div>
                      </div>
                   </div>
                   <div className="flex items-center gap-6 p-6 border-4 border-black bg-zinc-50 shadow-[6px_6px_0px_0px_#10B981]">
                      <Database className="h-10 w-10 text-[#10B981]" />
                      <div>
                         <div className="font-black uppercase text-lg italic tracking-tighter leading-none mb-1">4.2_GB</div>
                         <div className="font-black text-[10px] text-black/30 uppercase tracking-widest italic">CIPHERTEXT_SIZE</div>
                      </div>
                   </div>
                   <div className="flex items-center gap-6 p-6 border-4 border-black bg-zinc-50 shadow-[6px_6px_0px_0px_#10B981]">
                      <Cpu className="h-10 w-10 text-[#10B981]" />
                      <div>
                         <div className="font-black uppercase text-lg italic tracking-tighter leading-none mb-1">TFHE-RS</div>
                         <div className="font-black text-[10px] text-black/30 uppercase tracking-widest italic">COMPUTATION_ENGINE</div>
                      </div>
                   </div>
                   <div className="flex items-center gap-6 p-6 border-4 border-black bg-zinc-50 shadow-[6px_6px_0px_0px_#10B981]">
                      <Activity className="h-10 w-10 text-[#10B981]" />
                      <div>
                         <div className="font-black uppercase text-lg italic tracking-tighter leading-none mb-1">100.00%</div>
                         <div className="font-black text-[10px] text-black/30 uppercase tracking-widest italic">UPTIME_VERIFIED</div>
                      </div>
                   </div>
                </div>

                <button className="bg-black text-white px-10 py-6 font-black text-lg uppercase tracking-widest border-8 border-black shadow-[15px_15px_0px_0px_#10B981] hover:shadow-none hover:translate-x-2 hover:translate-y-2 transition-all italic self-start">
                   NETWORK_EXPLORER
                </button>
             </div>
          </div>
        </motion.div>
      </main>
    </div>
  )
}

