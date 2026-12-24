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

function ACMDiagram() {
  return (
    <figure className="arch">
      <figcaption>Alert and case flow, high level. Screening hits become worked cases here, then evidence flows out.</figcaption>
      <ol className="arch-stack">
        <li><b>Sources</b> Screening alerts, watchlist hits, suspicious transactions</li>
        <li><b>ACM core</b> Queues route work, rules fire actions, state flow guided</li>
        <li><b>Analyst work</b> Investigate, assign, disposition, escalate</li>
        <li><b>Evidence out</b> CSV exports, PDF reports, banking-core issues</li>
      </ol>
      <svg viewBox="0 0 900 220" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <marker id="arr-acm" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="var(--accent)" /></marker>
          <pattern id="dots-acm" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="0.7" fill="var(--rule)" /></pattern>
        </defs>
        <rect x="0" y="0" width="900" height="220" fill="url(#dots-acm)" opacity="0.5" />
        <g fontFamily="var(--mono)" fontSize="13" fill="var(--ink)">
          <rect x="40" y="35" width="160" height="36" rx="2" fill="var(--bg)" stroke="var(--rule)"/><text x="120" y="57" textAnchor="middle">Screening alerts</text>
          <rect x="40" y="92" width="160" height="36" rx="2" fill="var(--bg)" stroke="var(--rule)"/><text x="120" y="114" textAnchor="middle">Watchlist hits</text>
          <rect x="40" y="149" width="160" height="36" rx="2" fill="var(--bg)" stroke="var(--rule)"/><text x="120" y="171" textAnchor="middle">Suspicious txns</text>
        </g>
        <g>
          <rect x="270" y="45" width="190" height="130" rx="2" fill="var(--bg-elev)" stroke="var(--accent)" strokeWidth="1.2"/>
          <text x="365" y="75" textAnchor="middle" fontFamily="var(--mono)" fontSize="13" fill="var(--accent)">ACM CORE</text>
          <text x="365" y="105" textAnchor="middle" fontFamily="var(--serif)" fontSize="19" fill="var(--ink)">hits become cases</text>
          <text x="365" y="132" textAnchor="middle" fontFamily="var(--mono)" fontSize="12" fill="var(--ink-dim)">queues · rules · flow</text>
          <text x="365" y="152" textAnchor="middle" fontFamily="var(--mono)" fontSize="12" fill="var(--ink-dim)">access locked per team</text>
        </g>
        <g fontFamily="var(--mono)" fontSize="13" fill="var(--ink)">
          <rect x="520" y="30" width="170" height="42" rx="2" fill="var(--bg)" stroke="var(--rule)"/><text x="605" y="48" textAnchor="middle">Analyst queues</text><text x="605" y="64" textAnchor="middle" fill="var(--ink-mute)" fontSize="12">investigate · escalate</text>
          <rect x="520" y="89" width="170" height="42" rx="2" fill="var(--bg)" stroke="var(--rule)"/><text x="605" y="107" textAnchor="middle">CSV exports</text><text x="605" y="123" textAnchor="middle" fill="var(--ink-mute)" fontSize="12">full datasets offline</text>
          <rect x="520" y="148" width="170" height="42" rx="2" fill="var(--bg)" stroke="var(--rule)"/><text x="605" y="166" textAnchor="middle">Banking sync</text><text x="605" y="182" textAnchor="middle" fill="var(--ink-mute)" fontSize="12">issues mirror cases</text>
        </g>
        <g fontFamily="var(--mono)" fontSize="13" fill="var(--ink-dim)">
          <rect x="750" y="55" width="130" height="36" rx="2" fill="var(--bg)" stroke="var(--rule-soft)" strokeDasharray="2 3"/><text x="815" y="77" textAnchor="middle">Analysts</text>
          <rect x="750" y="125" width="130" height="36" rx="2" fill="var(--bg)" stroke="var(--rule-soft)" strokeDasharray="2 3"/><text x="815" y="147" textAnchor="middle">Audit evidence</text>
        </g>
        <g stroke="var(--accent)" strokeWidth="1" fill="none" markerEnd="url(#arr-acm)">
          <line x1="200" y1="53" x2="268" y2="80"/><line x1="200" y1="110" x2="268" y2="110"/><line x1="200" y1="167" x2="268" y2="140"/>
          <line x1="460" y1="80" x2="518" y2="51"/><line x1="460" y1="110" x2="518" y2="110"/><line x1="460" y1="140" x2="518" y2="169"/>
          <line x1="690" y1="51" x2="748" y2="73"/><line x1="690" y1="169" x2="748" y2="143"/>
        </g>
      </svg>
    </figure>
  );
}

