"use client"

import { useState } from 'react'

interface Props {
  value?: string
  isEncrypted?: boolean
  label?: string
}

export function EncryptedValue({ value, isEncrypted = true, label }: Props) {
  const [revealed, setRevealed] = useState(false)
  const [isDecrypting, setIsDecrypting] = useState(false)

  const handleDecrypt = async () => {
    setIsDecrypting(true)
    // Simulate FHE decryption - in real version, calls fhevm.decrypt(value)
    setTimeout(() => {
      setRevealed(true)
      setIsDecrypting(false)
    }, 1500)
  }

  if (!isEncrypted) return <span className="font-mono text-black">{value}</span>

  if (revealed) return <motion.span 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="font-mono text-black"
  >
    {value}
  </motion.span>

  return (
    <span 
      className="font-mono text-[#10B981] cursor-pointer hover:underline decoration-2 underline-offset-4"
      onClick={handleDecrypt}
    >
      {isDecrypting ? '[DECRYPTING...]' : '[ENCRYPTED]'}
    </span>
  )
}

import { motion } from 'framer-motion'
