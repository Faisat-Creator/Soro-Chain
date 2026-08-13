'use client'

import { useState } from 'react'

interface WalletConnectProps {
  onConnect: (address: string) => void
  onDisconnect: () => void
}

export function WalletConnect({ onConnect, onDisconnect }: WalletConnectProps) {
  const [isConnected, setIsConnected] = useState(false)
  const [address, setAddress] = useState<string>('')

  const connectWallet = async () => {
    try {
      // @ts-ignore
      if (typeof window.freighterApi !== 'undefined') {
        // @ts-ignore
        const publicKey = await window.freighterApi.getPublicKey()
        setAddress(publicKey)
        setIsConnected(true)
        onConnect(publicKey)
      } else {
        alert('Please install Freighter wallet')
      }
    } catch (error) {
      console.error('Wallet connection failed:', error)
    }
  }

  const disconnectWallet = () => {
    setIsConnected(false)
    setAddress('')
    onDisconnect()
  }

  return (
    <div className="card">
      <h2>Wallet</h2>
      {!isConnected ? (
        <button onClick={connectWallet}>Connect Wallet</button>
      ) : (
        <div>
          <p>Connected: {address.slice(0, 8)}...{address.slice(-8)}</p>
          <button onClick={disconnectWallet}>Disconnect</button>
        </div>
      )}
    </div>
  )
}
