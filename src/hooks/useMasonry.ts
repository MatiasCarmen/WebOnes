import { useLayoutEffect, useRef } from 'react'

/** Coloca los hijos en columnas, cada uno en la más corta (sustituye a Isotope). */
export function useMasonry<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useLayoutEffect(() => {
    const container = ref.current
    if (!container) return
    const items = [...container.children] as HTMLElement[]

    const layout = () => {
      const itemWidth = items[0]?.offsetWidth ?? 0
      if (!itemWidth) return
      const columns = Math.max(1, Math.round(container.clientWidth / itemWidth))
      const heights = new Array<number>(columns).fill(0)
      for (const item of items) {
        const column = heights.indexOf(Math.min(...heights))
        item.style.left = `${column * itemWidth}px`
        item.style.top = `${heights[column]}px`
        heights[column] += item.offsetHeight
      }
      container.style.height = `${Math.max(...heights)}px`
    }

    layout()
    // El primer acomodo es instantáneo; los siguientes se animan.
    const frame = requestAnimationFrame(() => container.classList.add('masonry-ready'))
    const observer = new ResizeObserver(layout)
    observer.observe(container)
    items.forEach((item) => observer.observe(item))
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [])

  return ref
}
