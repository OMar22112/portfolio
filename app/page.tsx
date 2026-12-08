import Image from "next/image";
import { agents, apps, clientSites, profile } from "@/lib/data";
import { Clock } from "@/components/Clock";
import { CopyEmail } from "@/components/CopyEmail";
import { Motion } from "@/components/Motion";
import { Shader } from "@/components/Shader";
import { Split } from "@/components/Split";
import { Stage } from "@/components/Stages";

const ext = { target: "_blank", rel: "noopener" } as const;
const PAN_SIZES = "(min-width: 961px) 34vw, (min-width: 701px) 50vw, 100vw";

export default function Home() {
  const { contact } = profile;
  return (
    <>
      <Shader />
      <header className="top">
        <div className="wrap">
          <a className="logo" href="#top" aria-label={`${profile.name}, back to top`}>
            {profile.initials}
          </a>
          <nav aria-label="Sections">
            <a href="#agents">Agents</a>
            <a href="#sites">Sites</a>
            <a href="#apps" className="hide-s">
              Apps
            </a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
          <Clock />
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top" data-fx="hero">
          <div className="wrap">
            <h1 className="disp name" id="name">
              <span className="l1">
                <Split text={profile.firstName} by="char" />
              </span>{" "}
              <span className="l2">
                <Split text={profile.lastName} by="char" />
              </span>
            </h1>
            <div className="hrow">
              <p className="rv">{profile.intro}</p>
              <div className="stats rv">
                {profile.stats.map((s) => (
                  <div className="stat" key={s.label}>
                    <b className={s.countTo ? "count num" : "num"} data-to={s.countTo}>
                      {s.value}
                    </b>
                    <span>{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="say" data-fx="say">
          <div className="wrap">
            <p className="bigsay" id="say">
              {profile.statement.split(/\s+/).map((w, i) => (
                <span key={i}>
                  {i > 0 ? " " : null}
                  <span className="w">{w}</span>
                </span>
              ))}
            </p>
          </div>
        </section>

        <section id="agents" data-fx="agents">
          <div className="wrap sec" style={{ paddingBottom: 0 }}>
            <div className="shead">
              <div>
                <h2 className="disp split">
                  <Split text="Agents I built" />
                </h2>
              </div>
              <p className="rv">
                Three products I built at GRINDA AI. Each one runs a real job end to end, with checks around it so a
                person stays in charge. Scroll to watch them work.
              </p>
            </div>
          </div>

          {agents.map((a) => (
            <article className="ch" id={a.id} data-fx={a.id} key={a.id}>
              <div className="wrap in">
                <div className="txt">
                  <h3 className="disp split">
                    <Split text={a.name} />
                  </h3>
                  <div className="kind">
                    <span className="meta2">
                      {a.date} · {a.stack.join(", ")}
                    </span>
                    <span>{a.summary}</span>
                  </div>
                  <ol className="steps">
                    {a.steps.map((s) => (
                      <li key={s.title}>
                        <b>{s.title}</b>
                        <span>{s.body}</span>
                      </li>
                    ))}
                  </ol>
                  <a className="go" href={a.url} {...ext}>
                    {a.linkLabel} ↗
                  </a>
                </div>
                <Stage agent={a} />
              </div>
            </article>
          ))}
        </section>

        <section id="sites" className="sec" data-fx="sites">
          <div className="wrap">
            <div className="shead">
              <div>
                <h2 className="disp split">
                  <Split text="Selected client work" />
                </h2>
              </div>
              <p className="rv">
                Stores, brand sites and back offices for clients in the UAE and Egypt. Most run in English and Arabic,
                right to left included. Hover a site to scroll through it.
              </p>
            </div>
          </div>
          <div className="hwrap" id="hwrap">
            <div className="wall wrap" id="wall">
              {clientSites.map((s) => (
                <a className="site" id={`site-${s.id}`} href={s.url} key={s.id} {...ext}>
                  <div className="pan">
                    {s.image ? (
                      <Image
                        src={s.image.src}
                        alt={s.image.alt}
                        width={s.image.width}
                        height={s.image.height}
                        sizes={PAN_SIZES}
                      />
                    ) : s.privateNote ? (
                      <div className="staff">
                        <span className="mute">{s.privateNote.label}</span>
                        <strong>
                          {s.privateNote.title[0]}
                          <br />
                          {s.privateNote.title[1]}
                        </strong>
                        <ul>
                          {s.privateNote.modules.map((m) => (
                            <li key={m}>{m}</li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </div>
                  <div className="info">
                    <h3 className="disp">{s.name}</h3>
                    <div className="meta">
                      <span>{s.kind}</span>
                      <span>{s.date}</span>
                      <span>{s.stack.join(", ")}</span>
                    </div>
                    <p>{s.summary}</p>
                  </div>
                </a>
              ))}
            </div>
            <div className="wrap cnt" id="cnt" hidden>
              <div className="prog">
                <i id="progi" />
              </div>
            </div>
          </div>
        </section>

        <section id="apps" data-fx="quiet" className="sec" style={{ paddingTop: "clamp(40px,6vw,80px)" }}>
          <div className="wrap">
            <div className="shead">
              <div>
                <h2 className="disp split">
                  <Split text="Apps and other products" />
                </h2>
              </div>
            </div>
            <div className="apps">
              {apps.map((a) => (
                <div className="app rv" id={a.id} key={a.id}>
                  <span className="mute">
                    {a.date} · {a.stack.join(", ")}
                  </span>
                  <h3 className="disp">{a.name}</h3>
                  <p>{a.summary}</p>
                  <div>
                    <span className={a.figure.countTo ? "big ctr num" : "big"} data-to={a.figure.countTo}>
                      {a.figure.value}
                    </span>{" "}
                    <span className="mute">{a.figure.label}</span>
                  </div>
                  <ul>
                    {a.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  <a className="go" href={a.link.href} {...ext}>
                    {a.link.label} ↗
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="about" data-fx="quiet" className="sec" style={{ paddingTop: "clamp(40px,6vw,80px)" }}>
          <div className="wrap">
            <div className="shead">
              <div>
                <h2 className="disp split">
                  <Split text="About Omar" />
                </h2>
              </div>
            </div>
            <div className="about">
              <figure className="rv">
                <Image
                  src={profile.photo.src}
                  alt={profile.photo.alt}
                  width={profile.photo.width}
                  height={profile.photo.height}
                  sizes="(min-width: 961px) 25vw, (min-width: 641px) 50vw, 100vw"
                />
              </figure>
              <div className="rv">
                <p className="lead">{profile.aboutLead}</p>
                {profile.roles.map((r) => (
                  <div className="role" key={r.title}>
                    <b>{r.title}</b>
                    <span>{r.detail}</span>
                  </div>
                ))}
              </div>
              <div className="rv">
                {profile.skills.map((s) => (
                  <div className="sk" key={s.group}>
                    <em>{s.group}</em>
                    {s.items}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="end" id="contact" data-fx="end">
        <div className="wrap">
          <h2 className="disp split">
            <Split text="Got the next one?" />
          </h2>
          <div className="mail rv">
            <a href={`mailto:${contact.email}`} id="mail">
              {contact.email}
            </a>
            <CopyEmail email={contact.email} targetId="mail" />
          </div>
          <div className="links rv">
            <div>
              <span>Phone</span>
              <a href={contact.phoneHref}>{contact.phone}</a>
            </div>
            <div>
              <span>LinkedIn</span>
              <a href={contact.linkedin.href} {...ext}>
                {contact.linkedin.label}
              </a>
            </div>
            <div>
              <span>GitHub</span>
              <a href={contact.github.href} {...ext}>
                {contact.github.label}
              </a>
            </div>
            <div>
              <span>Résumé</span>
              <a href={contact.resume} {...ext}>
                PDF
              </a>
            </div>
          </div>
          <div className="foot">
            <span>© 2026 {profile.name}</span>
            <span>Updated {profile.updated}</span>
          </div>
        </div>
      </footer>
      <Motion />
    </>
  );
}
