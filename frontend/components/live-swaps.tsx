"use client"

import { motion } from "framer-motion"
import { Lock, Activity, ShieldCheck } from "lucide-react"
import { EncryptedValue } from "./ui/encrypted-value"

export function LiveSwaps() {
  const swaps = [
    { id: "0x3f...a912", from: "USDC", to: "ETH", time: "2s ago" },
    { id: "0x7a...c031", from: "ETH", to: "USDC", time: "8s ago" },
    { id: "0x1b...f220", from: "USDC", to: "ETH", time: "14s ago" },
  ]

  return (
    <section className="py-32 bg-zinc-50 border-t-8 border-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-16 space-y-4">
          <div className="flex items-center gap-4">
            <Activity className="w-8 h-8 text-[#10B981]" />
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter italic">LIVE_SWAP_FEED</h2>
          </div>
          <p className="text-black/40 font-black uppercase text-xs tracking-widest italic leading-relaxed max-w-2xl">
            Protocol event history retrieved directly from fhEVM state transitions. Transaction amounts remain structurally opaque to all participants except the sender.
          </p>
        </div>

        <div className="space-y-6">
          {swaps.map((swap, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-white border-4 border-black p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all flex flex-col md:flex-row md:items-center justify-between gap-8 group"
            >
              <div className="flex items-center gap-6">
                <div className="bg-black text-white p-3 border-2 border-black">
                  <Lock className="w-5 h-5 text-[#10B981]" />
                </div>
                <div className="space-y-1">
                  <div className="font-mono text-xs font-black text-black/30 uppercase italic">{swap.id}</div>
                  <div className="font-black text-xl italic uppercase flex items-center gap-3">
                    SWAPPED <EncryptedValue value="[handle]" isEncrypted /> {swap.from} 
                    <span className="text-[#10B981]">→</span> 
                    <EncryptedValue value="[handle]" isEncrypted /> {swap.to}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-black text-xs uppercase italic text-black/40">{swap.time}</span>
                <div className="bg-[#10B981]/10 px-4 py-2 border-2 border-black text-[#10B981] font-black text-[10px] uppercase tracking-widest italic group-hover:bg-[#10B981] group-hover:text-white transition-all">
                  VERIFIED_ON_FHEVM
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
            <div className="inline-flex items-center gap-3 font-black text-[10px] uppercase tracking-[0.4em] italic text-[#10B981]">
                <ShieldCheck className="w-4 h-4" /> NO SENSITIVE DATA LEAKAGE DETECTED IN LAST 24H
            </div>
        </div>
      </div>

      <div className="absolute top-1/2 left-0 -translate-y-1/2 text-[20rem] font-black text-black/3 pointer-events-none select-none italic leading-none uppercase tracking-tighter">
        FEED
      </div>
    </section>
  )
}
