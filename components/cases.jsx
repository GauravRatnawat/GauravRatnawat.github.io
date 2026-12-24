function ArchDiagram() {
  // Simple SVG architecture diagram for the Transaction Data Platform
  return (
    <figure className="arch">
      <figcaption>Transaction data platform at N26, high level</figcaption>
      <ol className="arch-stack">
        <li><b>Sources</b> Card Auth, Payments, Transfers</li>
        <li><b>Kafka</b> 500M/mo, ingest and streams</li>
        <li><b>Services</b> TX API (p99 &lt;1s), Enrichment, GDPR Deleter (20+ systems)</li>
        <li><b>Stores</b> Aurora and Redis, OpenSearch, Lakehouse (Flink, S3, Glue, Athena)</li>
        <li><b>Users</b> Compliance, Product, Regulators</li>
      </ol>
      <svg viewBox="0 0 900 220" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="var(--accent)" />
          </marker>
          <pattern id="dots" width="12" height="12" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.7" fill="var(--rule)" />
          </pattern>
        </defs>
        <rect x="0" y="0" width="900" height="220" fill="url(#dots)" opacity="0.5" />

        {/* producers */}
        <g fontFamily="var(--mono)" fontSize="13" fill="var(--ink)">
          <rect x="20" y="30" width="130" height="36" rx="2" fill="var(--bg)" stroke="var(--rule)"/>
          <text x="85" y="52" textAnchor="middle">Card Auth</text>
          <rect x="20" y="80" width="130" height="36" rx="2" fill="var(--bg)" stroke="var(--rule)"/>
          <text x="85" y="102" textAnchor="middle">Payments</text>
          <rect x="20" y="130" width="130" height="36" rx="2" fill="var(--bg)" stroke="var(--rule)"/>
          <text x="85" y="152" textAnchor="middle">Transfers</text>
        </g>

        {/* kafka */}
        <g>
          <rect x="200" y="60" width="130" height="110" rx="2" fill="var(--bg-elev)" stroke="var(--accent)" strokeWidth="1.2"/>
          <text x="265" y="85" textAnchor="middle" fontFamily="var(--mono)" fontSize="13" fill="var(--accent)">KAFKA</text>
          <text x="265" y="120" textAnchor="middle" fontFamily="var(--serif)" fontSize="19" fill="var(--ink)">500M/mo</text>
          <text x="265" y="148" textAnchor="middle" fontFamily="var(--mono)" fontSize="12" fill="var(--ink-dim)">ingest · streams</text>
        </g>

        {/* services */}
        <g fontFamily="var(--mono)" fontSize="13" fill="var(--ink)">
          <rect x="380" y="40" width="150" height="42" rx="2" fill="var(--bg)" stroke="var(--rule)"/>
          <text x="455" y="58" textAnchor="middle">TX API · p99 &lt;1s</text>
          <text x="455" y="72" textAnchor="middle" fill="var(--ink-mute)" fontSize="12">Spring Boot · K8s</text>

          <rect x="380" y="95" width="150" height="42" rx="2" fill="var(--bg)" stroke="var(--rule)"/>
          <text x="455" y="113" textAnchor="middle">Enrichment</text>
          <text x="455" y="127" textAnchor="middle" fill="var(--ink-mute)" fontSize="12">Kafka Streams</text>

          <rect x="380" y="150" width="150" height="42" rx="2" fill="var(--bg)" stroke="var(--rule)"/>
          <text x="455" y="168" textAnchor="middle">GDPR Deleter</text>
          <text x="455" y="182" textAnchor="middle" fill="var(--ink-mute)" fontSize="12">20+ systems</text>
        </g>

        {/* sinks */}
        <g fontFamily="var(--mono)" fontSize="13" fill="var(--ink)">
          <rect x="590" y="30" width="140" height="36" rx="2" fill="var(--bg)" stroke="var(--rule)"/>
          <text x="660" y="52" textAnchor="middle">Aurora · Redis</text>

          <rect x="590" y="80" width="140" height="36" rx="2" fill="var(--bg)" stroke="var(--rule)"/>
          <text x="660" y="102" textAnchor="middle">OpenSearch</text>

          <rect x="590" y="126" width="140" height="58" rx="2" fill="var(--bg)" stroke="var(--rule)"/>
          <text x="660" y="146" textAnchor="middle">Lakehouse</text>
          <text x="660" y="162" textAnchor="middle" fill="var(--ink-mute)" fontSize="12">Flink · S3</text>
          <text x="660" y="176" textAnchor="middle" fill="var(--ink-mute)" fontSize="12">Glue · Athena</text>
        </g>

        {/* consumers */}
        <g fontFamily="var(--mono)" fontSize="13" fill="var(--ink-dim)">
          <rect x="770" y="30" width="110" height="36" rx="2" fill="var(--bg)" stroke="var(--rule-soft)" strokeDasharray="2 3"/>
          <text x="825" y="52" textAnchor="middle">Compliance</text>
          <rect x="770" y="80" width="110" height="36" rx="2" fill="var(--bg)" stroke="var(--rule-soft)" strokeDasharray="2 3"/>
          <text x="825" y="102" textAnchor="middle">Product</text>
          <rect x="770" y="130" width="110" height="36" rx="2" fill="var(--bg)" stroke="var(--rule-soft)" strokeDasharray="2 3"/>
          <text x="825" y="152" textAnchor="middle">Regulators</text>
        </g>

        {/* arrows */}
        <g stroke="var(--accent)" strokeWidth="1" fill="none" markerEnd="url(#arr)">
          <line x1="150" y1="48" x2="198" y2="80"/>
          <line x1="150" y1="98" x2="198" y2="110"/>
          <line x1="150" y1="148" x2="198" y2="140"/>
          <line x1="330" y1="85" x2="378" y2="60"/>
          <line x1="330" y1="115" x2="378" y2="115"/>
          <line x1="330" y1="145" x2="378" y2="170"/>
          <line x1="530" y1="60" x2="588" y2="48"/>
          <line x1="530" y1="115" x2="588" y2="98"/>
          <line x1="530" y1="170" x2="588" y2="148"/>
          <line x1="730" y1="48" x2="768" y2="48"/>
          <line x1="730" y1="98" x2="768" y2="98"/>
          <line x1="730" y1="148" x2="768" y2="148"/>
        </g>
      </svg>
    </figure>
  );
}

