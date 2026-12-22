/* Short posts from LinkedIn, rendered inside the Writing section */
// Own posts worth reading first; everything else sits behind "show all".
const PINNED_POSTS = ['li-009', 'li-010', 'li-011', 'li-014', 'li-001'];
const PAGE_SIZE = 15;

// kept in the data file, hidden here: old job ads, sign up links and one line notes
const HIDDEN_POSTS = ['li-034', 'li-036', 'li-037', 'li-042', 'li-045', 'li-046'];

/* stored excerpts can stop mid word */
const tidy = (excerpt) => excerpt.replace(/\s+\S*\.\.\.$/, '…');

const loadPosts = () => getOk('posts/posts.json')
  .then(r => r.json())
  .then(posts => posts.filter(p => !HIDDEN_POSTS.includes(p.id)));

/* LinkedIn bodies often repeat the title as their first line */
function postHtml(p) {
  const squash = (s) => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
  const [first, ...rest] = p.body.split('\n');
  const repeats = squash(first) && squash(p.title).startsWith(squash(first));
  return window.mdToHtml((repeats ? rest : [first, ...rest]).join('\n'));
}

function Post({ p, open, onToggle }) {
  // skip tag chips for hashtags the reader can already see in the text
  const seen = new Set((((open ? p.body : p.excerpt) + ' ' + (p.title || '')).match(/#[\w-]+/g) || []).map(h => h.slice(1).toLowerCase()));
  const tags = (p.tags || []).filter(t => !seen.has(t.toLowerCase()));
  return (
    <article className={'post' + (open ? ' open' : '')}>
      <div className="p-left">
        <div className="p-date">{fmtMonth(p.date)}</div>
      </div>
      <div className="p-body">
        <h4 className="p-title">
          <button aria-expanded={open} onClick={onToggle}>{p.title}<span className="chevron" aria-hidden="true" /></button>
        </h4>
        {!open && <p className="p-excerpt">{tidy(p.excerpt)}</p>}
        {tags.length ? <div className="p-tags">{tags.map(t => <span key={t}>#{t}</span>)}</div> : null}
        {open && (
          <div className="p-full">
            <div className="prose" dangerouslySetInnerHTML={{ __html: postHtml(p) }} />
            {p.url && <a className="p-link" href={p.url} target="_blank" rel="noopener">Read on LinkedIn<span className="sr-only"> (opens in new tab)</span></a>}
          </div>
        )}
      </div>
    </article>
  );
}

function Posts() {
  const load = useLoad(loadPosts);
  const posts = load.data;
  const [showAll, setShowAll] = useState(false);
  const [active, setActive] = useState(null);
  const [q, setQ] = useState('');
  const [year, setYear] = useState('all');
  const [limit, setLimit] = useState(PAGE_SIZE);
  const topRef = useRef();
  const searchRef = useRef();
  const listRef = useRef();

  const byYear = useMemo(() => {
    const m = {};
    posts.forEach(p => {
      const y = (p.date || '').slice(0, 4);
      m[y] = (m[y] || 0) + 1;
    });
    return m;
  }, [posts]);
  const years = Object.keys(byYear).sort().reverse();

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return posts.filter(p => {
      if (year !== 'all' && !(p.date || '').startsWith(year)) return false;
      return !needle || (p.title + ' ' + p.body).toLowerCase().includes(needle);
    });
  }, [posts, q, year]);

  const pinned = posts.filter(p => PINNED_POSTS.includes(p.id));
  const visible = showAll ? filtered.slice(0, limit) : pinned;
  const reset = () => { setQ(''); setYear('all'); setLimit(PAGE_SIZE); };

  // on touch, focusing the search box would raise the keyboard over the results
  const focusSearch = () => (window.matchMedia('(pointer: fine)').matches ? searchRef : topRef).current.focus({ preventScroll: true });

  // showing or hiding the archive changes the height above the button, so go back to the top of the list
  const toggleAll = () => {
    reset();
    ReactDOM.flushSync(() => setShowAll(s => !s));
    topRef.current.scrollIntoView();
    if (showAll) topRef.current.focus({ preventScroll: true });
    else focusSearch();
  };

  // the button can vanish after the last page, so move focus to the first post it added
  const loadMore = () => {
    const first = visible.length;
    ReactDOM.flushSync(() => setLimit(l => l + 20));
    listRef.current.querySelectorAll('.p-title button')[first]?.focus();
  };

  // keep the clicked title under the pointer when another post above it closes
  const toggle = (id, button) => {
    const before = button.getBoundingClientRect().top;
    ReactDOM.flushSync(() => setActive(active === id ? null : id));
    window.scrollBy({ top: button.getBoundingClientRect().top - before, behavior: 'instant' });
  };

  return (
    <div className="short-posts">
      <h3 className="sub-head" ref={topRef} tabIndex={-1}>{showAll ? 'All posts from LinkedIn' : 'Selected posts from LinkedIn'}</h3>
      <LoadState load={load} what="posts" also={{ href: 'https://www.linkedin.com/in/ratnawatgaurav/recent-activity/all/', label: 'Read posts on LinkedIn' }} />

      {showAll && <div className="signals-controls">
        <label className="sc-search">
          <span>Search</span>
          <input ref={searchRef} type="search" value={q} onChange={e => { setQ(e.target.value); setLimit(PAGE_SIZE); }} />
        </label>
        <label className="sc-year">
          <span>Year</span>
          <select value={year} onChange={e => { setYear(e.target.value); setLimit(PAGE_SIZE); }}>
            <option value="all">All years ({posts.length})</option>
            {years.map(y => <option key={y} value={y}>{y} ({byYear[y]})</option>)}
          </select>
        </label>
        <span className="sc-count" role="status">{filtered.length} of {posts.length} posts</span>
      </div>}

      <div className="posts" ref={listRef}>
        {visible.map(p => (
          <Post key={p.id} p={p} open={active === p.id} onToggle={e => toggle(p.id, e.currentTarget)} />
        ))}
      </div>

      {showAll && load.status === 'ok' && filtered.length === 0 && (
        <div className="load-state">
          <span>No posts match {q ? `“${q}”` : 'this filter'}{year !== 'all' ? ` in ${year}` : ''}.</span>
          <button className="btn-line" onClick={() => { reset(); focusSearch(); }}>Clear filters</button>
        </div>
      )}

      <div className="posts-actions">
        {showAll && filtered.length > limit && (
          <button className="posts-more" onClick={loadMore}>
            Load more ({filtered.length - limit} left)
          </button>
        )}
        {posts.length > pinned.length && (
          <button
            className="posts-more"
            aria-expanded={showAll}
            onClick={toggleAll}
          >
            {showAll ? 'Show fewer' : `Show all ${posts.length} posts`}
          </button>
        )}
      </div>

      {load.status === 'ok' && posts.length > 0 && (
        <p className="posts-note">From a LinkedIn data export. Latest post {fmtMonth(posts[0].date)}.</p>
      )}
    </div>
  );
}

Object.assign(window, { Posts });
