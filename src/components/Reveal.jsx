import { useEffect, useRef, useState } from 'react'

// Adds the class "in" the first time the element scrolls into view.
export default function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setSeen(true); observer.disconnect() }
    }, { threshold: 0.2 })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return <Tag ref={ref} className={`${className} ${seen ? 'in' : ''}`} {...rest}>{children}</Tag>
}
