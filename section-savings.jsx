// Savings stat block — dark teal, big numbers
const SavingsSection = () => {
  const ref = React.useRef(null);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setVisible(true);
    }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const stats = [
  { value: '58', label: 'avg saved per month', sub: 'on groceries you would have over-bought' },
  { value: '34%', label: 'less food binned', sub: 'after the first 3 weeks of tracking' },
  { value: '8 min', label: 'shopping time saved', sub: 'per run, sorted-by-aisle list' }];


  return (
    <section ref={ref} style={{
      background: '#021f1a', color: '#e1f5ee',
      padding: '96px clamp(24px, 5vw, 80px)',
      position: 'relative', overflow: 'hidden'
    }}>
      <div style={{ maxWidth: 1240, margin: '0 auto', position: 'relative' }}>
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <div style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 11, letterSpacing: '0.28em', textTransform: 'uppercase',
            color: '#e8a020', marginBottom: 20
          }}>
</div>
          <h2 style={{ fontFamily: "'Outfit', sans-serif",
            fontSize: 56, fontWeight: 700, lineHeight: 1.05, letterSpacing: '-0.035em',
            color: '#e1f5ee', margin: 0, maxWidth: 720, marginLeft: 'auto', marginRight: 'auto'
          }}>
            The math we don't<br />
            <span style={{ color: '#e8a020' }}>do in our heads.</span>
          </h2>
          <p style={{
            fontSize: 17, lineHeight: 1.6, color: 'rgba(225,245,238,0.65)',
            marginTop: 24, maxWidth: 540, marginLeft: 'auto', marginRight: 'auto'
          }}>
            From 1,200 early access users tracked over 90 days. Your kitchen will look slightly different — but not by much.
          </p>
        </div>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 4,
          background: 'rgba(225,245,238,0.08)',
          borderRadius: 24, overflow: 'hidden',
          border: '1px solid rgba(225,245,238,0.08)'
        }}>
          {stats.map((stat, i) =>
          <div key={i} style={{
            background: '#04342c',
            padding: '60px 40px',
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(20px)',
            transition: `all 0.9s cubic-bezier(0.22, 1, 0.36, 1) ${i * 0.15}s`
          }}>
              <div style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: 88, fontWeight: 700, lineHeight: 1, letterSpacing: '-0.04em',
              color: '#e8a020', marginBottom: 20
            }}>{stat.value}</div>
              <div style={{
              fontFamily: "'Outfit', sans-serif", fontWeight: 600,
              fontSize: 18, color: '#e1f5ee', marginBottom: 8,
              letterSpacing: '-0.01em'
            }}>{stat.label}</div>
              <div style={{
              fontSize: 14, lineHeight: 1.5,
              color: 'rgba(225,245,238,0.55)'
            }}>{stat.sub}</div>
            </div>
          )}
        </div>

        {/* Disclaimer */}
        <div style={{
          marginTop: 32, textAlign: 'center',
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase',
          color: 'rgba(225,245,238,0.35)'
        }}>

        </div>
      </div>
    </section>);

};

window.SavingsSection = SavingsSection;