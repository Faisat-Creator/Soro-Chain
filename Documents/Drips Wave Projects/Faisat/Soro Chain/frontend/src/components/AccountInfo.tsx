'use client'

import { useState, useEffect } from 'react'

interface AccountInfoProps {
  address: string
}

export function AccountInfo({ address }: AccountInfoProps) {
  const [balances, setBalances] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchBalances = async () => {
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api'
        const response = await fetch(`${apiUrl}/accounts/${address}/balances`)
        const data = await response.json()
        setBalances(data)
      } catch (error) {
        console.error('Failed to fetch balances:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchBalances()
  }, [address])

  if (loading) return <div className="card">Loading account info...</div>

  return (
    <div className="card">
      <h2>Account Balances</h2>
      {balances.map((balance, index) => (
        <div key={index}>
          <p>{balance.asset_type === 'native' ? 'XLM' : balance.asset_code}: {balance.balance}</p>
        </div>
      ))}
    </div>
  )
}
