const SKILLS = [
  {
    cat: 'Languages',
    items: [
      ['Kotlin', 'primary'],
      ['Java (11 to 21)', 'primary'],
      ['Go', 'used'],
      ['TypeScript', 'used'],
      ['Python', 'used'],
    ],
  },
  {
    cat: 'Frameworks',
    items: [
      ['Spring Boot', 'primary'],
      ['Quarkus', 'used'],
      ['NestJS', 'used'],
      ['Vue.js', 'used'],
      ['Hibernate', 'used'],
      ['JOOQ', 'used'],
      ['QueryDSL', 'used'],
      ['SiteWhere IoT', 'used'],
    ],
  },
  {
    cat: 'Messaging & Streams',
    items: [
      ['Kafka', 'primary'],
      ['Kafka Streams', 'primary'],
      ['AWS SQS', 'used'],
      ['AWS Kinesis', 'used'],
      ['ActiveMQ', 'used'],
    ],
  },
  {
    cat: 'Databases & Data',
    items: [
      ['PostgreSQL', 'primary'],
      ['AWS Aurora', 'primary'],
      ['AWS RDS', 'used'],
      ['MongoDB', 'used'],
      ['Azure SQL Server', 'used'],
      ['Lakehouse · S3 · Glue · Athena', 'used'],
    ],
  },
  {
    cat: 'Cloud & Infrastructure',
    items: [
      ['AWS', 'primary'],
      ['Azure', 'used'],
      ['GCP', 'used'],
      ['Kubernetes', 'primary'],
      ['Docker', 'used'],
      ['Multi-Region', 'used'],
    ],
  },
  {
    cat: 'DevOps & Quality',
    items: [
      ['GitHub Actions', 'used'],
      ['Argo CD', 'used'],
      ['Azure DevOps', 'used'],
      ['Jenkins', 'used'],
      ['SonarQube', 'used'],
      ['Karate · Gatling · JMeter', 'used'],
    ],
  },
  {
    cat: 'Architectures',
    items: [
      ['Event-Driven', 'primary'],
      ['Microservices', 'primary'],
      ['Distributed Systems', 'primary'],
      ['Streaming', 'primary'],
      ['CQRS · Saga', 'used'],
      ['Service-Oriented', 'used'],
    ],
  },
  {
    cat: 'Observability & SRE',
    items: [
      ['Datadog', 'primary'],
      ['OpenSearch', 'used'],
      ['CloudWatch', 'used'],
      ['Tracing · Metrics · Alerting', 'used'],
      ['SLA / SLO', 'used'],
      ['MTTR reduction', 'used'],
    ],
  },
  {
    cat: 'Security & Compliance',
    items: [
      ['GDPR data deletion', 'primary'],
      ['Data lineage', 'used'],
      ['PII handling', 'used'],
      ['Secure API design', 'used'],
      ['Audit-ready systems', 'used'],
    ],
  },
  {
    cat: 'AI Agents & Tooling',
    items: [
      ['Agent skills', 'primary'],
      ['Claude Code plugins', 'primary'],
      ['Multi-agent orchestration', 'primary'],
      ['Prompt & context engineering', 'primary'],
      ['MCP servers', 'primary'],
      ['LLM cost tooling', 'primary'],
      ['ADR-driven skills', 'used'],
      ['LLM evals & prompt diffing', 'used'],
      ['ML scoring services', 'used'],
      ['Local LLM & voice pipelines', 'used'],
    ],
  },
  {
    cat: 'Edge, SEO & Automation',
    items: [
      ['Cloudflare Workers', 'used'],
      ['Next.js on Vercel', 'used'],
      ['Google Apps Script', 'used'],
      ['SEO & JSON-LD', 'used'],
      ['Video pipeline automation', 'used'],
    ],
  },
];

