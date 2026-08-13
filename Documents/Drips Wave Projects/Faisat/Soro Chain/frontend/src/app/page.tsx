'use client'

import { useState } from 'react'
import { WalletConnect } from '@/components/WalletConnect'
import { AccountInfo } from '@/components/AccountInfo'
import { TransactionHistory } from '@/components/TransactionHistory'

export default function Home() {
  const [walletAddress, setWalletAddress] = useState<string | null>(null)

  return (
    <main className="container">
      <h1>Soro Chain</h1>
      <p>Accessible blockchain platform for managing digital assets</p>
      
      <WalletConnect 
        onConnect={setWalletAddress}
        onDisconnect={() => setWalletAddress(null)}
      />
      
      {walletAddress && (
        <>
          <AccountInfo address={walletAddress} />
          <TransactionHistory address={walletAddress} />
        </>
      )}
    </main>
  )
}
