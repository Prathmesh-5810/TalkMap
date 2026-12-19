import { useEffect, useRef } from 'react'

export function MeshFlow({ className } = {}) {
  const canvasRef = useRef(null)
  const animationRef = useRef(null)
  const mouseRef = useRef({ x: 0, y: 0, active: false })

  const DOT_RADIUS = 1.4
  const GRID_SPACING = 24
  const SINGULARITY_RADIUS = 140
  const SPRING_STRENGTH = 0.06
  const FRICTION = 0.92

  const dots = useRef([])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    let width, height
    const resize = () => {
      width = canvas.width = canvas.offsetWidth
      height = canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    dots.current = []
    const cols = Math.ceil(width / GRID_SPACING) + 1
    const rows = Math.ceil(height / GRID_SPACING) + 1
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const ox = col * GRID_SPACING + GRID_SPACING * 0.5
        const oy = row * GRID_SPACING + GRID_SPACING * 0.5
        dots.current.push({
          x: ox,
          y: oy,
          ox,
          oy,
          vx: 0,
          vy: 0,
        })
      }
    }

    const handleMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      mouseRef.current.x = e.clientX - rect.left
      mouseRef.current.y = e.clientY - rect.top
      mouseRef.current.active = true
    }

    const handleLeave = () => {
      mouseRef.current.active = false
    }

    canvas.addEventListener('mousemove', handleMove)
    canvas.addEventListener('mouseleave', handleLeave)

    const loop = () => {
      ctx.clearRect(0, 0, width, height)

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)'
      ctx.lineWidth = 0.5
      ctx.beginPath()
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const idx = row * cols + col
          const d = dots.current[idx]
          if (col < cols - 1) {
            const r = dots.current[idx + 1]
            ctx.moveTo(d.x, d.y)
            ctx.lineTo(r.x, r.y)
          }
          if (row < rows - 1) {
            const b = dots.current[idx + cols]
            ctx.moveTo(d.x, d.y)
            ctx.lineTo(b.x, b.y)
          }
        }
      }
      ctx.stroke()

      dots.current.forEach((d) => {
        let fx = 0
        let fy = 0

        if (mouseRef.current.active) {
          const dx = mouseRef.current.x - d.x
          const dy = mouseRef.current.y - d.y
          const dist = Math.hypot(dx, dy)
          if (dist < SINGULARITY_RADIUS && dist > 0) {
            const force = (SINGULARITY_RADIUS - dist) / SINGULARITY_RADIUS
            const angle = Math.atan2(dy, dx)
            fx += Math.cos(angle) * force * 1.4
            fy += Math.sin(angle) * force * 1.4
          }
        }

        const pdx = d.ox - d.x
        const pdy = d.oy - d.y
        fx += pdx * SPRING_STRENGTH
        fy += pdy * SPRING_STRENGTH

        d.vx = (d.vx + fx) * FRICTION
        d.vy = (d.vy + fy) * FRICTION
        d.x += d.vx
        d.y += d.vy
      })

      ctx.fillStyle = 'rgba(255, 255, 255, 0.45)'
      dots.current.forEach((d) => {
        ctx.beginPath()
        ctx.arc(d.x, d.y, DOT_RADIUS, 0, Math.PI * 2)
        ctx.fill()
      })

      animationRef.current = requestAnimationFrame(loop)
    }

    animationRef.current = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('resize', resize)
      canvas.removeEventListener('mousemove', handleMove)
      canvas.removeEventListener('mouseleave', handleLeave)
      cancelAnimationFrame(animationRef.current)
    }
  }, [])

  return (
    <canvas
      className={className}
      ref={canvasRef}
      style={{ position: 'fixed', inset: 0, zIndex: -1, pointerEvents: 'none' }}
      width="0"
      height="0"
    />
  )
}
