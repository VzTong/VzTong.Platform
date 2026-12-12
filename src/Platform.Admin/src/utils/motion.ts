/**
 * Motion helpers — Anime.js v4.
 *
 * API v4: import { animate, stagger } from 'animejs' (không default export).
 * Mọi hàm no-op khi prefers-reduced-motion: reduce.
 */
import { animate, stagger } from 'animejs'

function reducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

/** Content area vào trang: fade + trượt nhẹ */
export function pageEnter(el: Element | null) {
  if (!el || reducedMotion()) return
  animate(el, {
    opacity: [0, 1],
    translateY: [12, 0],
    duration: 420,
    ease: 'outCubic',
  })
}

/** Stagger list (nav, hàng bảng). selector trong document hoặc root */
export function staggerIn(selector: string, root?: ParentNode | null) {
  if (reducedMotion()) return
  const scope = root ?? document
  const nodes = scope.querySelectorAll(selector)
  if (!nodes.length) return

  animate(nodes, {
    opacity: [0, 1],
    translateY: [8, 0],
    delay: stagger(45, { start: 60 }),
    duration: 380,
    ease: 'outQuad',
  })
}

/** Modal: overlay fade + panel scale */
export function modalIn(overlay: Element | null, panel: Element | null) {
  if (reducedMotion()) return

  if (overlay) {
    animate(overlay, {
      opacity: [0, 1],
      duration: 220,
      ease: 'linear',
    })
  }

  if (panel) {
    animate(panel, {
      opacity: [0, 1],
      scale: [0.96, 1],
      translateY: [16, 0],
      duration: 320,
      ease: 'outCubic',
    })
  }
}