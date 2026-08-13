'use client'

interface TransactionHistoryProps {
  address: string
}

export function TransactionHistory({ address }: TransactionHistoryProps) {
  return (
    <div className="card">
      <h2>Transaction History</h2>
      <p>Recent transactions will appear here</p>
    </div>
  )
}
