import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import Projects from "@/components/Projects";
import ContactForm from "@/components/ContactForm";
import {
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  DownloadIcon,
  ArrowIcon,
  ExternalIcon,
  BriefcaseIcon,
  CapIcon,
  PinIcon,
  CalendarIcon,
  SkillIcon,
  FileIcon,
} from "@/components/Icons";
import {
  profile,
  stats,
  about,
  highlights,
  skills,
  experience,
  projects,
  education,
  achievements,
  codingProfiles,
} from "@/components/data";

const has = (x) => Array.isArray(x) && x.length > 0;

function SectionHead({ eyebrow, title, sub }) {
  return (
    <div className="section__head reveal">
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="section__title">{title}</h2>
      {sub && <p className="section__sub">{sub}</p>}
    </div>
  );
}

export default function Home() {
  // Each section only appears (and gets a nav link) when it has data.
  const sections = [
    { id: "home", label: "Home", show: true },
    { id: "about", label: "About", show: has(about) },
    { id: "skills", label: "Skills", show: has(skills) },
    { id: "experience", label: "Experience", show: has(experience) },
    { id: "projects", label: "Projects", show: has(projects) },
    { id: "coding", label: "Coding", show: has(codingProfiles) },
    { id: "education", label: "Education", show: has(education) },
    { id: "achievements", label: "Achievements", show: has(achievements) },
    { id: "resume", label: "Resume", show: Boolean(profile.resume) },
    { id: "contact", label: "Contact", show: true },
  ];
  const visible = sections.filter((s) => s.show).map(({ id, label }) => ({ id, label }));
  const on = (id) => visible.some((s) => s.id === id);

  const socials = [
    profile.github && { href: profile.github, label: "GitHub", Icon: GitHubIcon },
    profile.linkedin && { href: profile.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
    profile.email && { href: `mailto:${profile.email}`, label: "Email", Icon: MailIcon },
  ].filter(Boolean);

  return (
    <>
      <Nav links={visible} initials={profile.initials} />
      <Reveal />

      <main>
        {/* HOME */}
        <section id="home" className="hero">
          <div className="hero__glow" aria-hidden />
          <div className="hero__grid-bg" aria-hidden />
          <div className="container hero__inner">
            <div className="hero__text">
              <span className="pill pill--status reveal">
                <span className="dot" /> {profile.role} at {experience[0]?.company}
              </span>
              <h1 className="hero__title reveal">
                Hi, I&apos;m <span className="grad">{profile.name}</span>
              </h1>
              <p className="hero__role reveal">
                {profile.role} <span className="sep sep--lead">·</span>{" "}
                <span className="stack">
                  React <span className="sep">·</span> Next.js <span className="sep">·</span> Node.js
                </span>
              </p>
              <p className="hero__tagline reveal">{profile.tagline}</p>
              <div className="hero__cta reveal">
                <a href="#projects" className="btn btn--primary">
                  View projects <ArrowIcon width={18} height={18} />
                </a>
                <a href={profile.resume} download className="btn btn--ghost">
                  <DownloadIcon width={18} height={18} /> Resume
                </a>
                <a href="#contact" className="btn btn--ghost">
                  <MailIcon width={18} height={18} /> Contact me
                </a>
              </div>
              <div className="socials reveal">
                {socials.map(({ href, label, Icon }) => (
                  <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="icon-btn" aria-label={label}>
                    <Icon />
                  </a>
                ))}
              </div>
            </div>

            <div className="hero__visual reveal">
              <div className="avatar">
                <div className="avatar__ring" aria-hidden />
                {profile.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={profile.photo} alt={profile.name} className="avatar__img" />
                ) : (
                  <div className="avatar__initials" aria-label={profile.name}>
                    {profile.initials}
                  </div>
                )}
                <div className="float-card float-card--a">
                  <span className="float-card__value">100K+</span>
                  <span className="float-card__label">users served</span>
                </div>
                <div className="float-card float-card--b">
                  <span className="float-card__value">40%</span>
                  <span className="float-card__label">faster loads</span>
                </div>
              </div>
            </div>
          </div>

          {has(stats) && (
            <div className="container">
              <div className="stats">
                {stats.map((s, i) => (
                  <div className="stat reveal" key={s.label} style={{ transitionDelay: `${i * 70}ms` }}>
                    <span className="stat__value grad">{s.value}</span>
                    <span className="stat__label">{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* ABOUT */}
        {on("about") && (
          <section id="about" className="section">
            <div className="container">
              <SectionHead eyebrow="About me" title="Building software people use every day" />
              <div className="about">
                <div className="about__text reveal">
                  {about.map((p) => (
                    <p key={p.slice(0, 20)}>{p}</p>
                  ))}
                </div>
                <div className="about__cards">
                  {highlights.map((h, i) => (
                    <div className="card mini reveal" key={h.title} style={{ transitionDelay: `${i * 80}ms` }}>
                      <span className="mini__title">{h.title}</span>
                      <span className="mini__text">{h.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* SKILLS */}
        {on("skills") && (
          <section id="skills" className="section section--alt">
            <div className="container">
              <SectionHead eyebrow="Skills" title="Tools I work with" sub="Grouped by where they sit in the stack." />
              <div className="skills">
                {skills.map((g, i) => (
                  <div className="card skill reveal" key={g.group} style={{ transitionDelay: `${i * 70}ms` }}>
                    <div className="skill__head">
                      <span className="skill__icon">
                        <SkillIcon name={g.icon} />
                      </span>
                      <h3>{g.group}</h3>
                    </div>
                    <div className="tags">
                      {g.items.map((it) => (
                        <span className="tag tag--lg" key={it}>
                          {it}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* EXPERIENCE */}
        {on("experience") && (
          <section id="experience" className="section">
            <div className="container">
              <SectionHead eyebrow="Experience" title="Where I've worked" />
              <ol className="timeline">
                {experience.map((job) => (
                  <li className="timeline__item reveal" key={job.company}>
                    <span className={`timeline__dot ${job.current ? "is-current" : ""}`} aria-hidden />
                    <article className="card job">
                      <header className="job__head">
                        <div>
                          <h3 className="job__role">{job.role}</h3>
                          <p className="job__company">
                            <BriefcaseIcon width={16} height={16} />
                            {job.url ? (
                              <a href={job.url} target="_blank" rel="noopener noreferrer">
                                {job.company}
                              </a>
                            ) : (
                              job.company
                            )}
                          </p>
                        </div>
                        <div className="job__meta">
                          <span className={`pill ${job.current ? "pill--live" : ""}`}>
                            <CalendarIcon width={14} height={14} /> {job.period}
                          </span>
                          <span className="job__loc">
                            <PinIcon width={14} height={14} /> {job.location}
                          </span>
                        </div>
                      </header>
                      <ul className="bullets">
                        {job.points.map((p) => (
                          <li key={p.slice(0, 30)}>{p}</li>
                        ))}
                      </ul>
                      <div className="tags">
                        {job.tags.map((t) => (
                          <span className="tag" key={t}>
                            {t}
                          </span>
                        ))}
                      </div>
                    </article>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        {/* PROJECTS */}
        {on("projects") && (
          <section id="projects" className="section section--alt">
            <div className="container">
              <SectionHead eyebrow="Projects" title="Things I've built" sub="Full-stack products, designed, built and deployed end to end." />
              <Projects projects={projects} />
            </div>
          </section>
        )}

        {/* CODING (hidden until codingProfiles has data) */}
        {on("coding") && (
          <section id="coding" className="section">
            <div className="container">
              <SectionHead eyebrow="Coding" title="Coding profiles" />
              <div className="skills">
                {codingProfiles.map((c) => (
                  <a className="card skill reveal" key={c.name} href={c.url} target="_blank" rel="noopener noreferrer">
                    <h3>{c.name}</h3>
                    {c.detail && <p className="section__sub">{c.detail}</p>}
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* EDUCATION */}
        {on("education") && (
          <section id="education" className="section">
            <div className="container">
              <SectionHead eyebrow="Education" title="Academic background" />
              <div className="edu-list">
                {education.map((e) => (
                  <article className="card edu reveal" key={e.school}>
                    <span className="edu__icon">
                      <CapIcon width={26} height={26} />
                    </span>
                    <div className="edu__body">
                      <h3>{e.degree}</h3>
                      <p className="edu__school">{e.school}</p>
                    </div>
                    <div className="edu__meta">
                      <span className="pill">
                        <CalendarIcon width={14} height={14} /> {e.period}
                      </span>
                      {e.score && <span className="edu__score grad">{e.score}</span>}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ACHIEVEMENTS (hidden until achievements has data) */}
        {on("achievements") && (
          <section id="achievements" className="section section--alt">
            <div className="container">
              <SectionHead eyebrow="Achievements" title="Highlights" />
              <div className="skills">
                {achievements.map((a) => (
                  <div className="card skill reveal" key={a.title}>
                    <h3>{a.title}</h3>
                    {a.text && <p className="section__sub">{a.text}</p>}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* RESUME */}
        {on("resume") && (
          <section id="resume" className="section section--alt">
            <div className="container">
              <SectionHead eyebrow="Resume" title="My resume" sub="Preview it here or download the PDF." />
              <div className="resume reveal">
                <div className="resume__bar">
                  <span className="resume__file">
                    <FileIcon width={18} height={18} /> Pushkar_Raghuwanshi_Resume.pdf
                  </span>
                  <div className="resume__actions">
                    <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn btn--ghost btn--sm">
                      <ExternalIcon width={16} height={16} /> Open
                    </a>
                    <a href={profile.resume} download className="btn btn--primary btn--sm">
                      <DownloadIcon width={16} height={16} /> Download
                    </a>
                  </div>
                </div>
                <div className="resume__frame">
                  <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="resume__paper" aria-label="Open resume PDF">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={profile.resumePreview} alt={`${profile.name} resume, page 1`} width={1323} height={1871} decoding="async" />
                  </a>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* CONTACT */}
        <section id="contact" className="section">
          <div className="container">
            <SectionHead eyebrow="Contact" title="Let's work together" sub="Have a role or a project in mind? I'd love to hear about it." />
            <div className="contact">
              <div className="contact__info">
                {socials.map(({ href, label, Icon }, i) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="card contact__item reveal"
                    style={{ transitionDelay: `${i * 70}ms` }}
                  >
                    <span className="contact__icon">
                      <Icon />
                    </span>
                    <span className="contact__text">
                      <span className="contact__label">{label}</span>
                      <span className="contact__value">
                        {label === "Email" ? (
                          <>
                            {profile.email.split("@")[0]}
                            <wbr />@{profile.email.split("@")[1]}
                          </>
                        ) : (
                          href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "").replace("linkedin.com/", "").replace("github.com/", "github/")
                        )}
                      </span>
                    </span>
                    <ArrowIcon width={18} height={18} className="contact__arrow" />
                  </a>
                ))}
              </div>
              <ContactForm email={profile.email} />
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer__inner">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <div className="socials">
            {socials.map(({ href, label, Icon }) => (
              <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="icon-btn icon-btn--sm" aria-label={label}>
                <Icon width={18} height={18} />
              </a>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}
