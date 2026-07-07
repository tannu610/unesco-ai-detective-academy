import { useEffect } from 'react'
import confetti from 'canvas-confetti'

export default function ConfettiBurst({ trigger }: { trigger: boolean }) {
  useEffect(() => {
    if (!trigger) return
    const colors = ['#FCA311', '#D62828', '#2A9D8F', '#14213D']
    const duration = 1500
    const end = Date.now() + duration
    ;(function frame() {
      confetti({ particleCount: 4, angle: 60, spread: 60, origin: { x: 0 }, colors })
      confetti({ particleCount: 4, angle: 120, spread: 60, origin: { x: 1 }, colors })
      if (Date.now() < end) requestAnimationFrame(frame)
    })()
  }, [trigger])
  return null
}