function DocGenDiagram() {
  return (
    <figure className="arch">
      <figcaption>Document generation, high level. One PDF service, one shared layout. Every product report plugs in.</figcaption>
      <ol className="arch-stack">
        <li><b>Requests</b> Case reports, regulatory packs, product documents</li>
        <li><b>Validation</b> Jobs with unavailable templates rejected before acceptance</li>
        <li><b>Generator</b> Shared layout for title, criteria, table and footer</li>
        <li><b>Output</b> Async PDF generation, tenant branding per customer</li>
        <li><b>Users</b> Analysts and compliance teams receive finished PDFs</li>
      </ol>
      <svg viewBox="0 0 900 220" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <marker id="arr-doc" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="var(--accent)" /></marker>
          <pattern id="dots-doc" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="0.7" fill="var(--rule)" /></pattern>
        </defs>
        <rect x="0" y="0" width="900" height="220" fill="url(#dots-doc)" opacity="0.5" />
        <g fontFamily="var(--mono)" fontSize="13" fill="var(--ink)">
          <rect x="20" y="35" width="160" height="36" rx="2" fill="var(--bg)" stroke="var(--rule)"/><text x="100" y="57" textAnchor="middle">Case reports</text>
          <rect x="20" y="92" width="160" height="36" rx="2" fill="var(--bg)" stroke="var(--rule)"/><text x="100" y="114" textAnchor="middle">Regulatory packs</text>
          <rect x="20" y="149" width="160" height="36" rx="2" fill="var(--bg)" stroke="var(--rule)"/><text x="100" y="171" textAnchor="middle">Product documents</text>
        </g>
        <g>
          <rect x="250" y="45" width="180" height="130" rx="2" fill="var(--bg-elev)" stroke="var(--accent)" strokeWidth="1.2"/>
          <text x="340" y="75" textAnchor="middle" fontFamily="var(--mono)" fontSize="13" fill="var(--accent)">DOC GENERATOR</text>
          <text x="340" y="105" textAnchor="middle" fontFamily="var(--serif)" fontSize="19" fill="var(--ink)">one PDF service</text>
          <text x="340" y="132" textAnchor="middle" fontFamily="var(--mono)" fontSize="12" fill="var(--ink-dim)">shared layout</text>
          <text x="340" y="152" textAnchor="middle" fontFamily="var(--mono)" fontSize="12" fill="var(--ink-dim)">Kotlin · Quarkus</text>
        </g>
        <g fontFamily="var(--mono)" fontSize="13" fill="var(--ink)">
          <rect x="490" y="30" width="170" height="42" rx="2" fill="var(--bg)" stroke="var(--rule)"/><text x="575" y="48" textAnchor="middle">Template check</text><text x="575" y="64" textAnchor="middle" fill="var(--ink-mute)" fontSize="12">reject before accept</text>
          <rect x="490" y="89" width="170" height="42" rx="2" fill="var(--bg)" stroke="var(--rule)"/><text x="575" y="107" textAnchor="middle">PDF/A output</text><text x="575" y="123" textAnchor="middle" fill="var(--ink-mute)" fontSize="12">archival standard</text>
          <rect x="490" y="148" width="170" height="42" rx="2" fill="var(--bg)" stroke="var(--rule)"/><text x="575" y="166" textAnchor="middle">Tenant branding</text><text x="575" y="182" textAnchor="middle" fill="var(--ink-mute)" fontSize="12">custom templates</text>
        </g>
        <g fontFamily="var(--mono)" fontSize="13" fill="var(--ink-dim)">
          <rect x="720" y="55" width="160" height="36" rx="2" fill="var(--bg)" stroke="var(--rule-soft)" strokeDasharray="2 3"/><text x="800" y="77" textAnchor="middle">PDF documents</text>
          <rect x="712" y="125" width="176" height="36" rx="2" fill="var(--bg)" stroke="var(--rule-soft)" strokeDasharray="2 3"/><text x="800" y="147" textAnchor="middle">Analysts · compliance</text>
        </g>
        <g stroke="var(--accent)" strokeWidth="1" fill="none" markerEnd="url(#arr-doc)">
          <line x1="180" y1="53" x2="248" y2="80"/><line x1="180" y1="110" x2="248" y2="110"/><line x1="180" y1="167" x2="248" y2="140"/>
          <line x1="430" y1="80" x2="488" y2="51"/><line x1="430" y1="110" x2="488" y2="110"/><line x1="430" y1="140" x2="488" y2="169"/>
          <line x1="660" y1="51" x2="718" y2="73"/><line x1="660" y1="169" x2="718" y2="143"/>
        </g>
      </svg>
    </figure>
  );
}

