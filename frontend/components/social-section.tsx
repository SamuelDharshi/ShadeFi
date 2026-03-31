import { motion, useInView, type Variants } from "framer-motion"
import { useRef } from "react"
import { Activity, Instagram, Lock, Shield, EyeOff, Terminal, Cpu, ArrowRight } from "lucide-react"

const statusCheckpoints = [
  { icon: Lock, label: "ENCRYPTION", status: "VERIFIED" },
  { icon: Shield, label: "STATE_IMMUNITY", status: "CONFIRMED" },
  { icon: EyeOff, label: "OPACITY_RATIO", status: "100%" },
  { icon: Terminal, label: "fhEVM_NODE", status: "ACTIVE" },
  { icon: Cpu, label: "FHE_GAS", status: "0.002" },
  { icon: Shield, label: "LEDGER_LOCK", status: "LOCKED" },
]

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.15,
    },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, scale: 0.8, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 100,
      damping: 20,
    },
  },
}

export function SocialSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <section id="status" className="relative py-24 bg-white overflow-hidden border-t-8 border-black">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <motion.span
            className="font-mono text-[#10B981] text-xs tracking-[0.4em] inline-block uppercase font-black"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            REALTIME_PARAMETERS
          </motion.span>
          <h2 className="text-3xl md:text-5xl font-black text-black tracking-tighter mt-4 overflow-hidden uppercase italic leading-none">
            <motion.span
              className="inline-block"
              initial={{ y: 100 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            >
              NETWORK{" "}
            </motion.span>
            <motion.span
              className="text-[#10B981] inline-block"
              initial={{ y: 100 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
            >
              STATUS
            </motion.span>
          </h2>
        </motion.div>

        <motion.div
          ref={ref}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {statusCheckpoints.map((checkpoint, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{
                scale: 1.05,
                zIndex: 10,
                transition: { type: "spring", stiffness: 300, damping: 20 },
              }}
              className="relative p-8 bg-white border-4 border-black hover:border-[#10B981] shadow-[8px_8px_0px_0px_#10B981] transition-all group cursor-pointer text-center"
            >
               <checkpoint.icon className="w-10 h-10 text-[#10B981] mx-auto mb-4 group-hover:scale-110 transition-transform" />
               <div className="font-mono text-[10px] text-black/40 uppercase tracking-widest mb-1">{checkpoint.label}</div>
               <div className="font-black text-black text-sm uppercase italic">{checkpoint.status}</div>
               <motion.div 
                 className="absolute bottom-0 left-0 h-1 bg-[#10B981]"
                 initial={{ width: 0 }}
                 whileInView={{ width: "100%" }}
                 transition={{ duration: 2, delay: 0.5 + index * 0.1 }}
               />
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="flex justify-center mt-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <motion.a
            href="https://twitter.com/shade_fi"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-6 bg-black text-white px-12 py-6 rounded-none font-black text-xs uppercase tracking-[0.3em] relative overflow-hidden group shadow-[12px_12px_0px_0px_#10B981] italic"
            whileHover={{ scale: 1.02, boxShadow: "none", x: 5, y: 5 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <span className="relative z-10 italic">Live Network Explorer</span>
            <ArrowRight className="w-5 h-5 text-[#10B981] group-hover:translate-x-2 transition-transform" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