const CASES = [
  {
    client: 'N26 Bank · Berlin · 2022 to 2025',
    title: 'Transaction Data Platform',
    role: 'Lead Engineer · Architect · Owner',
    stack: ['Kotlin', 'Java 17', 'Spring Boot 3', 'Kafka', 'Kafka Streams', 'PostgreSQL', 'Aurora', 'Redis', 'Flink', 'S3', 'Glue', 'Athena', 'Kubernetes', 'AWS', 'OpenSearch', 'Datadog', 'GitHub Actions'],
    hi: ['Kafka','Kotlin','AWS','Kubernetes'],
    stats: [
      { v: '500', sup: 'M+', k: 'tx / month' },
      { v: '99.99', sup: '%', k: 'uptime' },
      { v: '1.5', sup: 'K RPS', k: 'at p99 < 1s' },
      { v: '−30', sup: '%', k: 'MTTR' },
    ],
    body: (
      <p>Led architecture and delivery of an event-driven platform powering compliance, product, and regulatory use cases across the bank. Owned it end to end, from the migration strategy that got us off the monolith to the on-call rotation that keeps it up. Migrated service by service, learning each legacy incident before deleting its path.</p>
    ),
    more: (
      <p>Designed the Kafka ingestion pipeline, the low-latency read APIs, the enrichment topology, and the lakehouse sink for analytics. Built the GDPR data-deletion flow that spans 20+ downstream systems with audit-ready guarantees.</p>
    ),
    bullets: [
      'Multi-region, failover-aware deployments on AWS.',
      'Mentored engineers, reviewed designs, and influenced architecture across consuming teams.',
      'Weekly product owners, monthly engineering managers, per release compliance. Execs get written memos.',
    ],
    arch: true,
  },
  {
    client: 'N26 Bank · Berlin · 2022 to 2025',
    title: 'Assistance Module',
    role: 'Senior Contributor',
    stack: ['Kotlin', 'Spring Boot', 'Kafka', 'Intent Routing'],
    hi: ['Kotlin'],
    body: (
      <p>Contributed to a banking assistance system integrating multiple internal and external services. Designed the request routing logic that identifies user intent and forwards to the right backend, improving response accuracy and system efficiency. Automated end-to-end workflows to cut manual intervention.</p>
    ),
    bullets: [
      'Integrated internal and external services with graceful degradation.',
    ],
  },
  {
    client: 'Thoughtworks · US construction equipment OEM · 2020 to 2022',
    title: 'Dealer Locator Service',
    role: 'Tech Lead',
    stack: ['Spring Boot', 'Java 11', 'PostgreSQL', 'PostGIS', 'JOOQ', 'Karate', 'Gatling', 'Azure DevOps', 'AWS'],
    hi: ['PostGIS','AWS'],
    stats: [
      { v: '48 → 126', sup: '', k: 'TPS' },
      { v: '3', sup: '', k: 'geocoding APIs' },
      { v: '10+', sup: '', k: 'dashboards' },
      { v: '−5', sup: ' min', k: 'pipeline time' },
    ],
    body: (
      <p>Led the design and delivery of geocoding services for a major US construction equipment manufacturer, resolving dealers by address, IP, or coordinates. Owned the client-facing technical conversation, production RCAs, and onboarding of four engineers onto the platform. Chose build over a $1M+ vendor renewal and owned that client decision.</p>
    ),
    bullets: [
      'TPS gain came from RDS read-replica auto-scaling.',
      'Custom CloudWatch metrics feed the dashboards.',
      'Pipeline time cut with a targeted test strategy.',
    ],
  },
  {
    client: 'Q3 Technologies · Telematics IoT · 2017 to 2020',
    title: 'Device Telemetry',
    role: 'Senior Developer',
    stack: ['SiteWhere', 'Java', 'MQTT'],
    hi: [],
    body: (
      <p>Analyzed device specifications across multiple IoT hardware classes and translated them into user stories. Customized the open source SiteWhere framework to support project specific device workflows, a useful exercise in both domain modeling and framework archaeology.</p>
    ),
    bullets: [],
  },
];