function DLQDiagram() {
  return (
    <figure className="arch">
      <figcaption>Dead letter handling, high level. Failed events land in one safe place, with the reason attached.</figcaption>
      <ol className="arch-stack">
        <li><b>Failures</b> Rejected events from brokers and downstream services</li>
        <li><b>Record</b> Downstream error code stored per rejected event</li>
        <li><b>DLQ Manager</b> Inspect, replay or resolve from one place</li>
        <li><b>Guard</b> Stale replays cannot overwrite newer alert state</li>
        <li><b>Operators</b> See why it failed, replay when safe, close when done</li>
      </ol>
      <svg viewBox="0 0 900 220" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <marker id="arr-dlq" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="var(--accent)" /></marker>
          <pattern id="dots-dlq" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="0.7" fill="var(--rule)" /></pattern>
        </defs>
        <rect x="0" y="0" width="900" height="220" fill="url(#dots-dlq)" opacity="0.5" />
        <g fontFamily="var(--mono)" fontSize="13" fill="var(--ink)">
          <rect x="20" y="45" width="170" height="36" rx="2" fill="var(--bg)" stroke="var(--rule)"/><text x="105" y="67" textAnchor="middle">Rejected events</text>
          <rect x="20" y="110" width="170" height="36" rx="2" fill="var(--bg)" stroke="var(--rule)"/><text x="105" y="132" textAnchor="middle">Downstream errors</text>
          <rect x="20" y="155" width="170" height="36" rx="2" fill="var(--bg)" stroke="var(--rule)"/><text x="105" y="177" textAnchor="middle">Kafka dead letters</text>
        </g>
        <g>
          <rect x="260" y="45" width="180" height="130" rx="2" fill="var(--bg-elev)" stroke="var(--accent)" strokeWidth="1.2"/>
          <text x="350" y="75" textAnchor="middle" fontFamily="var(--mono)" fontSize="13" fill="var(--accent)">DLQ MANAGER</text>
          <text x="350" y="105" textAnchor="middle" fontFamily="var(--serif)" fontSize="19" fill="var(--ink)">failed events safe</text>
          <text x="350" y="132" textAnchor="middle" fontFamily="var(--mono)" fontSize="11" fill="var(--ink-dim)">inspect · replay · resolve</text>
          <text x="350" y="152" textAnchor="middle" fontFamily="var(--mono)" fontSize="12" fill="var(--ink-dim)">relational store</text>
        </g>
        <g fontFamily="var(--mono)" fontSize="13" fill="var(--ink)">
          <rect x="500" y="30" width="180" height="42" rx="2" fill="var(--bg)" stroke="var(--rule)"/><text x="590" y="48" textAnchor="middle">Error code record</text><text x="590" y="64" textAnchor="middle" fill="var(--ink-mute)" fontSize="12">reason per event</text>
          <rect x="500" y="89" width="180" height="42" rx="2" fill="var(--bg)" stroke="var(--rule)"/><text x="590" y="107" textAnchor="middle">Stale replay guard</text><text x="590" y="123" textAnchor="middle" fill="var(--ink-mute)" fontSize="12">no stale overwrite</text>
          <rect x="500" y="148" width="180" height="42" rx="2" fill="var(--bg)" stroke="var(--rule)"/><text x="590" y="166" textAnchor="middle">Safe replay</text><text x="590" y="182" textAnchor="middle" fill="var(--ink-mute)" fontSize="12">retry when healed</text>
        </g>
        <g fontFamily="var(--mono)" fontSize="13" fill="var(--ink-dim)">
          <rect x="740" y="55" width="140" height="36" rx="2" fill="var(--bg)" stroke="var(--rule-soft)" strokeDasharray="2 3"/><text x="810" y="77" textAnchor="middle">Operators</text>
          <rect x="740" y="125" width="140" height="36" rx="2" fill="var(--bg)" stroke="var(--rule-soft)" strokeDasharray="2 3"/><text x="810" y="147" textAnchor="middle">Resolved events</text>
        </g>
        <g stroke="var(--accent)" strokeWidth="1" fill="none" markerEnd="url(#arr-dlq)">
          <line x1="190" y1="63" x2="258" y2="85"/><line x1="190" y1="128" x2="258" y2="110"/><line x1="190" y1="173" x2="258" y2="135"/>
          <line x1="440" y1="80" x2="498" y2="51"/><line x1="440" y1="110" x2="498" y2="110"/><line x1="440" y1="140" x2="498" y2="169"/>
          <line x1="680" y1="51" x2="738" y2="73"/><line x1="680" y1="169" x2="738" y2="143"/>
        </g>
      </svg>
    </figure>
  );
}

