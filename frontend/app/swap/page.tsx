"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { ArrowDown, Settings, Lock, ShieldCheck, Zap, Activity } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { EncryptedValue } from "@/components/ui/encrypted-value"

export default function SwapPage() {
  const [amountIn, setAmountIn] = useState("")
  const [tokenIn, setTokenIn] = useState("USDC")
  const [tokenOut, setTokenOut] = useState("WETH")
  const [isSwapping, setIsSwapping] = useState(false)
  const [amountOut, setAmountOut] = useState<string | null>(null)
  const [slippage, setSlippage] = useState("0.5")

  // Mock calculation - in reality this would be FHE-encrypted result or a local estimate
  useEffect(() => {
    if (amountIn && !isNaN(Number(amountIn))) {
      setAmountOut((Number(amountIn) * 0.00048).toFixed(6))
    } else {
      setAmountOut(null)
    }
  }, [amountIn])

  return (
    <div className="flex min-h-screen flex-col bg-white text-black font-sans selection:bg-[#10B981] selection:text-white">
      <Header />
      
      <main className="flex-1 flex flex-col items-center justify-center p-6 py-20 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-[500px] bg-linear-to-b from-[#10B981]/5 to-transparent pointer-events-none" />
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
          className="w-full max-w-[540px] relative z-10"
        >
          <div className="flex items-end justify-between mb-10">
            <div className="space-y-1">
               <span className="font-mono text-[#10B981] text-[10px] font-black uppercase tracking-[0.4em]">EXCHANGE_INTERFACE_V2.1</span>
               <h1 className="text-6xl font-black uppercase tracking-tighter italic leading-none strike-black" style={{ WebkitTextStroke: '1px black' }}>SWAP</h1>
            </div>
            <button className="p-4 border-4 border-black bg-white hover:bg-[#10B981] hover:text-white transition-all shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-none translate-x-[-2px] translate-y-[-2px]">
              <Settings className="h-6 w-6" />
            </button>
          </div>

          {/* Swap Input Card */}
          <div className="border-8 border-black bg-white p-1 shadow-[20px_20px_0px_0px_#10B981] mb-12">
             {/* From Section */}
             <div className="p-10 border-b-4 border-black/5 bg-zinc-50 relative group">
                <div className="flex justify-between items-center mb-6">
                  <label className="text-[10px] font-black text-black/40 uppercase tracking-[0.2em] italic">INPUT_PAY_LAYER</label>
                  <span className="text-[10px] font-black text-[#10B981] uppercase tracking-widest italic flex items-center gap-2">
                    <Activity className="w-3 h-3" /> Balance: <EncryptedValue value="1,240.50" isEncrypted />
                  </span>
                </div>
                <div className="flex items-center gap-8">
                  <input 
                    type="number" 
                    placeholder="0.0"
                    value={amountIn}
                    onChange={(e) => setAmountIn(e.target.value)}
                    className="flex-1 bg-transparent border-none text-4xl font-black focus:ring-0 placeholder:text-black/10 tracking-tighter italic"
                  />
                  <div className="flex items-center gap-4 bg-white border-4 border-black px-6 py-4 font-black uppercase italic shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all cursor-pointer">
                    <div className="w-8 h-8 bg-[#10B981] border-2 border-black" />
                    {tokenIn}
                  </div>
                </div>
             </div>

             {/* Arrow Divider */}
             <div className="flex justify-center -my-8 relative z-20">
                <motion.button 
                  whileHover={{ scale: 1.1, rotate: 180 }}
                  whileTap={{ scale: 0.9 }}
                  className="bg-[#10B981] text-white p-5 border-8 border-black shadow-[10px_10px_0px_0px_rgba(0,0,0,1)]"
                  onClick={() => {
                    const temp = tokenIn
                    setTokenIn(tokenOut)
                    setTokenOut(temp)
                    setAmountIn("")
                    setAmountOut(null)
                  }}
                >
                  <ArrowDown className="h-8 w-8 stroke-[4px]" />
                </motion.button>
             </div>

             {/* To Section */}
             <div className="p-10 bg-white relative">
                <div className="flex justify-between items-center mb-6">
                  <label className="text-[10px] font-black text-black/40 uppercase tracking-[0.2em] italic">OUTPUT_RECEIVE_OPAQUE</label>
                  <span className="text-[10px] font-black text-[#10B981] uppercase tracking-widest italic flex items-center gap-2">
                    <Lock className="h-3 w-3" /> FHE-ENCRYPTED_STATE
                  </span>
                </div>
                <div className="flex items-center gap-8">
                   <div className={`flex-1 text-4xl font-black tracking-tighter italic ${amountOut ? 'text-black' : 'text-black/10'}`}>
                    {amountOut ? <EncryptedValue value={amountOut} isEncrypted /> : '0.0'}
                  </div>
                  <div className="flex items-center gap-4 bg-white border-4 border-black px-6 py-4 font-black uppercase italic shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all cursor-pointer">
                    <div className="w-8 h-8 bg-black border-2 border-[#10B981]" />
                    {tokenOut}
                  </div>
                </div>
             </div>
          </div>

          {/* Stats & Controls */}
          <div className="space-y-4 px-2">
            <div className="flex justify-between text-[11px] font-black uppercase tracking-widest py-4 border-b-4 border-black/5 italic">
              <span className="text-black/30">Protocol_Rate:</span>
              <span className="text-black">1 {tokenOut} = {tokenIn === 'USDC' ? '2083.33' : '0.00048'} {tokenIn}</span>
            </div>
             <div className="flex justify-between text-[11px] font-black uppercase tracking-widest py-4 border-b-4 border-black/5 italic">
              <span className="text-black/30">Confidentiality_Score:</span>
              <span className="text-[#10B981] flex items-center gap-2 font-black italic">100.0% <ShieldCheck className="h-4 w-4" /></span>
            </div>
             <div className="flex justify-between text-[11px] font-black uppercase tracking-widest py-4 border-b-4 border-black/10 italic">
              <span className="text-black/30">Network_Slippage:</span>
              <span className="text-black">{slippage}% (FHE_PRECISION)</span>
            </div>
          </div>

          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-black text-white text-2xl font-black uppercase py-8 mt-12 border-8 border-black shadow-[15px_15px_0px_0px_#10B981] hover:shadow-none hover:translate-x-2 hover:translate-y-2 transition-all flex items-center justify-center gap-8 italic overflow-hidden relative group"
            disabled={!amountIn || isSwapping}
            onClick={() => {
               setIsSwapping(true)
               setTimeout(() => setIsSwapping(false), 2000)
            }}
          >
            {isSwapping ? (
              <span className="animate-pulse">ENCRYPTING_STATE...</span>
            ) : (
              <>
                <Lock className="h-8 w-8 text-[#10B981] group-hover:rotate-12 transition-transform" /> 
                CONFIDENTIAL_SWAP
              </>
            )}
          </motion.button>

          {/* Warning/Info */}
          <div className="mt-16 p-10 bg-[#10B981]/10 border-8 border-black relative rotate-1">
             <div className="flex gap-8 items-start">
                <Zap className="h-12 w-12 text-[#10B981] flex-shrink-0" />
                <div className="space-y-4">
                  <h4 className="text-xl font-black uppercase italic tracking-tighter">MEV_SHIELD_ACTIVE</h4>
                  <p className="text-sm font-black uppercase leading-[1.6] text-black/60 italic tracking-tight">
                    SHADEFI maintains an encrypted invariant (X*Y=K). MEV bots cannot calculate your price impact, preventing front-running and sandwich attacks structurally.
                  </p>
                </div>
             </div>
             <div className="absolute -top-4 -right-4 w-12 h-12 bg-white border-4 border-black flex items-center justify-center">
                <Activity className="w-6 h-6 text-[#10B981]" />
             </div>
          </div>
        </motion.div>
      </main>
    </div>
  )
}