function Case({ c }) {
  const stack = (
    <div className="stack">
      {c.stack.map(t => <span key={t} className={'chip' + (c.hi?.includes(t) ? ' hi' : '')}>{t}{c.hi?.includes(t) && <span className="sr-only"> (core stack)</span>}</span>)}
    </div>
  );
  return (
    <article className="case">
      <div className="c-left">
        <h3 className="c-title">{c.title}</h3>
        <div className="c-client">{c.client}</div>
        <div className="c-role">{c.role}</div>
      </div>
      <div className="c-right">
        <div className="c-body">{c.body}</div>

        {c.stats && (
          <div className="stat-row">
            {c.stats.map(s => (
              <div className="s" key={s.k}>
                <div className="v">{s.v}<sup>{s.sup}</sup></div>
                <div className="k">{s.k}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {c.arch && <ArchDiagram />}

      {c.more || c.bullets.length ? (
        <details className="c-more">
          <summary>Details and stack<span className="sr-only">: {c.client}, {c.title}</span></summary>
          {c.more && <div className="c-body">{c.more}</div>}
          {c.bullets.length > 0 && (
            <ul className="bullets">
              {c.bullets.map(b => <li key={b}>{b}</li>)}
            </ul>
          )}
          {stack}
        </details>
      ) : stack}
    </article>
  );
}

function Cases() {
  return (
    <section id="cases">
      <div className="wrap">
        <SectionHead title="Case studies." note="Work at N26, Thoughtworks and Q3 Technologies, 2017 to 2025. Red-outlined chips mark the core stack" />
        <div className="cases">
          {CASES.map(c => <Case key={c.title} c={c} />)}
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Cases });
