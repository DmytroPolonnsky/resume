import { useEffect, useRef, useState } from 'react'

// Повертає ref для елемента і прапорець visible.
// visible стає true, коли елемент уперше з'являється на екрані.
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    // IntersectionObserver повідомляє, коли елемент потрапляє у видиму частину сторінки
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect() // анімація потрібна лише один раз
        }
      },
      { threshold: 0.1 },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return { ref, visible }
}

// Класи для появи: прозорість + невеликий зсув знизу.
// Якщо в системі ввімкнено «зменшити рух», index.css вимикає перехід.
export function revealClasses(visible: boolean) {
  return `transition duration-300 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`
}
