/* Shared sub-components */
const { useState, useEffect, useRef, useMemo } = React;

function SectionHead({ title, note }) {
  return (
    <div className="sec-head">
      <h2 tabIndex={-1}>{title}</h2>
      {note && <p className="note">{note}</p>}
    </div>
  );
}

/* one date format across the page: "Apr 2026" */
const fmtMonth = (d) => new Date(d).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });

const getOk = (url) => fetch(url).then(r => {
  if (!r.ok) throw new Error(url + ' ' + r.status);
  return r;
});

/* load remote data with loading, error and retry states */
function useLoad(loader) {
  const [state, setState] = useState({ status: 'loading', data: [] });
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    setState({ status: 'loading', data: [] });
    loader()
      .then(data => setState({ status: 'ok', data }))
      .catch(() => setState({ status: 'error', data: [] }));
  }, [attempt]);
  return { ...state, retry: () => setAttempt(a => a + 1) };
}

/* "also" is where the same content lives elsewhere, for when the load fails */
function LoadState({ load, what, also }) {
  if (load.status === 'ok') return null;
  // the button disappears once data arrives, so park focus on the section heading first
  const retry = (e) => {
    e.currentTarget.closest('section, article').querySelector('h1, h2')?.focus();
    load.retry();
  };
  return (
    <div className="load-state" role="status">
      {load.status === 'loading' ? `Loading ${what}…` : (
        <>
          <span>Could not load {what}. Check your connection, then retry.</span>
          <button className="btn-line" onClick={retry}>Retry</button>
          <a href={also.href} target="_blank" rel="noopener">{also.label}<span className="sr-only"> (opens in new tab)</span></a>
        </>
      )}
    </div>
  );
}

const NAV_SECTIONS = [
  { id: 'cases', label: 'Case studies' },
  { id: 'work', label: 'Career' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'writing', label: 'Writing' },
  { id: 'skills', label: 'Stack' },
  { id: 'contact', label: 'Contact' },
];

function Nav({ active }) {
  const [time, setTime] = useState('');
  const [open, setOpen] = useState(false);
  const navRef = useRef();
  const buttonRef = useRef();
  // an open phone menu closes on a tap elsewhere
  useEffect(() => {
    if (!open) return;
    const outside = (e) => { if (!navRef.current.contains(e.target)) setOpen(false); };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [open]);
  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString('en-GB', {
      timeZone: 'Europe/Berlin', hour12: false, hour: '2-digit', minute: '2-digit',
    }));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);

  return (
    <header>
      <nav
        className={'nav' + (open ? ' open' : '')}
        aria-label="Sections"
        ref={navRef}
        onKeyDown={e => { if (e.key === 'Escape' && open) { setOpen(false); buttonRef.current.focus(); } }}
        onBlur={e => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
      >
        <a className="mono-mark" href="#hero" onClick={() => setOpen(false)}>
          <span className="dot" />
          <span>GR · Ledger of Work</span>
        </a>
        <button ref={buttonRef} className="menu-btn" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(o => !o)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <div className="menu" id="menu">
          {NAV_SECTIONS.map(it => (
            <a
              key={it.id}
              href={`#${it.id}`}
              onClick={() => setOpen(false)}
              className={active === it.id ? 'active' : ''}
              aria-current={active === it.id ? 'location' : undefined}
            >
              {it.label}
            </a>
          ))}
        </div>
        <div className="clock">Berlin · {time}</div>
      </nav>
    </header>
  );
}

/* The signature: an append-only ledger of events, always posting. */
const LEDGER_EVENTS = [
  ['txn.card.settled', 'cr'],
  ['txn.sepa.ingested', 'dr'],
  ['stream.offset.committed', 'ok'],
  ['screening.alert.cleared', 'ok'],
  ['gdpr.deletion.acked', 'ok'],
  ['case.risk.scored', 'ok'],
  ['txn.instant.posted', 'cr'],
  ['audit.trail.appended', 'ok'],
  ['consumer.rebalanced', 'ok'],
  ['sla.p99.within.bounds', 'ok'],
];

