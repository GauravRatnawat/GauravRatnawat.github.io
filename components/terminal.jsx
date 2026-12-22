/* Writing: essays open a plain reading view; a terminal browser is the optional extra.
   Terminal commands: ls, cat <n>, grep, tag, tree, whoami, date, help, clear, exit */

// if the list script failed on page load, Retry has to fetch it again
const listEssayFiles = () => window.JOURNAL_FILES
  ? Promise.resolve(window.JOURNAL_FILES)
  : new Promise((resolve, reject) => {
    const script = document.createElement('script');
    const fail = () => { script.remove(); reject(new Error('journal/index.js did not load')); };
    script.src = 'journal/index.js';
    script.onload = () => (window.JOURNAL_FILES ? resolve(window.JOURNAL_FILES) : fail());
    script.onerror = fail;
    document.head.appendChild(script);
  });

const loadEssays = () => listEssayFiles().then(files => Promise.all(files.map(file =>
  getOk(file).then(r => r.text()).then(text => {
    const { meta, body } = window.parseFrontmatter(text);
    return { file, slug: file.replace(/^.*\/|\.md$/g, ''), meta, body };
  })
))).then(all => all
  .sort((a, b) => (b.meta.date || '').localeCompare(a.meta.date || ''))
  .map((e, i) => ({ ...e, id: i + 1 })));

const BOOT_LINES = [
  'field-notebook v2.6.04 / gaurav@berlin',
  'mounted /journal · read only',
  'type `help` for commands · `ls` to list · `cat <n>` to read',
];

const COMMANDS = ['ls', 'cat', 'open', 'grep', 'tag', 'tree', 'whoami', 'date', 'help', 'clear', 'exit'];

const HELP_LINES = [
  '  ls              list all journal entries',
  '  cat <n>         read entry by number (e.g. cat 2)',
  '  open <n>        alias for cat',
  '  grep <term>     search titles and bodies',
  '  tag <name>      filter entries by tag',
  '  tree            show entry structure',
  '  whoami          about the author',
  '  date            current time in Berlin',
  '  clear           clear screen',
  '  exit            close terminal',
  '',
  '  ↑ / ↓ history · Tab completes a typed command · Esc closes · Ctrl+L clears',
];

function stripMdToTerminal(md) {
  if (!md) return '';
  return md
    .replace(/```(\w+)?\n([\s\S]*?)```/g, (m, lang, code) => '\n' + code.trimEnd().replace(/^/gm, '  │ ') + '\n')
    .replace(/^### (.+)$/gm, '  ▸ $1')
    .replace(/^## (.+)$/gm, '\n※ $1')
    .replace(/^# (.+)$/gm, '\n══ $1 ══')
    .replace(/^\s*[-*] (.+)$/gm, '  • $1')
    .replace(/`([^`]+)`/g, '⟨$1⟩')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .trim();
}

const line = (cls, v) => ({ cls, v });
const entryRow = (e) => line('tm-ls', `${String(e.id).padStart(3, '0')}  ${(e.meta.date || '').slice(0, 10)}  ${e.meta.title || 'Untitled'}`);

/* returns the output lines for a command; "clear" and "exit" are handled by the caller */
function runCommand(cmd, arg, entries) {
  const list = (hits, heading, empty) => hits.length
    ? [line('tm-muted', heading), ...hits.map(entryRow)]
    : [line('tm-muted', empty)];

  switch (cmd) {
    case 'ls': case 'll': case 'dir':
      return [...list(entries, `total ${entries.length}`, 'no entries loaded'), line('tm-muted', 'read with: cat <n>   e.g. cat 1')];
    case 'cat': case 'open': case 'read': case 'less': case 'more': {
      if (!arg) return [line('tm-err', `usage: ${cmd} <n>   run \`ls\` to see numbers`)];
      const entry = entries.find(e => e.id === parseInt(arg, 10));
      if (!entry) return [line('tm-err', `${cmd}: ${arg}: no such entry. run \`ls\``)];
      return [
        line('tm-cat-file', `── ${entry.file}`),
        line('tm-meta', `date:  ${entry.meta.date || 'n/a'}`),
        line('tm-meta', `title: ${entry.meta.title || 'Untitled'}`),
        line('tm-meta', `tags:  ${(entry.meta.tags || []).join(', ') || 'n/a'}`),
        line('tm-text', ''),
        ...stripMdToTerminal(entry.body).split('\n').map(v => line('tm-text', v)),
        line('tm-muted', 'EOF'),
      ];
    }
    case 'help': case '?': case 'h':
      return [line('tm-help-h', 'AVAILABLE COMMANDS'), ...HELP_LINES.map(v => line('tm-help', v))];
    case 'grep': case 'search': case 'find': {
      if (!arg) return [line('tm-err', 'usage: grep <term>')];
      const t = arg.toLowerCase();
      const hits = entries.filter(e => ((e.meta.title || '') + e.body).toLowerCase().includes(t));
      return list(hits, `matches: ${hits.length}`, `no matches for "${arg}"`);
    }
    case 'tag': case 'tags': {
      const tag = arg.replace(/^#/, '').toLowerCase();
      if (!tag) {
        const tags = [...new Set(entries.flatMap(e => e.meta.tags || []))].sort();
        return [line('tm-ls', '  ' + tags.map(t => '#' + t).join('  ')), line('tm-muted', 'usage: tag <name>')];
      }
      const hits = entries.filter(e => (e.meta.tags || []).some(t => t.toLowerCase() === tag));
      return list(hits, `tagged #${tag}: ${hits.length}`, `no entries tagged #${tag}`);
    }
    case 'tree':
      return [
        line('tm-text', 'journal/'),
        ...entries.map((e, i) => line('tm-text', `${i === entries.length - 1 ? '└── ' : '├── '}${e.slug}`)),
      ];
    case 'whoami': case 'about':
      return [
        line('tm-text', 'gaurav ratnawat'),
        line('tm-muted', 'lead engineer @ imtf · berlin'),
        line('tm-muted', 'distributed systems · kafka · kotlin · aws'),
        { cls: 'tm-muted', v: 'contact@gauravratnawat.com', href: 'mailto:contact@gauravratnawat.com' },
        { cls: 'tm-muted', v: 'linkedin.com/in/ratnawatgaurav', href: 'https://www.linkedin.com/in/ratnawatgaurav' },
      ];
    case 'date': case 'time':
      return [line('tm-text', new Date().toLocaleString('en-GB', { timeZone: 'Europe/Berlin', dateStyle: 'full', timeStyle: 'short' }))];
    case 'echo': return [line('tm-text', arg)];
    case 'pwd': return [line('tm-text', '/home/gaurav/journal')];
    case 'sudo': return [line('tm-err', 'nice try. this is a read-only notebook.')];
    case 'vim': case 'nano': case 'emacs': return [line('tm-err', `${cmd}: this is a reader, not an editor.`)];
    case 'rm': return [line('tm-err', 'rm: permission denied. notes are append-only.')];
    default: return [line('tm-err', `gsh: command not found: ${cmd}`), line('tm-muted', 'type `help` for commands')];
  }
}

