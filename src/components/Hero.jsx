import { profile, socials } from '../content'

export default function Hero() {
  return (
    <section
      id="top"
      className="relative mx-auto flex min-h-[92vh] w-full max-w-5xl flex-col justify-center px-6 pt-24"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-20 left-0 h-96 w-96 rounded-full bg-accent/12 blur-[120px]"
      />

      <div className="relative">
        <p className="mb-5 font-mono text-sm text-accent">Hello, I&rsquo;m</p>

        <h1 className="text-5xl font-bold tracking-tight sm:text-7xl">{profile.name}</h1>

        <p className="mt-3 text-3xl font-semibold tracking-tight text-muted sm:text-5xl">
          {profile.title}
        </p>

        <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted">{profile.intro}</p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#contact"
            className="rounded-md bg-accent px-6 py-3 text-sm font-medium text-ink transition-colors hover:bg-accent-soft"
          >
            Get in touch
          </a>
          <a
            href="#work"
            className="rounded-md border border-line px-6 py-3 text-sm font-medium text-bright transition-colors hover:border-accent hover:text-accent"
          >
            See my work
          </a>
        </div>

        <ul className="mt-12 flex flex-wrap gap-6">
          {socials.map((social) => (
            <li key={social.label}>
              <a
                href={social.url}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-sm text-muted transition-colors hover:text-accent"
              >
                {social.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
