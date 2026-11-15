import { profile, socials } from '../content'

export default function Hero() {
  return (
    <section
      id="top"
      className="relative mx-auto flex min-h-[90vh] w-full max-w-5xl items-center px-6 pt-28 pb-16"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-20 left-0 h-96 w-96 rounded-full bg-accent/12 blur-[120px]"
      />

      <div
        className={`relative grid w-full items-center gap-8 ${
          profile.portrait ? 'sm:grid-cols-[1.35fr_0.65fr] sm:gap-10 md:gap-14' : ''
        }`}
      >
        <div>
          <p className="mb-5 font-mono text-sm text-accent">Hello, I&rsquo;m</p>

          <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            {profile.name}
          </h1>

          <p className="mt-3 text-3xl font-semibold tracking-tight text-muted sm:text-4xl lg:text-5xl">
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

        {profile.portrait && (
          <div className="relative order-first mx-auto w-32 sm:order-last sm:mx-0 sm:w-full sm:max-w-[220px] md:max-w-xs">
            <div aria-hidden className="absolute -inset-3 rounded-[1.5rem] bg-accent/10 blur-2xl" />
            <img
              src={profile.portrait}
              alt={profile.name}
              width="640"
              height="800"
              className="relative aspect-[4/5] w-full rounded-2xl border border-line object-cover"
            />
          </div>
        )}
      </div>
    </section>
  )
}