function APSDiagram() {
  return (
    <figure className="arch">
      <figcaption>Alert prediction scoring, high level. Every alert carries a prediction score before an analyst touches it.</figcaption>
      <ol className="arch-stack">
        <li><b>Sources</b> Alert events, historical alerts as reference pool</li>
        <li><b>Model</b> Python ML model, consumers decoupled from web workers</li>
        <li><b>Output</b> Prediction score surfaces in ACM alert views</li>
        <li><b>Users</b> Analysts triage alerts by predicted risk</li>
      </ol>
      <svg viewBox="0 0 900 220" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <marker id="arr-aps" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="var(--accent)" /></marker>
          <pattern id="dots-aps" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="0.7" fill="var(--rule)" /></pattern>
        </defs>
        <rect x="0" y="0" width="900" height="220" fill="url(#dots-aps)" opacity="0.5" />
        <g fontFamily="var(--mono)" fontSize="13" fill="var(--ink)">
          <rect x="40" y="55" width="170" height="36" rx="2" fill="var(--bg)" stroke="var(--rule)"/><text x="125" y="77" textAnchor="middle">Alert events</text>
          <rect x="40" y="125" width="170" height="36" rx="2" fill="var(--bg)" stroke="var(--rule)"/><text x="125" y="147" textAnchor="middle">Historical alerts</text>
        </g>
        <g>
          <rect x="280" y="45" width="190" height="130" rx="2" fill="var(--bg-elev)" stroke="var(--accent)" strokeWidth="1.2"/>
          <text x="375" y="75" textAnchor="middle" fontFamily="var(--mono)" fontSize="13" fill="var(--accent)">APS</text>
          <text x="375" y="105" textAnchor="middle" fontFamily="var(--serif)" fontSize="19" fill="var(--ink)">prediction score</text>
          <text x="375" y="132" textAnchor="middle" fontFamily="var(--mono)" fontSize="12" fill="var(--ink-dim)">Python ML model</text>
          <text x="375" y="152" textAnchor="middle" fontFamily="var(--mono)" fontSize="12" fill="var(--ink-dim)">alert prediction</text>
        </g>
        <g fontFamily="var(--mono)" fontSize="13" fill="var(--ink)">
          <rect x="530" y="45" width="180" height="42" rx="2" fill="var(--bg)" stroke="var(--rule)"/><text x="620" y="63" textAnchor="middle">Independent consumers</text><text x="620" y="79" textAnchor="middle" fill="var(--ink-mute)" fontSize="12">no duplicate scoring</text>
          <rect x="530" y="120" width="180" height="42" rx="2" fill="var(--bg)" stroke="var(--rule)"/><text x="620" y="138" textAnchor="middle">Secured REST API</text><text x="620" y="154" textAnchor="middle" fill="var(--ink-mute)" fontSize="12">Kafka OAuth</text>
        </g>
        <g fontFamily="var(--mono)" fontSize="13" fill="var(--ink-dim)">
          <rect x="765" y="55" width="120" height="36" rx="2" fill="var(--bg)" stroke="var(--rule-soft)" strokeDasharray="2 3"/><text x="825" y="77" textAnchor="middle">ACM views</text>
          <rect x="765" y="125" width="120" height="36" rx="2" fill="var(--bg)" stroke="var(--rule-soft)" strokeDasharray="2 3"/><text x="825" y="147" textAnchor="middle">Analysts</text>
        </g>
        <g stroke="var(--accent)" strokeWidth="1" fill="none" markerEnd="url(#arr-aps)">
          <line x1="210" y1="73" x2="278" y2="90"/><line x1="210" y1="143" x2="278" y2="130"/>
          <line x1="470" y1="90" x2="528" y2="66"/><line x1="470" y1="130" x2="528" y2="141"/>
          <line x1="710" y1="66" x2="763" y2="73"/><line x1="710" y1="141" x2="763" y2="143"/>
        </g>
      </svg>
    </figure>
  );
}

