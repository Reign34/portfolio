import { useReveal } from '../useReveal'

export default function Section({ id, index, title, children, className = '' }) {
  const ref = useReveal()

  return (
    <section id={id} className={`mx-auto w-full max-w-5xl px-6 py-24 sm:py-32 ${className}`}>
      <div ref={ref} className="reveal">
        <h2 className="mb-12 flex items-center gap-4 text-2xl font-semibold tracking-tight sm:text-3xl">
          <span aria-hidden className="font-mono text-sm text-accent">
            {index}
          </span>
          {title}
          <span aria-hidden className="h-px flex-1 bg-line" />
        </h2>
        {children}
      </div>
    </section>
  )
}
