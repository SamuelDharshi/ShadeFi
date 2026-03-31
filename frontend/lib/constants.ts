// ShadeFi Protocol Main Addresses (fhEVM Sepolia)
export const FACTORY_ADDRESS = process.env.NEXT_PUBLIC_FACTORY_ADDRESS as `0x${string}` || '0x438676D553A85F24103099999999999999999999' as `0x${string}`
export const ROUTER_ADDRESS = process.env.NEXT_PUBLIC_ROUTER_ADDRESS as `0x${string}` || '0x538676D553A85F24103099999999999999999999' as `0x${string}`

export const TOKENS = {
  USDC: '0x138676D553A85F24103099999999999999999999' as `0x${string}`,
  ETH: '0x238676D553A85F24103099999999999999999999' as `0x${string}`,
}

export const POOLS = [
  { pair: "WETH / USDC", address: '0x338676D553A85F24103099999999999999999999' as `0x${string}` },
]
