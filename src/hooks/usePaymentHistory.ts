import { useState, useEffect, useCallback } from 'react'

export interface PaymentRecord {
  id: string
  amount: number
  points: number
  method: 'toss' | 'kakao'
  status: 'pending' | 'confirmed'
  createdAt: string
}

const STORAGE_KEY = 'payment_history'

export function usePaymentHistory() {
  const [history, setHistory] = useState<PaymentRecord[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history))
  }, [history])

  const addRecord = useCallback((record: Omit<PaymentRecord, 'id' | 'createdAt'>) => {
    const newRecord: PaymentRecord = {
      ...record,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    }
    setHistory((prev) => [newRecord, ...prev])
    return newRecord
  }, [])

  const confirmRecord = useCallback((id: string) => {
    setHistory((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: 'confirmed' as const } : r))
    )
  }, [])

  return { history, addRecord, confirmRecord }
}
