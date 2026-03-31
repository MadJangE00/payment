import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'user_points'

export function usePoints() {
  const [points, setPoints] = useState<number>(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? Number(saved) : 0
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, String(points))
  }, [points])

  const addPoints = useCallback((amount: number) => {
    setPoints((prev) => prev + amount)
  }, [])

  const usePointsFn = useCallback((amount: number): boolean => {
    let success = false
    setPoints((prev) => {
      if (prev >= amount) {
        success = true
        return prev - amount
      }
      return prev
    })
    return success
  }, [])

  return { points, addPoints, usePoints: usePointsFn }
}
