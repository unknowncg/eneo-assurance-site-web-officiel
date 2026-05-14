import { useEffect, useRef, useState } from 'react'

/**
 * Anime un nombre de 0 jusqu’à `valeurCible` lorsque l’élément entre dans le viewport.
 */
export function useCompteurAnime(valeurCible, { dureeMs = 1600 } = {}) {
  const [valeur, setValeur] = useState(0)
  const ref = useRef(null)
  const demarre = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || demarre.current) return
        demarre.current = true

        const debut = performance.now()
        const cible = valeurCible

        function frame(now) {
          const t = Math.min(1, (now - debut) / dureeMs)
          // easeOutCubic
          const eased = 1 - (1 - t) ** 3
          setValeur(Math.round(eased * cible))
          if (t < 1) requestAnimationFrame(frame)
        }
        requestAnimationFrame(frame)
      },
      { threshold: 0.25 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [valeurCible, dureeMs])

  return { ref, valeur }
}