// kept in the data file, hidden here: not engineering
const OFF_TOPIC = new Set([
  'Learn Instagram: The Basics', 'Installing and Running WordPress: Bitnami', 'WordPress Essential Training',
  'HTML Essential Training', 'Solving Business Problems', 'Critical Thinking', 'Building Business Relationships',
  'Building Your Professional Network', 'Coaching and Developing Employees', 'Delivering Employee Feedback',
  'Managing Team Creativity', 'Creativity Bootcamp',
]);

const loadCerts = () => getOk('data/linkedin-certs.json')
  .then(r => r.json())
  .then(certs => certs.filter(c => !OFF_TOPIC.has(c.name)));

function Skills() {
  const load = useLoad(loadCerts);
  const liCerts = load.data;

  // Group certs by authority
  const certsByAuthority = useMemo(() => {
    const m = {};
    liCerts.forEach(c => {
      const a = c.authority || 'Other';
      (m[a] = m[a] || []).push(c);
    });
    // sort keys by count desc
    return Object.entries(m).sort((a, b) => b[1].length - a[1].length);
  }, [liCerts]);

  const headline = [
    { name: 'Spoud Kafka Developer Training', authority: 'Spoud', date: 'Dec 2025' },
    { name: 'Aviatrix Certified Engineer, Multi Cloud Network Associate', authority: 'Aviatrix', date: 'Jun 2023' },
    { name: 'Microsoft Certified: Azure Fundamentals', authority: 'Microsoft', date: 'Jul 2020' },
    { name: 'Introduction to Internet of Things (XEE100)', authority: 'Stanford University', date: 'May 2020' },
    { name: 'Scalable Java Microservices · Spring Boot + Cloud', authority: 'Coursera', date: 'Nov 2019' },
    { name: 'B.Tech, Computer Science & Engineering', authority: 'RGTU, Bhopal', date: '2015' },
  ];

  return (
    <section id="skills">
      <div className="wrap">
        <SectionHead title="The toolkit, honestly labeled." note="Bold means daily depth. The rest I have shipped with." />

        <div className="skills">
          {SKILLS.map(s => (
            <div className="skill-cat" key={s.cat}>
              <h3>{s.cat}</h3>
              <ul>
                {s.items.map(([name, lvl]) => (
                  <li key={name} className={lvl}>
                    {name}{lvl === 'primary' && <span className="sr-only"> (daily depth)</span>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="certs-block">
          <h3 className="sub-head">Certifications and education</h3>
          <div className="certs">
            {headline.map(c => (
              <div className="cert" key={c.name}>
                <div className="t">{c.name} <span className="sub">{c.authority}</span></div>
                <div className="d">{c.date}</div>
              </div>
            ))}
          </div>

          <LoadState load={load} what="the training archive" also={{ href: 'https://www.linkedin.com/in/ratnawatgaurav/details/certifications/', label: 'Certifications on LinkedIn' }} />
          {certsByAuthority.length > 0 && (
            <details className="cert-details">
              <summary>Training archive: {liCerts.length} courses from {certsByAuthority.length} sources</summary>
              {certsByAuthority.map(([auth, items]) => (
                <div key={auth} className="cert-auth-group">
                  <div className="cag-head">
                    <h4 className="cag-name">{auth}</h4>
                    <span className="cag-count">{items.length} course{items.length === 1 ? '' : 's'}</span>
                  </div>
                  <div className="cert-list">
                    {items.map((c, i) => (
                      <div className="cert-row" key={i}>
                        <div className="cr-t">
                          {c.url ? <a href={c.url} target="_blank" rel="noopener">{c.name}<span className="sr-only"> (opens in new tab)</span></a> : c.name}
                        </div>
                        <div className="cr-d">{c.date || ''}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </details>
          )}
        </div>
      </div>
    </section>
  );
}

const PUBLIC_PROJECTS = [
  {
    name: 'claudetop',
    desc: 'Terminal dashboard for Claude Code token usage and cost tracking.',
    stack: 'JavaScript',
    url: 'https://github.com/GauravRatnawat/claudetop',
    website: 'https://gauravratnawat.com/claudetop/',
  },
  {
    name: 'claude-cost-optimizer',
    desc: 'Set up Claude Code tools for lower token use, cost tracking and shared workflows.',
    stack: 'Python',
    url: 'https://github.com/GauravRatnawat/claude-cost-optimizer',
    website: 'https://gauravratnawat.com/claude-cost-optimizer/',
  },
  {
    name: 'neuralengine',
    desc: 'Prompt diff tool. Compare LLM prompts, outputs, token counts and costs side by side.',
    stack: 'TypeScript',
    url: 'https://github.com/GauravRatnawat/neuralengine',
    website: 'https://neuralengine-six.vercel.app/',
  },
  {
    name: 'journal-recorder-agent',
    desc: 'Save coding sessions from Claude, Codex, Cursor and Gemini as Markdown notes. Keep local or sync with private Git repo.',
    stack: 'Python',
    url: 'https://github.com/GauravRatnawat/journal-recorder-agent',
    website: 'https://gauravratnawat.com/journal-recorder-agent/',
  },
  {
    name: 'decision-ledger-setup',
    desc: 'Build private, searchable journal site from Markdown. Public guide covers recorder, private Git repo and Cloudflare setup.',
    stack: 'Astro',
    url: 'https://github.com/GauravRatnawat/decision-ledger-setup',
    website: 'https://gauravratnawat.com/decision-ledger-setup/',
  },
  {
    name: 'job-search-plugin',
    desc: 'AI-powered Claude Code plugin for job discovery, fit scoring, and application prep.',
    stack: 'Shell',
    url: 'https://github.com/GauravRatnawat/job-search-plugin',
    website: 'https://gauravratnawat.com/job-search-plugin/',
  },
  {
    name: 'ai-review-plugin',
    desc: 'IntelliJ plugin that reviews Git diffs with AI and renders findings inline.',
    stack: 'Kotlin',
    url: 'https://github.com/GauravRatnawat/ai-review-plugin',
  },
  {
    name: 'murmur',
    desc: 'Local-first AI meeting notes with audio capture, Whisper transcription, and LLM summaries.',
    stack: 'Python',
    url: 'https://github.com/GauravRatnawat/murmur',
  },
  {
    name: 'rfc-async-job-problem-details',
    desc: 'Internet-Draft extending RFC 9457 with reusable async job failure problem details.',
    stack: 'Spec / HTML',
    url: 'https://github.com/GauravRatnawat/rfc-async-job-problem-details',
  },
  {
    name: 'repolab',
    desc: 'GitHub repo in, animated 9:16 Short draft out. Video pipeline with review gates on Cloudflare Workers.',
    stack: 'Python',
    url: 'https://github.com/GauravRatnawat/repolab',
  },
  {
    name: 'dopelando',
    desc: 'Parody fashion shop that feels real. Next.js storefront, Postgres search and scheduled push delivery stages.',
    stack: 'Next.js',
    website: 'https://dopelando.vercel.app',
  },
  {
    name: 'deutschland-tools',
    desc: 'German everyday calculators in the browser: Steuer 2026 planner, rent, electricity and VAT, with tested calculations.',
    stack: 'JavaScript',
    url: 'https://github.com/GauravRatnawat/deutschland-tools',
  },
  {
    name: 'steuer-assistent',
    desc: 'German tax assistant for 2026, wage tax and ELSTER form logic running in the browser.',
    stack: 'JavaScript',
    url: 'https://github.com/GauravRatnawat/steuer-assistent',
  },
  {
    name: 'adr2skill',
    desc: 'Turn architecture decision records into agent skills that actually fire.',
    stack: 'Rust',
    url: 'https://github.com/GauravRatnawat/adr2skill',
  },
  {
    name: 'agent-keypad',
    desc: '4x4 keypad and Arduino Uno: answer AI coding agent prompts with one press.',
    stack: 'C++',
    url: 'https://github.com/GauravRatnawat/agent-keypad',
  },
  {
    name: 'phonebox',
    desc: 'Old Android phone as a desk panel and touch control deck. No cloud required.',
    stack: 'Android',
    url: 'https://github.com/GauravRatnawat/phonebox',
  },
  {
    name: 'wardrowbe',
    desc: 'Put your wardrobe in rows. Self-hosted AI-powered wardrobe management app.',
    stack: 'TypeScript',
    url: 'https://github.com/GauravRatnawat/wardrowbe',
  },
  {
    name: 'india-public-integrity-monitor',
    desc: 'PIMI: corruption detection and government transparency for India. Cross-analyses tenders, company registry and election data.',
    stack: 'Web app',
    url: 'https://github.com/GauravRatnawat/india-public-integrity-monitor',
  },
  {
    name: 'homebrew-claudetop',
    desc: 'Homebrew tap for claudetop, the Claude Code token usage dashboard.',
    stack: 'Homebrew',
    url: 'https://github.com/GauravRatnawat/homebrew-claudetop',
  },
];

function Projects() {
  return (
    <section id="projects">
      <div className="wrap">
        <SectionHead title="Built in the open." note={`${PUBLIC_PROJECTS.length} projects`} />
        <div className="oss-list">
          {PUBLIC_PROJECTS.map(p => (
            <article className="oss-row" key={p.name}>
              <h3 className="t">{p.name}</h3>
              <div className="d">
                {p.desc}
                <div className="project-links">
                  {p.website && <a href={p.website} aria-label={`Website for ${p.name} (opens in new tab)`} target="_blank" rel="noopener">Website</a>}
                  {p.url && <a href={p.url} aria-label={`Source of ${p.name} (opens in new tab)`} target="_blank" rel="noopener">Source</a>}
                </div>
              </div>
              <div className="s">{p.stack}</div>
            </article>
          ))}
        </div>
        <div className="oss-more">
          Browse all repositories on{' '}
          <a href="https://github.com/GauravRatnawat" target="_blank" rel="noopener">github.com/GauravRatnawat<span className="sr-only"> (opens in new tab)</span></a>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact">
      <div className="wrap">
        <SectionHead title="Building something hard?" />

        <div className="contact-big">
          Let’s talk.<br/>
          <a href="mailto:contact@gauravratnawat.com">contact@<wbr />gauravratnawat.com</a>
        </div>

        <dl className="contact-grid">
          <div className="c">
            <dt>Phone</dt>
            <dd><a href="tel:+4915292604891">+49 152 92604891</a></dd>
          </div>
          <div className="c">
            <dt>Résumé</dt>
            <dd><a href="resume.html">Read the résumé</a></dd>
          </div>
          <div className="c">
            <dt>Free 30 min call</dt>
            <dd><a href="https://topmate.io/gaurav_ratnawat" target="_blank" rel="noopener">Book on Topmate<span className="sr-only"> (opens in new tab)</span></a></dd>
          </div>
          <div className="c">
            <dt>Profiles</dt>
            <dd>
              <a href="https://www.linkedin.com/in/ratnawatgaurav" target="_blank" rel="noopener">LinkedIn<span className="sr-only"> (opens in new tab)</span></a>
              <a href="https://github.com/GauravRatnawat" target="_blank" rel="noopener">GitHub<span className="sr-only"> (opens in new tab)</span></a>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="foot wrap">
      <div>© {new Date().getFullYear()} Gaurav Ratnawat, Berlin</div>
      <div>Typeset in Besley, Public Sans and IBM Plex Mono</div>
      <div>Hand coded · No trackers · v.26.12</div>
    </footer>
  );
}

Object.assign(window, { Skills, Projects, Contact, Footer });