function LiveLedger() {
  const START_OFFSET = 84921;
  const VISIBLE_ROWS = 7;
  const APPEND_MS = 1600;

  const makeRow = (offset) => {
    const [ev, mark] = LEDGER_EVENTS[offset % LEDGER_EVENTS.length];
    const ms = 20 + ((Math.imul(offset, 2654435761) >>> 0) % 180); // scattered sample values
    return { offset, ev, mark, ms };
  };

  const [rows, setRows] = useState(() =>
    Array.from({ length: VISIBLE_ROWS }, (_, i) => makeRow(START_OFFSET + i))
  );
  const reduced = useMemo(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches, []);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduced || paused) return;
    const id = setInterval(() => {
      setRows(prev => [...prev.slice(1), makeRow(prev[prev.length - 1].offset + 1)]);
    }, APPEND_MS);
    return () => clearInterval(id);
  }, [reduced, paused]);

  return (
    <div className="ledger">
      <div className="ledger-head">
        <span>Sample ledger · simulated data</span>
        {!reduced && (
          <button aria-label={paused ? 'Play ledger animation' : 'Pause ledger animation'} onClick={() => setPaused(p => !p)}>{paused ? 'Play' : 'Pause'}</button>
        )}
      </div>
      <div aria-hidden="true">
        <div className="ledger-cols">
          <span>Offset</span><span>Event</span><span>Latency</span><span>Entry</span>
        </div>
        <div className="ledger-rows">
          {rows.map((r, i) => (
            <div className={'ledger-row' + (i === rows.length - 1 ? ' appended' : '')} key={r.offset}>
              <span className="off">{String(r.offset).padStart(6, '0')}</span>
              <span className="ev">{r.ev}</span>
              <span className="ms">{r.ms} ms</span>
              <span className={'drcr ' + r.mark}>{r.mark.toUpperCase()}</span>
            </div>
          ))}
        </div>
        <div className="ledger-foot">
          <span>Balance</span>
          <span><b>Reconciled</b> · nothing lost</span>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section id="hero">
      <div className="wrap">
        <div className="hero-grid">
          <div>
            <h1 className="hero-title">
              <span className="hero-name">Gaurav Ratnawat</span>
              <span className="row"><span>Systems that</span></span>
              <span className="row"><span><em>never</em> lose</span></span>
              <span className="row"><span>a transaction.</span></span>
            </h1>

            <div className="hero-cta">
              <a className="primary" href="mailto:contact@gauravratnawat.com">Email me</a>
              <a href="resume.html">Résumé</a>
            </div>
            <div className="hero-links">
              <a href="https://www.linkedin.com/in/ratnawatgaurav" target="_blank" rel="noopener">LinkedIn<span className="sr-only"> (opens in new tab)</span></a>
              <a href="https://github.com/GauravRatnawat" target="_blank" rel="noopener">GitHub<span className="sr-only"> (opens in new tab)</span></a>
              <a href="https://topmate.io/gaurav_ratnawat" target="_blank" rel="noopener">Book a free 30 min call<span className="sr-only"> (opens in new tab)</span></a>
            </div>

            <dl className="hero-meta">
              <div className="cell">
                <dt>Role</dt>
                <dd>Lead Engineer at <b>IMTF</b> · teams of 6-10 · financial crime prevention</dd>
              </div>
              <div className="cell">
                <dt>Location</dt>
                <dd>Berlin, Germany · <b>CET/CEST</b></dd>
              </div>
              <div className="cell">
                <dt>Focus</dt>
                <dd>Distributed systems, Kafka, <b>Kotlin/Java</b>, AWS</dd>
              </div>
              <div className="cell">
                <dt>Previously</dt>
                <dd><b>N26</b> · Thoughtworks · Q3 Technologies · Amdocs · TCS</dd>
              </div>
            </dl>
          </div>

          <LiveLedger />
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about">
      <div className="wrap">
        <SectionHead title="Ten years keeping the books on distributed systems." />

        <div className="about-grid">
          <div className="about-lead">
            I build <em>event-driven platforms</em> for regulated products in banking, financial crime prevention, and compliance, where <em>correctness</em> and <em>latency</em> are not negotiable.
          </div>
          <div className="about-body">
            <p>End to end ownership: ingestion, streaming, APIs, observability, data lineage, and migration strategy.</p>
            <p>Across fintech, regtech, consulting, SaaS, and telecom domains, I have learned that distributed systems fail at boundaries, and contracts, ownership, idempotency, and recovery design matter most.</p>
            <p>I care about mentoring, unglamorous documentation, and the long tail of production incidents that never make the roadmap.</p>
            <p>Led delivery for teams of 6-10, direct reports 4-6, and mentored 20+ engineers. Taken 50+ interviews; influenced €100k-1M per year in infra spend.</p>
            <p>Part-time entrepreneur after hours, full-time dad everywhere else. Snacks are a hard dependency.</p>
          </div>
        </div>

        <div className="principles">
          <div className="p">
            <h3>Correctness over cleverness.</h3>
            <p>A boring, well-observed service beats a clever, opaque one. Every time.</p>
          </div>
          <div className="p">
            <h3>Seams are the product.</h3>
            <p>The interesting work lives at boundaries: contracts, idempotency, backpressure, and recovery. Design there first.</p>
          </div>
          <div className="p">
            <h3>Mentor what you want to inherit.</h3>
            <p>Lead engineers scale through other engineers. I invest in reviews, pairing, and architecture conversations.</p>
          </div>
        </div>

      </div>
    </section>
  );
}

Object.assign(window, { Nav, Hero, About, SectionHead, LiveLedger, NAV_SECTIONS, fmtMonth, getOk, useLoad, LoadState });