function Prompt() {
  return (
    <span className="tm-prompt">
      <span className="tm-user">gaurav@berlin</span>
      <span className="tm-colon">:</span>
      <span className="tm-path">~/journal</span>
      <span className="tm-dollar">$&nbsp;</span>
    </span>
  );
}

/* native <dialog>: focus trap, Esc, focus return and inert page come from the browser */
function Terminal({ entries, onClose }) {
  const [history, setHistory] = useState([{ lines: BOOT_LINES.map(v => line('tm-sys', v)) }]);
  const [input, setInput] = useState('');
  const [cmdLog, setCmdLog] = useState([]);
  const [cmdIdx, setCmdIdx] = useState(-1);
  const dialogRef = useRef();
  const inputRef = useRef();
  const bodyRef = useRef();
  // a touch keyboard would cover the text, so only pointer devices get autofocus
  const fine = useMemo(() => window.matchMedia('(pointer: fine)').matches, []);

  useEffect(() => {
    const opener = document.activeElement;
    dialogRef.current.showModal();
    if (fine) inputRef.current.focus();
    // one history entry, so the Back button closes the terminal and not the page under it
    // without "manual", going back would jump to the #section in the URL
    window.history.scrollRestoration = 'manual';
    window.history.pushState({ terminal: true }, '');
    // the browser scrolls right after popstate, so switch back one tick later
    const restore = () => setTimeout(() => { window.history.scrollRestoration = 'auto'; });
    const onBack = () => { restore(); onClose(); };
    window.addEventListener('popstate', onBack);
    return () => {
      window.removeEventListener('popstate', onBack);
      if (window.history.state?.terminal) {
        window.addEventListener('popstate', restore, { once: true });
        window.history.back();
      }
      opener?.focus();
    };
  }, []);

  useEffect(() => { bodyRef.current.scrollTop = bodyRef.current.scrollHeight; }, [history]);

  const exec = () => {
    const trimmed = input.trim();
    setInput('');
    setCmdIdx(-1);
    if (trimmed) setCmdLog(l => [...l, trimmed]);
    const [word, ...args] = trimmed.split(/\s+/);
    const cmd = word.toLowerCase();
    if (['exit', 'quit', 'q', ':q'].includes(cmd)) return onClose();
    if (cmd === 'clear' || cmd === 'cls') return setHistory([]);
    setHistory(h => [...h, { cmd: trimmed, lines: trimmed ? runCommand(cmd, args.join(' '), entries) : [] }]);
  };

  const onKey = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      exec();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!cmdLog.length) return;
      const next = cmdIdx < 0 ? cmdLog.length - 1 : Math.max(0, cmdIdx - 1);
      setCmdIdx(next);
      setInput(cmdLog[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (cmdIdx < 0) return;
      const next = cmdIdx + 1;
      if (next >= cmdLog.length) { setCmdIdx(-1); setInput(''); }
      else { setCmdIdx(next); setInput(cmdLog[next]); }
    } else if (e.key === 'Tab' && !e.shiftKey && input) {
      // only take Tab when there is something to complete, so focus can still move
      const match = COMMANDS.find(c => c.startsWith(input.toLowerCase()) && c !== input);
      if (match) { e.preventDefault(); setInput(match + ' '); }
    } else if (e.ctrlKey && e.key === 'l') {
      e.preventDefault();
      setHistory([]);
    }
  };

  return (
    <dialog className="tm-fullscreen" ref={dialogRef} onClose={onClose} aria-label="Journal terminal">
      <div className="tm-fs-chrome">
        <div className="tm-title">Field notebook · /home/gaurav/journal</div>
        <button className="tm-close" onClick={onClose}>Close</button>
      </div>
      <div
        className="tm-body tm-body-fs"
        ref={bodyRef}
        onClick={() => { if (fine && !String(window.getSelection())) inputRef.current.focus(); }}
      >
        <div role="log">
          {history.map((h, i) => (
            <div key={i}>
              {h.cmd !== undefined && <div className="tm-line"><Prompt />{h.cmd}</div>}
              {h.lines.map((l, j) => (
                <div className={'tm-line ' + l.cls} key={j}>
                  {l.href ? <a href={l.href} target="_blank" rel="noopener">{l.v}<span className="sr-only"> (opens in new tab)</span></a> : l.v || '\u00A0'}
                </div>
              ))}
            </div>
          ))}
        </div>
        <label className="tm-input-line">
          <Prompt />
          <span className="sr-only">Command</span>
          <input
            ref={inputRef}
            className="tm-input"
            value={input}
            placeholder="help"
            onChange={e => setInput(e.target.value)}
            onKeyDown={onKey}
            spellCheck={false}
            autoCapitalize="off"
            autoComplete="off"
          />
        </label>
      </div>
    </dialog>
  );
}

