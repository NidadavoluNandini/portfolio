import { useEffect, useState } from 'react'

// Simple typewriter hook: cycles through words with typing and deleting
export default function useTypewriter(words = [], speed = 120, pause = 1500) {
  const [index, setIndex] = useState(0)
  const [subIndex, setSubIndex] = useState(0)
  const [blink, setBlink] = useState(true)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    if (words.length === 0) return

    const current = index % words.length
    const fullText = words[current]

    let timeout = null

    if (!isDeleting && subIndex === fullText.length) {
      timeout = setTimeout(() => setIsDeleting(true), pause)
    } else if (isDeleting && subIndex === 0) {
      setIsDeleting(false)
      setIndex((prev) => prev + 1)
    } else {
      timeout = setTimeout(() => {
        setSubIndex((prev) => prev + (isDeleting ? -1 : 1))
      }, isDeleting ? speed / 2 : speed)
    }

    return () => clearTimeout(timeout)
  }, [subIndex, index, isDeleting, words, speed, pause])

  // cursor blink
  useEffect(() => {
    const blinkInterval = setInterval(() => setBlink((b) => !b), 500)
    return () => clearInterval(blinkInterval)
  }, [])

  const current = words.length ? words[index % words.length].slice(0, subIndex) : ''
  return { text: current, blink }
}