function EDSDiagram() {
  return (
    <figure className="arch">
      <figcaption>Entity deviation scoring, high level. Customer behaviour scored against its own history, not global averages.</figcaption>
      <ol className="arch-stack">
        <li><b>Sources</b> Customer activity, entity history</li>
        <li><b>Engine</b> Python deviation model, Kotlin orchestrator</li>
        <li><b>Output</b> Deviation score in ACM alert header and queues</li>
        <li><b>Users</b> Analysts spot unusual customer behaviour fast</li>
      </ol>
      <svg viewBox="0 0 900 220" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <marker id="arr-eds" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="var(--accent)" /></marker>
          <pattern id="dots-eds" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="0.7" fill="var(--rule)" /></pattern>
        </defs>
        <rect x="0" y="0" width="900" height="220" fill="url(#dots-eds)" opacity="0.5" />
        <g fontFamily="var(--mono)" fontSize="13" fill="var(--ink)">
          <rect x="40" y="55" width="170" height="36" rx="2" fill="var(--bg)" stroke="var(--rule)"/><text x="125" y="77" textAnchor="middle">Customer activity</text>
          <rect x="40" y="125" width="170" height="36" rx="2" fill="var(--bg)" stroke="var(--rule)"/><text x="125" y="147" textAnchor="middle">Entity history</text>
        </g>
        <g>
          <rect x="280" y="45" width="190" height="130" rx="2" fill="var(--bg-elev)" stroke="var(--accent)" strokeWidth="1.2"/>
          <text x="375" y="75" textAnchor="middle" fontFamily="var(--mono)" fontSize="13" fill="var(--accent)">EDS</text>
          <text x="375" y="105" textAnchor="middle" fontFamily="var(--serif)" fontSize="17" fill="var(--ink)">deviation score</text>
          <text x="375" y="132" textAnchor="middle" fontFamily="var(--mono)" fontSize="12" fill="var(--ink-dim)">Python ML · Kotlin mgr</text>
          <text x="375" y="152" textAnchor="middle" fontFamily="var(--mono)" fontSize="12" fill="var(--ink-dim)">behaviour vs history</text>
        </g>
        <g fontFamily="var(--mono)" fontSize="13" fill="var(--ink)">
          <rect x="530" y="45" width="180" height="42" rx="2" fill="var(--bg)" stroke="var(--rule)"/><text x="620" y="63" textAnchor="middle">Deviation model</text><text x="620" y="79" textAnchor="middle" fill="var(--ink-mute)" fontSize="12">customer deviation</text>
          <rect x="530" y="120" width="180" height="42" rx="2" fill="var(--bg)" stroke="var(--rule)"/><text x="620" y="138" textAnchor="middle">Orchestrator</text><text x="620" y="154" textAnchor="middle" fill="var(--ink-mute)" fontSize="12">workers · Kafka topics</text>
        </g>
        <g fontFamily="var(--mono)" fontSize="13" fill="var(--ink-dim)">
          <rect x="765" y="55" width="120" height="36" rx="2" fill="var(--bg)" stroke="var(--rule-soft)" strokeDasharray="2 3"/><text x="825" y="77" textAnchor="middle">Alert header</text>
          <rect x="765" y="125" width="120" height="36" rx="2" fill="var(--bg)" stroke="var(--rule-soft)" strokeDasharray="2 3"/><text x="825" y="147" textAnchor="middle">Queue scores</text>
        </g>
        <g stroke="var(--accent)" strokeWidth="1" fill="none" markerEnd="url(#arr-eds)">
          <line x1="210" y1="73" x2="278" y2="90"/><line x1="210" y1="143" x2="278" y2="130"/>
          <line x1="470" y1="90" x2="528" y2="66"/><line x1="470" y1="130" x2="528" y2="141"/>
          <line x1="710" y1="66" x2="763" y2="73"/><line x1="710" y1="141" x2="763" y2="143"/>
        </g>
      </svg>
    </figure>
  );
}

