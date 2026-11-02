import { education, places, profile, skills, stats, type Entry } from "../../data/content";
import type { Block, Interest, Project } from "../../lib/brain";
import { Download, ExternalLink, FileText, MapPin, socialIcons } from "./icons";

type Ask = (prompt: string) => void;

const isCurrent = (e: Entry) => e.period?.includes("Present");

function ProfileCard() {
  return (
    <div className="card profile-card">
      <div className="profile-head">
        <img src="/images/amey.jpeg" alt="" width="56" height="56" />
        <div>
          <strong>{profile.name}</strong>
          <span>Software Engineer · MSE at Carnegie Mellon</span>
        </div>
      </div>
      <dl className="stats">
        {stats.map((s) => (
          <div key={s.label}>
            <dt>{s.label}</dt>
            <dd>{s.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Timeline({ entries, ask }: { entries: Entry[]; ask: Ask }) {
  return (
    <ul className="card timeline">
      {entries.map((e) => (
        <li key={e.org}>
          <button type="button" onClick={() => ask(`Tell me about ${e.org}`)}>
            <span className={isCurrent(e) ? "dot live" : "dot"} aria-hidden="true" />
            <span className="timeline-main">
              <strong>{e.org}</strong>
              <span>{e.role}</span>
            </span>
            <span className="timeline-meta">
              <span>{e.period}</span>
              <span>{e.location}</span>
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}

function ExperienceCard({ entry }: { entry: Entry }) {
  return (
    <article className="card detail-card">
      <header>
        <div>
          <h3>{entry.org}</h3>
          <p>{entry.role}</p>
        </div>
        <p className="meta">
          {isCurrent(entry) && <span className="badge live">Now</span>}
          <span>{entry.period}</span>
          <span>{entry.location}</span>
        </p>
      </header>
      {entry.points && (
        <ul className="points">
          {entry.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      )}
      {entry.tags && <Chips items={entry.tags} />}
    </article>
  );
}

function Chips({ items }: { items: string[] }) {
  return (
    <ul className="chips">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

function Projects({ items, ask }: { items: Project[]; ask: Ask }) {
  return (
    <div className={items.length > 1 ? "project-grid" : undefined}>
      {items.map((p) => (
        <article className="card project-card" key={p.name}>
          <header>
            {items.length > 1 ? (
              <button type="button" className="link-button" onClick={() => ask(`Tell me about ${p.name}`)}>
                <h3>{p.name}</h3>
              </button>
            ) : (
              <h3>{p.name}</h3>
            )}
            {"award" in p && p.award && <span className="badge">{p.award}</span>}
          </header>
          <p className={items.length > 1 ? "clamp" : undefined}>{p.blurb}</p>
          <Chips items={p.tags} />
          {p.links.length > 0 && (
            <div className="project-links">
              {p.links.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noopener">
                  {l.label} <ExternalLink width={13} height={13} />
                </a>
              ))}
            </div>
          )}
        </article>
      ))}
    </div>
  );
}

function Education() {
  return (
    <div className="stack">
      {education.map((e) => (
        <article className="card detail-card" key={e.org}>
          <header>
            <div>
              <h3>{e.org}</h3>
              <p>{e.role}</p>
            </div>
            <p className="meta">
              <span>{e.period}</span>
              <span>{e.location}</span>
            </p>
          </header>
          {e.points && (
            <ul className="points">
              {e.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          )}
        </article>
      ))}
    </div>
  );
}

function Skills() {
  return (
    <div className="card skills">
      {skills.map((g) => (
        <div className="skill-group" key={g.group}>
          <h4>{g.group}</h4>
          <Chips items={g.items} />
        </div>
      ))}
    </div>
  );
}

function Interests({ items }: { items: Interest[] }) {
  return (
    <div className="interest-grid">
      {items.map((i) => (
        <figure className="card interest" key={i.name}>
          <img src={i.image} alt="" loading="lazy" />
          <figcaption>
            <strong>{i.name}</strong>
            <span>{i.note}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

function Places({ highlight }: { highlight?: string }) {
  const list = highlight ? [...places].sort((a) => (a.id === highlight ? -1 : 0)) : places;
  return (
    <div className="place-grid">
      {list.map((p) => (
        <figure className={p.id === highlight ? "card place active" : "card place"} key={p.id}>
          <div className="place-image">
            <img className="day" src={`/scene/view-${p.id}-day.webp`} alt={`${p.name} illustration`} loading="lazy" />
            <img className="night" src={`/scene/view-${p.id}-night.webp`} alt="" loading="lazy" />
          </div>
          <figcaption>
            <strong>
              <MapPin width={13} height={13} /> {p.name}
            </strong>
            <span>{p.caption}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

function Contact() {
  return (
    <div className="stack">
      <div className="contact-links">
        {profile.socials.map((s) => {
          const Icon = socialIcons[s.label];
          const external = !s.href.startsWith("mailto:");
          return (
            <a key={s.label} className="contact-link" href={s.href} {...(external ? { target: "_blank", rel: "noopener" } : {})}>
              {Icon && <Icon />}
              {s.label}
            </a>
          );
        })}
      </div>
      <Resume />
    </div>
  );
}

function Resume() {
  return (
    <a className="card file-card" href={profile.resume} download>
      <span className="file-icon">
        <FileText />
      </span>
      <span>
        <strong>Resume_Amey_Gupta.pdf</strong>
        <span>PDF · Download</span>
      </span>
      <Download className="file-download" />
    </a>
  );
}

export function BlockView({ block, ask }: { block: Block; ask: Ask }) {
  switch (block.type) {
    case "profile":
      return <ProfileCard />;
    case "timeline":
      return <Timeline entries={block.entries} ask={ask} />;
    case "experience":
      return <ExperienceCard entry={block.entry} />;
    case "projects":
      return <Projects items={block.items} ask={ask} />;
    case "education":
      return <Education />;
    case "skills":
      return <Skills />;
    case "interests":
      return <Interests items={block.items} />;
    case "places":
      return <Places highlight={block.highlight} />;
    case "contact":
      return <Contact />;
    case "resume":
      return <Resume />;
  }
}
