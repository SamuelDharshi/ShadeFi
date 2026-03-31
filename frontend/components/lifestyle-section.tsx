"use client"

import { motion, useInView, type Variants } from "framer-motion"
import { useRef } from "react"
import { Activity } from "lucide-react"

const confidenceQuotes = [
  { handle: "@zama_fhevm", text: "SHADEFI is the gold standard for confidentiality on Ethereum. Native FHE changes everything.", likes: "1.2k" },
  { handle: "@degen_trader", text: "Finally swapped without checking the mempool for sandwich bots. The experience is surreal.", likes: "850" },
  { handle: "@eth_researcher", text: "Encrypting the pool state is the only real solution to MEV. Protective headers are just a band-aid.", likes: "540" },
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

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring" as const,
      stiffness: 100,
      damping: 20,
    },
  },
}

export function LifestyleSection() {
  const cardsRef = useRef(null)
  const isCardsInView = useInView(cardsRef, { once: true, margin: "-50px" })

  return (
    <section className="relative py-32 bg-white overflow-hidden border-t-8 border-black">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <motion.span
            className="font-mono text-[#10B981] text-sm tracking-widest inline-block uppercase font-black"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            PROTOCOL_SENTIMENT
          </motion.span>
          <h2 className="text-3xl md:text-5xl font-black text-black tracking-tighter mt-4 overflow-hidden uppercase italic leading-none">
            <motion.span
              className="inline-block"
              initial={{ y: 100 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
            >
              TRUSTED BY{" "}
            </motion.span>
            <motion.span
              className="text-[#10B981] inline-block"
              initial={{ y: 100 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.25 }}
            >
              THE CORE
            </motion.span>
          </h2>
        </motion.div>

        <motion.div
          ref={cardsRef}
          className="grid md:grid-cols-3 gap-10"
          variants={containerVariants}
          initial="hidden"
          animate={isCardsInView ? "visible" : "hidden"}
        >
          {confidenceQuotes.map((post, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{
                y: -12,
                scale: 1.02,
                transition: { type: "spring", stiffness: 400, damping: 17 },
              }}
              className="bg-white rounded-none p-10 border-8 border-black shadow-[15px_15px_0px_0px_#10B981] hover:shadow-none transition-all cursor-pointer rotate-1"
            >
              <div className="flex items-center gap-4 mb-8">
                <motion.div
                  className="w-14 h-14 bg-[#10B981] flex items-center justify-center font-black text-white text-xl italic border-4 border-black"
                  whileHover={{ rotate: 5, scale: 1.1 }}
                >
                  {post.handle.charAt(1).toUpperCase()}
                </motion.div>
                <span className="font-mono text-[#10B981] text-sm font-black uppercase tracking-tighter">{post.handle}</span>
              </div>
              <p className="text-black text-lg font-black uppercase tracking-tighter leading-tight italic">"{post.text}"</p>
              <motion.div
                className="flex items-center gap-3 mt-10 text-black/20 font-mono text-xs font-black uppercase tracking-[0.2em]"
                whileHover={{ color: "#10B981" }}
              >
                <Activity className="w-4 h-4" />
                {post.likes} LIKES
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