function TranslatorDiagram() {
  return (
    <figure className="arch">
      <figcaption>Translation service, high level. One dictionary service. Every product UI reads from it.</figcaption>
      <ol className="arch-stack">
        <li><b>Sources</b> Product services, bundled global dictionaries</li>
        <li><b>Service</b> Scoped strings from MongoDB, merged per response</li>
        <li><b>Surfaces</b> REST API for products, translator UI for language teams</li>
        <li><b>Users</b> Consistent wording in every product, every language</li>
      </ol>
      <svg viewBox="0 0 900 220" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <marker id="arr-tr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="var(--accent)" /></marker>
          <pattern id="dots-tr" width="12" height="12" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="0.7" fill="var(--rule)" /></pattern>
        </defs>
        <rect x="0" y="0" width="900" height="220" fill="url(#dots-tr)" opacity="0.5" />
        <g fontFamily="var(--mono)" fontSize="13" fill="var(--ink)">
          <rect x="40" y="55" width="170" height="36" rx="2" fill="var(--bg)" stroke="var(--rule)"/><text x="125" y="77" textAnchor="middle">Product services</text>
          <rect x="40" y="125" width="170" height="36" rx="2" fill="var(--bg)" stroke="var(--rule)"/><text x="125" y="147" textAnchor="middle">Global dictionaries</text>
        </g>
        <g>
          <rect x="280" y="45" width="190" height="130" rx="2" fill="var(--bg-elev)" stroke="var(--accent)" strokeWidth="1.2"/>
          <text x="375" y="75" textAnchor="middle" fontFamily="var(--mono)" fontSize="13" fill="var(--accent)">TRANSLATOR</text>
          <text x="375" y="105" textAnchor="middle" fontFamily="var(--serif)" fontSize="19" fill="var(--ink)">one i18n service</text>
          <text x="375" y="132" textAnchor="middle" fontFamily="var(--mono)" fontSize="12" fill="var(--ink-dim)">MongoDB scoped strings</text>
          <text x="375" y="152" textAnchor="middle" fontFamily="var(--mono)" fontSize="12" fill="var(--ink-dim)">merged per response</text>
        </g>
        <g fontFamily="var(--mono)" fontSize="13" fill="var(--ink)">
          <rect x="530" y="45" width="180" height="42" rx="2" fill="var(--bg)" stroke="var(--rule)"/><text x="620" y="63" textAnchor="middle">REST API</text><text x="620" y="79" textAnchor="middle" fill="var(--ink-mute)" fontSize="12">localized resources</text>
          <rect x="530" y="120" width="180" height="42" rx="2" fill="var(--bg)" stroke="var(--rule)"/><text x="620" y="138" textAnchor="middle">Translator UI</text><text x="620" y="154" textAnchor="middle" fill="var(--ink-mute)" fontSize="12">language teams edit</text>
        </g>
        <g fontFamily="var(--mono)" fontSize="13" fill="var(--ink-dim)">
          <rect x="765" y="55" width="120" height="36" rx="2" fill="var(--bg)" stroke="var(--rule-soft)" strokeDasharray="2 3"/><text x="825" y="77" textAnchor="middle">Product UIs</text>
          <rect x="765" y="125" width="120" height="36" rx="2" fill="var(--bg)" stroke="var(--rule-soft)" strokeDasharray="2 3"/><text x="825" y="147" textAnchor="middle">All languages</text>
        </g>
        <g stroke="var(--accent)" strokeWidth="1" fill="none" markerEnd="url(#arr-tr)">
          <line x1="210" y1="73" x2="278" y2="90"/><line x1="210" y1="143" x2="278" y2="130"/>
          <line x1="470" y1="90" x2="528" y2="66"/><line x1="470" y1="130" x2="528" y2="141"/>
          <line x1="710" y1="66" x2="763" y2="73"/><line x1="710" y1="141" x2="763" y2="143"/>
        </g>
      </svg>
    </figure>
  );
}

