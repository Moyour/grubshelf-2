// Testimonials — paper scrap aesthetic on cream
const TestimonialsSection = () => {
  const quotes = [
  {
    text: "Genuinely stopped buying double of everything. The 'have it' indicator at the store is the killer feature.",
    name: "Priya S.",
    role: "Early access · 4 months",
    rotation: -2
  },
  {
    text: "I used to throw out a sad bag of cilantro every two weeks. Now the recipe finds me before the cilantro does.",
    name: "Marcus T.",
    role: "Early access · 6 months",
    rotation: 1.5
  },
  {
    text: "My partner and I stopped having the 'did you get milk' fight. That alone is worth it.",
    name: "Lena & Sam",
    role: "Early access · 3 months",
    rotation: -1
  },
  {
    text: "It's the first app where I actually do the thing the app wants me to do. The notifications feel useful, not pushy.",
    name: "Devon R.",
    role: "Early access · 2 months",
    rotation: 2.5
  }];


  return (
    <section style={{
      background: '#faeeda',
      padding: '96px clamp(24px, 5vw, 80px)',
      position: 'relative', overflow: 'hidden'
    }}>
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        opacity: 0.06, mixBlendMode: 'multiply', pointerEvents: 'none'
      }} />

      <div style={{ maxWidth: 1240, margin: '0 auto', position: 'relative' }}>
        <div style={{ marginBottom: 48, textAlign: 'center' }}>
          <div style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 11, letterSpacing: '0.28em', textTransform: 'uppercase',
            color: '#ba7517', marginBottom: 20
          }}>
</div>
          <h2 style={{ fontFamily: "'Outfit', sans-serif",
              fontSize: 52, fontWeight: 700, lineHeight: 1.05, letterSpacing: '-0.03em',
              color: '#04342c', margin: 0, maxWidth: 680, marginLeft: 'auto', marginRight: 'auto'
            }}>
            Notes from the<br />
            <span style={{ color: 'rgba(4,52,44,0.5)' }}>waiting list.</span>
          </h2>
        </div>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 32
        }}>
          {quotes.map((q, i) =>
          <Quote key={i} {...q} index={i} />
          )}
        </div>
      </div>
    </section>);

};

const Quote = ({ text, name, role, rotation, index }) => {
  const ref = React.useRef(null);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setVisible(true);
    }, { threshold: 0.2 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} style={{
      background: '#fff8eb',
      padding: '40px 36px',
      boxShadow: '0 24px 40px -12px rgba(4,52,44,0.15), 0 8px 16px rgba(4,52,44,0.08)',
      transform: visible ? `rotate(${rotation}deg) translateY(0)` : `rotate(${rotation}deg) translateY(30px)`,
      opacity: visible ? 1 : 0,
      transition: `all 0.95s cubic-bezier(0.22, 1, 0.36, 1) ${index * 0.1}s`,
      backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 31px, rgba(4,52,44,0.05) 31px, rgba(4,52,44,0.05) 32px)',
      position: 'relative'
    }}>
      {/* Tape */}
      <div style={{
        position: 'absolute', top: -10, left: '50%',
        transform: 'translateX(-50%) rotate(-3deg)',
        width: 70, height: 22,
        background: 'rgba(232,160,32,0.4)'
      }} />
      <div style={{
        fontFamily: "'Patrick Hand', cursive",
        fontSize: 24, lineHeight: 1.5, color: '#1a1a18',
        marginBottom: 24
      }}>"{text}"</div>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 12,
        paddingTop: 16, borderTop: '1px solid rgba(4,52,44,0.1)'
      }}>
        <div style={{
          width: 36, height: 36, borderRadius: '50%',
          background: '#04342c',
          color: '#e1f5ee',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 14
        }}>{name.charAt(0)}</div>
        <div>
          <div style={{
            fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: 14,
            color: '#04342c', letterSpacing: '-0.01em'
          }}>{name}</div>
          <div style={{
            fontFamily: "'IBM Plex Mono', monospace", fontSize: 10,
            letterSpacing: '0.15em', textTransform: 'uppercase',
            color: '#5f5e5a', marginTop: 2
          }}>{role}</div>
        </div>
      </div>
    </div>);

};

window.TestimonialsSection = TestimonialsSection;