import { useReveal } from '../hooks/useReveal'

/**
 * Wraps children in a scroll-reveal container. `as` lets callers keep semantic
 * tags. Extra className is merged after the base `reveal` class.
 */
export default function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const ref = useReveal()
  return (
    <Tag ref={ref} className={`reveal ${className}`} {...rest}>
      {children}
    </Tag>
  )
}
