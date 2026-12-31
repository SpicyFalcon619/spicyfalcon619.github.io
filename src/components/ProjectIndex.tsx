'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import ScrollReveal from './ScrollReveal';
import Shots from './Shots';
import { CASES, INDEX, type CaseStudy, type IndexProject, type ProjectLink } from '@/lib/projects';

function Links({ links }: { links: ProjectLink[] }) {
  return (
    <div className="project-links">
      {links.map((l) => (
        <a className="text-link" key={l.href} href={l.href} target="_blank" rel="noreferrer">{l.text} &rarr;</a>
      ))}
    </div>
  );
}

function Tags({ tags }: { tags: string[] }) {
  return <div className="tag-row">{tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>;
}

function Case({ project: p }: { project: CaseStudy }) {
  return (
    <ScrollReveal as="div" className="case">
      <div className="case-shots">
        <Shots shots={p.shots} title={p.title} sizes="(max-width: 900px) 92vw, 660px" />
      </div>
      <article className="case-text" id={p.id}>
        <h3>{p.title}</h3>
        <p className="project-line">{p.line}</p>
        {p.by && <p className="project-by">{p.by}</p>}
        <dl className="case-facts">
          <dt>The problem</dt>
          <dd>{p.problem}</dd>
          <dt>What it does</dt>
          <dd>{p.built}</dd>
          <dt>Where it stands</dt>
          <dd>{p.now}</dd>
        </dl>
        <Tags tags={p.tags} />
        <Links links={p.links} />
      </article>
    </ScrollReveal>
  );
}

function Detail({ project: p }: { project: IndexProject }) {
  return (
    <>
      {p.shots && <Shots shots={p.shots} title={p.title} sizes="(max-width: 900px) 92vw, 560px" />}
      {p.sample && (
        <figure className="sample">
          <figcaption>{p.sample.label}</figcaption>
          <pre>{p.sample.text}</pre>
        </figure>
      )}
      <div className="index-detail-text">
        <h3>{p.title}</h3>
        <p className="project-line">{p.line}</p>
        {p.by && <p className="project-by">{p.by}</p>}
        <ul className="project-points">
          {p.points.map((t) => <li key={t}>{t}</li>)}
        </ul>
        <Tags tags={p.tags} />
        <Links links={p.links} />
      </div>
    </>
  );
}

export default function ProjectIndex() {
  const [active, setActive] = useState(0);
  const rows = useRef<(HTMLButtonElement | null)[]>([]);
  const touched = useRef(false);
  const index = useRef<HTMLDivElement>(null);

  // On a narrow screen the details open under the tapped row, and closing the ones above moves that row: keep it in view.
  useEffect(() => {
    if (touched.current && window.matchMedia('(max-width: 900px)').matches) rows.current[active]?.scrollIntoView({ block: 'start', behavior: 'instant' });
  }, [active]);

  // An address such as /#phytocast opens that project
  useEffect(() => {
    const fromAddress = () => {
      const i = INDEX.findIndex((p) => `#${p.id}` === window.location.hash);
      if (i < 0) return;
      touched.current = true;
      setActive(i);
      // wide screens show the details beside the list, so start at the top of both
      if (!window.matchMedia('(max-width: 900px)').matches) index.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
    };
    fromAddress();
    window.addEventListener('hashchange', fromAddress);
    return () => window.removeEventListener('hashchange', fromAddress);
  }, []);

  const choose = (i: number) => {
    touched.current = true;
    setActive(i);
    window.history.replaceState(null, '', `#${INDEX[i].id}`);
  };

  return (
    <section id="work" className="container">
      <h2 className="section-title">Selected Work</h2>

      <div className="cases">
        {CASES.map((c) => <Case key={c.id} project={c} />)}
      </div>

      <h3 className="more-title">More projects</h3>
      <div className="project-index" ref={index}>
        <div className="index-list">
          {INDEX.map((proj, i) => (
            <motion.button
              key={proj.id}
              id={proj.id}
              className={`index-row${active === i ? ' active' : ''}`}
              onClick={() => choose(i)}
              ref={(el) => { rows.current[i] = el; }}
              style={{ order: i * 2 }}
              aria-current={active === i ? 'true' : undefined}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            >
              <span className="index-title">{proj.title}</span>
              <span className="index-kind">{proj.tags[0]}</span>
            </motion.button>
          ))}
        </div>

        <div className="index-detail" style={{ order: active * 2 + 1 }}>
          {/* Every project is in the page, so search engines and readers without scripts get all of them; only the chosen one shows */}
          {INDEX.map((p, i) => (
            <motion.div
              key={p.id}
              className="index-detail-card"
              hidden={active !== i}
              initial={false}
              animate={active === i ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: active === i ? 0.18 : 0 }}
            >
              <Detail project={p} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