const CASES = [
  {
    client: 'RegTech · Berlin · Oct 2025 to now',
    title: 'Alert and Case Management',
    diagram: 'acm',
    role: 'Lead Engineer',
    stack: ['Java', 'Kafka', 'REST APIs', 'MCP'],
    hi: [],
    body: (
      <p>Where financial crime alerts become worked cases. Screening products feed hits in through adapters. Analysts investigate in queues, banking core mirrors every case as an issue.</p>
    ),
    stats: [
      { v: '5', sup: '', k: 'exports run in background' },
      { v: '100', sup: '%', k: 'of matching rows, not one page' },
      { v: '0', sup: '', k: 'analyst minutes blocked on exports' },
    ],
    bullets: [
      'Core job: queues route each alert to the right analyst team, a guided flow moves each case step by step, and rules fire automatic actions on every change. Access rules decide who sees which cases, so bank data stays inside its team.',
      'CSV exports exist for offline analyst work: full search results, queue contents, complete transaction sets, not just the current screen page. Large exports used to die in a browser spinner, so they now run in the background and land in notifications when ready. The analyst keeps working.',
      'Banking-core sync mirrors the case lifecycle there automatically: issue created with the alert, status and closure follow. No double entry.',
      'MCP tools expose customer alert history and compliance profile to assistants, with auth scoped to the MCP endpoint.',
    ],
  },
  {
    client: 'RegTech · Berlin · 2026 to now',
    title: 'APS · Alert Prediction Score',
    diagram: 'aps',
    role: 'Lead Engineer · Owner',
    stack: ['Python', 'Kafka', 'REST APIs', 'Helm', 'Oracle'],
    hi: ['Python', 'Kafka'],
    body: (
      <p>ML service that predicts alert risk before an analyst opens the case. Scores surface in ACM alert views, so triage starts from risk, not arrival order.</p>
    ),
    stats: [
      { v: '2', sup: '', k: 'ACM surfaces show score' },
      { v: '1→N', sup: '', k: 'capacity scales with volume' },
    ],
    bullets: [
      'Analysts open the riskiest alerts first. The prediction score sits in ACM alert views and queue score columns, so triage follows risk instead of arrival order.',
      'Alert volume spikes used to hit a hard ceiling: one process carried the model and the message consumers. Consumers and model now run separately from the web layer, capacity scales with volume, duplicate scoring gone.',
      'Runs end to end under my ownership since 2026. Production blockers were caught and tracked before banks ever saw them.',
      'Bank data stays protected in production: authenticated Kafka connections, endpoints locked down, deploys through Helm with end-to-end tests. V2 model rollout validated before release.',
    ],
  },
  {
    client: 'RegTech · Berlin · 2026 to now',
    title: 'EDS · Entity Deviation Score',
    diagram: 'eds',
    role: 'Lead Engineer · Owner',
    stack: ['Python', 'Kotlin', 'Kafka', 'Helm'],
    hi: ['Python', 'Kotlin'],
    body: (
      <p>ML service that scores how far a customer deviates from its own history. Unusual behaviour stands out in ACM queues before an analyst reads a single transaction.</p>
    ),
    stats: [
      { v: '2', sup: '', k: 'ACM surfaces show score' },
      { v: '100', sup: '%', k: 'entities vs own history' },
    ],
    bullets: [
      'Analysts see deviation at a glance. The score sits in the ACM alert header and queue score columns, no extra tool to open, no transaction reading needed to spot the unusual.',
      'Deviation compares each customer to its own history, not global averages. Normal-for-them activity stays quiet. Behaviour that breaks their pattern surfaces immediately.',
      'Runs end to end under my ownership since 2026. Readiness work closed gaps that would have caused silent failures or data loss in production.',
      'Engineers and stakeholders get one entry point: the technical overview covers architecture, execution flow, pipeline, interfaces and quick start.',
    ],
  },
  {
    client: 'RegTech · Berlin · Oct 2025 to now',
    title: 'Document Generator',
    diagram: 'docgen',
    role: 'Lead Engineer',
    stack: ['Kotlin', 'Quarkus', 'Kafka', 'REST APIs'],
    hi: ['Kotlin', 'Quarkus'],
    body: (
      <p>One unified PDF generation service for every product, built with Kotlin and Quarkus. Case reports no longer carry their own PDF code.</p>
    ),
    stats: [
      { v: '9', sup: '', k: 'report types, one service' },
      { v: '8', sup: '', k: 'built-in templates ready to use' },
      { v: 'PDF/A', sup: '-2U', k: 'archival output by default' },
    ],
    bullets: [
      'Why PDF exists: auditors and regulators need a fixed case record, not a live screen. Output follows the PDF/A archival standard, so the record stays readable for years.',
      'Shared layout for title, criteria, table and footer. Each report adds only its own data and columns. The shared backend was built once, so nine report stories each plug in without new integration work.',
      'Small reports arrive instantly. Big packs build in the background, download link follows when ready. ACM reports moved here from the old in-process path.',
      'Built-in templates cover alert reports, case summaries, customer views and alerts grouped by assignment.',
      'Jobs with unavailable templates rejected before acceptance, so nobody waits on a render that cannot succeed. Tenant branding lets each bank present reports in its own look.',
    ],
  },
  {
    client: 'RegTech · Berlin · Oct 2025 to now',
    title: 'DLQ Manager',
    diagram: 'dlq',
    role: 'Lead Engineer',
    stack: ['Kafka', 'Java', 'SQL', 'REST APIs'],
    hi: ['Kafka'],
    body: (
      <p>Dead letter queue manager for failed events across the platform. Instead of dead messages buried in broker topics, every failure lands in one inspectable store.</p>
    ),
    stats: [
      { v: '1', sup: '', k: 'place operators check every failure' },
      { v: '100', sup: '%', k: 'of failures stored with error code' },
      { v: '5', sup: '', k: 'facts per failure: payload, reason, cause, origin, retries' },
    ],
    bullets: [
      'Rejected events stored in a relational store where operators inspect, replay, or permanently resolve them.',
      'Each record keeps the downstream error code, so the failure reason is visible without digging through logs.',
      'Stale replay guard: replaying an old event can no longer overwrite newer alert status or types.',
      'Access controlled per service with OIDC roles. One team cannot inspect or replay another service failures.',
    ],
  },
  {
    client: 'RegTech · Berlin · 2026 to now',
    title: 'Translator Service',
    diagram: 'translator',
    role: 'Lead Engineer',
    stack: ['Java', 'MongoDB', 'REST APIs', 'Helm'],
    hi: ['MongoDB'],
    body: (
      <p>Central internationalization service. Every product UI reads localized strings from one place, so wording stays consistent across suites and languages.</p>
    ),
    stats: [
      { v: '1', sup: '', k: 'place to fix all wording' },
      { v: '100', sup: '%', k: 'responses merge both layers' },
      { v: '2', sup: '', k: 'API + editor UI ways in' },
    ],
    bullets: [
      'Why central: each product used to carry its own wording copies. Now scope based translations live in MongoDB, bundled global dictionaries merge into every response, one edit reaches all products.',
      'Translator UI token bug fixed: editing translations in the UI no longer overwrites auth tokens of other services.',
      'Security fix shipped: regex backtracking denial of service in number validation patched through dependency update. Dependabot now sees every library version.',
      'Deployed through Helm with the platform release flow, same as the other shared services.',
    ],
  },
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

      {c.diagram === 'acm' && <ACMDiagram />}
      {c.diagram === 'docgen' && <DocGenDiagram />}
      {c.diagram === 'dlq' && <DLQDiagram />}
      {c.diagram === 'aps' && <APSDiagram />}
      {c.diagram === 'eds' && <EDSDiagram />}
      {c.diagram === 'translator' && <TranslatorDiagram />}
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
        <SectionHead title="Case studies." note="Work at a RegTech, N26, Thoughtworks and Q3 Technologies, 2017 to now. Red-outlined chips mark the core stack" />
        <div className="cases">
          {CASES.map(c => <Case key={c.title} c={c} />)}
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Cases });
