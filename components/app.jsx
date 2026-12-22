const essaySlug = () => {
  if (!location.hash.startsWith('#essay/')) return null;
  const raw = location.hash.slice(7);
  try { return decodeURIComponent(raw); } catch { return raw; } // a mangled link shows "no note", not a blank page
};

/* scroll to a section and stay on it while content above is still arriving */
function pinTo(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const observer = new ResizeObserver(() => el.scrollIntoView({ behavior: 'instant' }));
  const release = () => observer.disconnect();
  observer.observe(document.body);
  const timer = setTimeout(release, 2000);
  ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(e => window.addEventListener(e, release, { once: true }));
  return () => { release(); clearTimeout(timer); };
}

function App() {
  const [active, setActive] = useState('hero');
  const [slug, setSlug] = useState(essaySlug);
  const essays = useLoad(loadEssays);
  const spots = useRef(new Map()); // page hash -> where reader was when note opened from it
  const lastSpot = useRef(null); // spot behind the last note opened by a click
  const picked = useRef(null); // hash link just clicked
  const movedBy = useRef(null); // link behind the last hash change, null for Back and Forward

  // notes live in the hash, so Back closes them and links can be shared
  useEffect(() => {
    const onHash = (event) => {
      const next = essaySlug();
      const clicked = picked.current;
      picked.current = null;
      movedBy.current = clicked;
      setSlug(prev => {
        if (next && !prev) {
          const spot = { y: window.scrollY, slug: next };
          spots.current.set(new URL(event.oldURL).hash, spot);
          if (clicked) lastSpot.current = spot;
        }
        return next;
      });
    };
    const onClick = (event) => {
      const href = event.target.closest('a[href^="#"]')?.getAttribute('href');
      if (href === '#main' || event.metaKey || event.ctrlKey || event.shiftKey) return;
      picked.current = href || null;
    };
    window.addEventListener('hashchange', onHash);
    document.addEventListener('click', onClick, true);
    return () => {
      window.removeEventListener('hashchange', onHash);
      document.removeEventListener('click', onClick, true);
    };
  }, []);

  // leaving a note: Back and "All writing" restore the spot, section links go where they say
  useEffect(() => {
    if (slug) return;
    const by = movedBy.current;
    const from = by === null ? spots.current.get(location.hash)
      : by === '#writing' ? lastSpot.current
      : null;
    if (from) {
      window.scrollTo({ top: from.y, behavior: 'instant' });
      document.querySelector(`a[href="#essay/${from.slug}"]`)?.focus({ preventScroll: true });
      return;
    }
    const id = location.hash.slice(1);
    if (id) return pinTo(id);
  }, [slug]);

  useEffect(() => {
    // the last section may never reach the observer band, so the page end counts as Contact
    const atEnd = () => window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) setActive(atEnd() ? 'contact' : e.target.id); });
    }, { rootMargin: '-40% 0px -50% 0px' });
    ['hero', ...NAV_SECTIONS.map(s => s.id)].forEach(id => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    const onScroll = () => { if (atEnd()) setActive('contact'); };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { obs.disconnect(); window.removeEventListener('scroll', onScroll); };
  }, []);

  return (
    <>
      <a className="skip" href="#main" onClick={e => { e.preventDefault(); document.getElementById('main').focus(); }}>Skip to content</a>
      <div className="grain" />
      <Nav active={slug ? 'writing' : active} />
      <main id="main" tabIndex={-1}>
        {slug && <Essay load={essays} slug={slug} />}
        <div hidden={!!slug}>
          <Hero />
          <Cases />
          <Work />
          <About />
          <Projects />
          <Journal load={essays} />
          <Skills />
          <Contact />
        </div>
      </main>
      <Footer />
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
