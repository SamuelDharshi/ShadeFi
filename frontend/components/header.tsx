"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import { Menu, X, ArrowRight } from "lucide-react"

export function Header() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = [
    { name: "SWAP", href: "/swap" },
    { name: "POOL", href: "/pool" },
    { name: "STATS", href: "/stats" },
  ]

  return (
    <header className="sticky top-0 z-50 w-full border-b-8 border-black bg-white text-black">
      <div className="max-w-7xl mx-auto flex h-24 items-center justify-between px-6">
        <div className="flex items-center gap-16">
          <Link href="/" className="flex items-center space-x-2">
            <motion.span 
              className="text-4xl font-black tracking-tighter italic"
              whileHover={{ scale: 1.05, rotate: -2 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <span className="text-black">Shade</span>
              <span className="text-[#10B981]">Fi</span>
            </motion.span>
          </Link>
          <nav className="hidden lg:flex items-center space-x-12 text-sm font-black tracking-[0.3em]">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "transition-all relative group uppercase italic",
                  pathname === item.href ? "text-black" : "text-black/40 hover:text-black"
                )}
              >
                {item.name}
                <motion.span 
                  className="absolute -bottom-1 left-0 w-full h-1.5 bg-[#10B981] origin-left"
                  initial={{ scaleX: pathname === item.href ? 1 : 0 }}
                  animate={{ scaleX: pathname === item.href ? 1 : 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.2 }}
                />
              </Link>
            ))}
          </nav>
        </div>
        
        <div className="flex items-center gap-6">
          <motion.button 
            className="hidden md:flex brutalist-button-primary text-xs py-4 px-8 bg-[#10B981] text-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-none translate-x-[-6px] translate-y-[-6px] hover:translate-x-0 hover:translate-y-0"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            CONNECT_WALLET
          </motion.button>
          
          <button 
            className="lg:hidden p-3 border-4 border-black bg-white" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden bg-white text-black border-b-8 border-black overflow-hidden shadow-2xl"
          >
             <div className="p-12 space-y-8">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex justify-between items-center text-2xl font-black tracking-tighter italic uppercase border-b-4 border-black/10 pb-4 hover:border-[#10B981] transition-all"
                  >
                    {item.name}
                    <ArrowRight className="text-[#10B981] w-6 h-6" />
                  </Link>
                ))}
                <button className="w-full bg-[#10B981] text-white font-black py-6 text-xl uppercase italic mt-8 border-4 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
                  CONNECT_WALLET
                </button>
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

