'use client'

import { useLayoutEffect, useRef, useState } from 'react'

export default function StudioIntro({ logoSrc }) {
  const [phase, setPhase] = useState('waiting')
  const image = useRef(null)
  const veil = useRef(null)
  const completed = useRef(false)

  useLayoutEffect(() => {
    const root = document.documentElement
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    // Document-scoped, not session-scoped: refresh/new document replays it,
    // while hash links and client-side returns to Home do not.
    const alreadySeen = root.dataset.mgIntroSeen === 'true'
    if (alreadySeen || reduced.matches) {
      root.dataset.mgIntroSeen = 'true'
      completed.current = true
      setPhase('done')
      return
    }
    let disposed = false
    let frame
    let fontDeadline
    const dismiss = () => {
      completed.current = true
      root.dataset.mgIntroSeen = 'true'
      setPhase('done')
    }
    const onKey = (event) => {
      if (event.key === 'Tab' || event.key === 'Escape') dismiss()
    }
    const onMotion = () => {
      if (reduced.matches) dismiss()
    }
    const ready = Promise.all([
      image.current?.decode().catch(() => {}),
      Promise.race([
        document.fonts.ready,
        new Promise((resolve) => {
          fontDeadline = setTimeout(resolve, 80)
        }),
      ]),
    ])
    ready.then(() => {
      if (!disposed && !completed.current)
        frame = requestAnimationFrame(() => {
          if (completed.current) return
          // A delayed script must never put the veil back over an already revealed page.
          const style = getComputedStyle(veil.current)
          if (style.visibility === 'hidden' || style.display === 'none')
            dismiss()
          else {
            root.dataset.mgIntroSeen = 'true'
            setPhase('playing')
          }
        })
    })
    window.addEventListener('keydown', onKey)
    window.addEventListener('wheel', dismiss, { passive: true })
    window.addEventListener('touchmove', dismiss, { passive: true })
    reduced.addEventListener('change', onMotion)
    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      clearTimeout(fontDeadline)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('wheel', dismiss)
      window.removeEventListener('touchmove', dismiss)
      reduced.removeEventListener('change', onMotion)
    }
  }, [])

  return (
    <div
      ref={veil}
      className="mg-intro"
      data-phase={phase}
      aria-hidden="true"
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) {
          completed.current = true
          document.documentElement.dataset.mgIntroSeen = 'true'
          setPhase('done')
        }
      }}
    >
      <img
        ref={image}
        className="mg-intro-logo"
        src={logoSrc}
        alt=""
        width={224}
        height={124}
      />
    </div>
  )
}