const ESSAY_SOURCE = { href: 'https://github.com/GauravRatnawat/GauravRatnawat.github.io/tree/master/journal', label: 'Read the notes on GitHub' };

/* one note, readable and linkable at #essay/<slug> */
function Essay({ load, slug }) {
  const index = load.data.findIndex(e => e.slug === slug);
  const entry = load.data[index];
  const next = entry && load.data[(index + 1) % load.data.length];
  const headRef = useRef();
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); headRef.current?.focus(); }, [slug, load.status]);
  useEffect(() => {
    if (!entry) return;
    const home = document.title;
    document.title = `${entry.meta.title} · Gaurav Ratnawat`;
    return () => { document.title = home; };
  }, [entry]);

  return (
    <article className="reader wrap">
      <a className="back" href="#writing">← All writing</a>
      <LoadState load={load} what="this note" also={ESSAY_SOURCE} />
      {load.status === 'ok' && !entry && <p>No note lives at this address. Pick one from the writing list.</p>}
      {entry && (
        <>
          <h1 ref={headRef} tabIndex={-1}>{entry.meta.title}</h1>
          <p className="reader-meta">Gaurav Ratnawat, Lead Engineer · {fmtMonth(entry.meta.date)} · {(entry.meta.tags || []).join(', ')}</p>
          {entry.meta.note && <p className="reader-note">{entry.meta.note}</p>}
          {/* the file repeats its title as the first heading */}
          <div className="prose" dangerouslySetInnerHTML={{ __html: window.mdToHtml(entry.body.replace(/^\s*# .*\n/, '')) }} />
          <nav className="reader-next" aria-label="After this note">
            {next !== entry && <a href={`#essay/${next.slug}`}>Next note: {next.meta.title}</a>}
            <a href="mailto:contact@gauravratnawat.com">Reply by email</a>
            <a href="#writing">← All writing</a>
          </nav>
        </>
      )}
    </article>
  );
}

function Journal({ load }) {
  const [terminal, setTerminal] = useState(false);
  const entries = load.data;

  return (
    <section id="writing">
      <div className="wrap">
        <SectionHead title="Notes and posts." />

        <h3 className="sub-head">Notes</h3>
        <LoadState load={load} what="notes" also={ESSAY_SOURCE} />
        <div className="posts essays">
          {entries.map(e => (
            <article className="post" key={e.slug}>
              <div className="p-left">
                <div className="p-date">{fmtMonth(e.meta.date)}</div>
              </div>
              <div className="p-body">
                <h4 className="p-title"><a href={`#essay/${e.slug}`}>{e.meta.title}</a></h4>
                <p className="p-excerpt">{e.meta.excerpt}</p>
                <div className="p-tags">{(e.meta.tags || []).map(t => <span key={t}>#{t}</span>)}</div>
              </div>
              <span className="p-arrow" aria-hidden="true">→</span>
            </article>
          ))}
        </div>
        {load.status === 'ok' && (
          <button className="tm-open" onClick={() => setTerminal(true)}>
            Or browse them in a terminal
          </button>
        )}

        <Posts />
      </div>

      {terminal && <Terminal entries={entries} onClose={() => setTerminal(false)} />}
    </section>
  );
}

Object.assign(window, { Journal, Essay, loadEssays });
