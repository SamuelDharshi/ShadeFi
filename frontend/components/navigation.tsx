"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence, type Variants } from "framer-motion"
import Link from "next/link"
import { useLenis } from "lenis/react"
import { Menu, X } from "lucide-react"

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const lenis = useLenis()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.querySelector(id)
    if (element && lenis) {
      lenis.scrollTo(element as HTMLElement, { offset: -100 })
    }
    setMobileMenuOpen(false)
  }

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Swap", href: "/swap" },
    { label: "Pool", href: "/pool" },
    { label: "Stats", href: "/stats" },
    { label: "Docs", href: "#docs" },
  ]

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 pb-0.5 ${
        scrolled ? "bg-white/95 backdrop-blur-md border-b-4 border-[#10B981]" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <motion.span
            className="text-3xl font-black tracking-tighter"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <span className="text-black">Shade</span>
            <motion.span
              className="text-[#10B981]"
              animate={{
                textShadow: scrolled
                  ? ["0 0 10px rgba(16,185,129,0.3)", "0 0 20px rgba(16,185,129,0.5)", "0 0 10px rgba(16,185,129,0.3)"]
                  : "none",
              }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
            >
              Fi
            </motion.span>
          </motion.span>
        </Link>

        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((item, i) => (
            <motion.button
              key={item.label}
              onClick={() => {
                if (item.href.startsWith("#")) {
                  scrollToSection(item.href)
                } else {
                  window.location.href = item.href
                }
              }}
              className={`text-xs font-black uppercase tracking-[0.2em] transition-colors relative italic ${
                scrolled ? "text-black/80 hover:text-[#10B981]" : "text-black/80 hover:text-black"
              }`}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.4, ease: "easeOut" }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {item.label}
              <motion.span
                className="absolute -bottom-1 left-0 w-full h-1 bg-[#10B981] origin-left"
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              />
            </motion.button>
          ))}
        </div>

          <motion.button
            onClick={() => (window as any).ethereum?.request({ method: 'eth_requestAccounts' })}
            className="hidden md:block bg-[#10B981] text-white px-10 py-4 rounded-none font-black text-xs uppercase tracking-[0.2em] border-4 border-black relative overflow-hidden shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] transition-all"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <span className="relative z-10 italic">CONNECT WALLET</span>
          </motion.button>

        <motion.button
          className="md:hidden p-2 border-2 border-black"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          whileTap={{ scale: 0.9 }}
        >
          <AnimatePresence mode="wait">
            {mobileMenuOpen ? (
              <X className="text-black" />
            ) : (
              <Menu className="text-black" />
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t-4 border-black overflow-hidden"
          >
            <div className="px-6 py-12 space-y-6">
              {navLinks.map((item, i) => (
                <motion.button
                  key={item.label}
                  onClick={() => {
                    if (item.href.startsWith("#")) {
                      scrollToSection(item.href)
                    } else {
                      window.location.href = item.href
                    }
                  }}
                  className="block w-full text-left text-black hover:text-[#10B981] text-4xl font-black uppercase tracking-tighter italic border-b-2 border-black/10 pb-4"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  {item.label}
                </motion.button>
              ))}
              <motion.button
                onClick={() => (window as any).ethereum?.request({ method: 'eth_requestAccounts' })}
                className="w-full bg-[#10B981] text-white px-6 py-6 rounded-none font-black text-xl uppercase tracking-widest mt-6 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                CONNECT WALLET
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

