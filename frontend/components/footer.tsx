"use client"

import { motion, useInView, type Variants } from "framer-motion"
import { useState, useRef } from "react"
import Link from "next/link"
import { Activity, ShieldCheck, ArrowRight, Lock } from "lucide-react"

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.15,
    },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 100,
      damping: 20,
    },
  },
}

export function Footer() {
  const [email, setEmail] = useState("")
  const [isHovering, setIsHovering] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const footerRef = useRef(null)
  const isInView = useInView(footerRef, { once: true, margin: "-100px" })

  const handleSubmit = () => {
    setIsSubmitting(true)
    setTimeout(() => setIsSubmitting(false), 2000)
  }

  const footerLinks = [
    {
      title: "Protocol",
      links: ["Swap", "Pool", "Stats", "Bridge"],
    },
    {
      title: "Resources",
      links: ["Documentation", "Whitepaper", "Security Audit", "Brand Assets"],
    },
    {
      title: "Social",
      links: ["Twitter / X", "Discord", "Telegram", "Github"],
    },
    {
      title: "Governance",
      links: ["Snapshot", "Forum", "Tally"],
    },
  ]

  return (
    <footer ref={footerRef} id="footer" className="relative bg-white pt-32 pb-12 overflow-hidden border-t-8 border-black">
      <div 
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{ 
          backgroundImage: 'radial-gradient(circle at 1px 1px, #000 1px, transparent 0)',
          backgroundSize: '32px 32px' 
        }}
      />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-left mb-24"
        >
          <h2 className="text-4xl md:text-7xl font-black text-black tracking-tighter leading-[0.8] overflow-hidden uppercase italic">
            <motion.span
              className="block"
              initial={{ x: -100 }}
              whileInView={{ x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              PROTECT THE
            </motion.span>
            <motion.span
              className="block text-[#10B981] stroke-black"
              style={{ WebkitTextStroke: '2px black' }}
              initial={{ x: 100 }}
              whileInView={{ x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            >
              LEDGER.
            </motion.span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mb-24"
        >
          <div className="flex flex-col sm:flex-row gap-6">
            <motion.div className="flex-1 relative">
              <motion.input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="DEVELOPER@NODE.LOCAL"
                className="w-full bg-zinc-50 border-4 border-black rounded-none px-6 py-5 text-black placeholder:text-black/20 font-black text-base uppercase focus:outline-none focus:border-[#10B981] focus:ring-4 focus:ring-[#10B981]/10 transition-all duration-300"
              />
            </motion.div>
            <motion.button
              className="bg-[#10B981] text-white px-10 py-5 rounded-none font-black text-base tracking-widest uppercase relative border-4 border-black shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[5px] hover:translate-y-[5px] transition-all"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSubmit}
            >
              <span className="relative z-10 italic">
                {isSubmitting ? "ENCRYPTING..." : "Join Devnet"}
              </span>
            </motion.button>
          </div>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-16 py-20 border-t-4 border-black/10"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {footerLinks.map((section, sectionIndex) => (
            <motion.div key={section.title} variants={itemVariants} className="space-y-8">
              <h4 className="font-black text-black text-xs uppercase tracking-[0.4em] mb-8 border-b-2 border-[#10B981] pb-2 inline-block italic">{section.title}</h4>
              <ul className="space-y-4">
                {section.links.map((item) => (
                  <li key={item}>
                    <motion.div whileHover={{ x: 6 }} transition={{ type: "spring" as const, stiffness: 400, damping: 17 }}>
                      <Link
                        href="#"
                        className="text-black/40 hover:text-[#10B981] font-black text-sm transition-colors inline-block uppercase tracking-tighter italic"
                      >
                        {item}
                      </Link>
                    </motion.div>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="flex flex-col md:flex-row justify-between items-center pt-12 border-t-8 border-black gap-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <motion.div
            className="flex items-center gap-4"
            whileHover={{ scale: 1.05 }}
          >
            <span className="text-4xl font-black italic tracking-tighter">
              <span className="text-black">Shade</span>
              <span className="text-[#10B981]">Fi</span>
            </span>
          </motion.div>

          <p className="text-black font-black text-xs uppercase tracking-widest italic">© 2026 SHADEFI PROTOCOL. SECURED BY ENCRYPTION.</p>

          <motion.p
            className="text-black/30 font-mono text-[10px] cursor-pointer uppercase tracking-widest font-black"
            onHoverStart={() => setIsHovering(true)}
            onHoverEnd={() => setIsHovering(false)}
            animate={
              isHovering
                ? {
                    rotate: [0, -2, 2, -2, 2, 0],
                    scale: [1, 1.1, 1],
                    color: "#10B981",
                  }
                : {
                    rotate: 0,
                    scale: 1,
                    color: "rgba(0,0,0,0.2)",
                  }
            }
          >
            ENCRYPTED_WITH_PRIDE
          </motion.p>
        </motion.div>
      </div>

      {/* Background decoration */}
      <motion.div
        className="absolute bottom-[-10%] right-[-5%] text-[15rem] font-black text-black/3 pointer-events-none select-none leading-none tracking-tighter uppercase italic"
        initial={{ y: 200, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        SHADEFI
      </motion.div>
    </footer>
  )
}

