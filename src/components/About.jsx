import Section from './Section'
import { about, profile, skills } from '../content'

export default function About() {
  return (
    <Section id="about" index="01" title="About">
      <div className="grid gap-12 md:grid-cols-[1.4fr_1fr]">
        <div className="space-y-5 text-lg leading-relaxed text-muted">
          {about.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
          <p className="font-mono text-sm text-muted/70">Based in {profile.location}</p>
        </div>

        <div className="space-y-7">
          {skills.map((skill) => (
            <div key={skill.group}>
              <h3 className="mb-3 font-mono text-xs uppercase tracking-widest text-accent">
                {skill.group}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {skill.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-line bg-raised px-2.5 py-1 text-sm text-muted"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
