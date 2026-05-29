// Hero C — Self-writing list that folds into a phone
// SVG path-stroke animation for the handwriting, then paper-fold transform.
const HeroSelfWritingList = () => {
  const [phase, setPhase] = React.useState(0); // 0 writing, 1 folding, 2 phone

  React.useEffect(() => {
    let timers = [];
    const cycle = () => {
      setPhase(0);
      timers.push(setTimeout(() => setPhase(1), 5500));
      timers.push(setTimeout(() => setPhase(2), 7200));
      timers.push(setTimeout(cycle, 10500));
    };
    cycle();
    return () => timers.forEach(clearTimeout);
  }, []);

  const items = ['eggs', 'oat milk', 'spinach', 'tomatoes', 'cilantro!!'];

  return (
    <div style={{
      width: '100%', height: '100%',
      background: 'linear-gradient(180deg, #faeeda 0%, #f7e6c6 100%)',
      position: 'relative', overflow: 'hidden',
      fontFamily: "'Outfit', sans-serif",
    }}>
      {/* Texture */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        opacity: 0.08, mixBlendMode: 'multiply', pointerEvents: 'none',
      }} />

      {/* Headline */}
      <div style={{
        position: 'absolute', left: 56, top: 56, right: 56, zIndex: 5,
        pointerEvents: 'none',
      }}>
        <div style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 11, letterSpacing: '0.25em', textTransform: 'uppercase',
          color: '#ba7517', marginBottom: 16,
        }}>The signature move · grubshelf</div>
        <h1 style={{
          fontSize: 52, fontWeight: 700, lineHeight: 1.0, letterSpacing: '-0.03em',
          color: '#04342c', maxWidth: 460,
        }}>
          Write it down.<br />
          <span style={{ color: 'rgba(4,52,44,0.5)' }}>Take it with you.</span><br />
          <span style={{ color: '#ba7517' }}>That's the whole idea.</span>
        </h1>
      </div>

      {/* Stage */}
      <div style={{
        position: 'absolute', right: '8%', top: '50%',
        transform: 'translateY(-50%)',
        perspective: '1200px',
      }}>
        {/* Paper */}
        <div style={{
          width: 320, height: 420,
          background: '#fff8eb',
          borderRadius: 6,
          boxShadow: '0 30px 60px -15px rgba(4,52,44,0.25), 0 8px 16px rgba(4,52,44,0.1)',
          padding: '40px 36px',
          position: 'relative',
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 39px, rgba(4,52,44,0.08) 39px, rgba(4,52,44,0.08) 40px)',
          transform: phase === 0
            ? 'rotate(-2deg)'
            : phase === 1
            ? 'rotate(-2deg) rotateY(-30deg) scale(0.9)'
            : 'rotate(20deg) rotateY(-90deg) scale(0)',
          opacity: phase >= 2 ? 0 : 1,
          transformStyle: 'preserve-3d',
          transformOrigin: 'right center',
          transition: 'all 1.4s cubic-bezier(0.55, 0, 0.1, 1)',
        }}>
          {/* Margin line */}
          <div style={{
            position: 'absolute', left: 50, top: 20, bottom: 20,
            width: 1, background: 'rgba(163,45,45,0.3)',
          }} />
          {/* Header */}
          <div style={{
            position: 'absolute', top: 14, left: 36, right: 36,
            fontFamily: "'Patrick Hand', cursive",
            fontSize: 14, color: 'rgba(4,52,44,0.5)',
            textAlign: 'right',
            opacity: phase === 0 ? 1 : 0.5,
          }}>tuesday · grocery run</div>

          {/* Items - typed in sequence */}
          <div style={{
            paddingTop: 32, paddingLeft: 22,
            fontFamily: "'Patrick Hand', cursive",
            fontSize: 26, lineHeight: '40px', color: '#1a1a18',
          }}>
            {items.map((item, i) => (
              <Item key={i} text={item} delay={i * 0.95} index={i} />
            ))}
          </div>
        </div>

        {/* Phone (appears after fold) */}
        <div style={{
          position: 'absolute',
          left: '50%', top: '50%',
          width: 220, height: 440,
          background: '#1a1a18',
          borderRadius: 32,
          border: '5px solid #2a2a28',
          padding: 16,
          transform: phase >= 2
            ? 'translate(-50%, -50%) scale(1) rotate(0deg)'
            : 'translate(-50%, -50%) scale(0.4) rotate(-15deg)',
          opacity: phase >= 2 ? 1 : 0,
          transition: 'all 1.0s cubic-bezier(0.22, 1, 0.36, 1) 0.2s',
          boxShadow: '0 40px 80px -20px rgba(4,52,44,0.5), 0 12px 24px rgba(4,52,44,0.2)',
          overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute', top: 10, left: '50%', transform: 'translateX(-50%)',
            width: 80, height: 22, background: '#000', borderRadius: 12,
          }} />
          <div style={{
            background: '#faeeda',
            width: '100%', height: '100%', borderRadius: 22,
            padding: '38px 16px 16px',
            display: 'flex', flexDirection: 'column', gap: 6,
          }}>
            <div style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase',
              color: '#5f5e5a', marginBottom: 4, paddingLeft: 4,
            }}>Tuesday's run</div>
            {items.map((item, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '6px 8px',
                background: '#fff8eb', borderRadius: 8,
                border: '1px solid #e8d8b8',
                opacity: phase >= 2 ? 1 : 0,
                transform: phase >= 2 ? 'translateX(0)' : 'translateX(-12px)',
                transition: `all 0.4s cubic-bezier(0.22, 1, 0.36, 1) ${0.6 + i * 0.08}s`,
              }}>
                <div style={{
                  width: 14, height: 14, border: '1.5px solid #d3c5a3', borderRadius: 4,
                }} />
                <span style={{
                  fontFamily: "'Patrick Hand', cursive",
                  fontSize: 16, color: '#1a1a18',
                }}>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Pen (when writing) */}
        <PenCursor phase={phase} />
      </div>

      <div style={{
        position: 'absolute', bottom: 24, left: 56,
        fontFamily: "'IBM Plex Mono', monospace",
        fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase',
        color: 'rgba(4,52,44,0.4)',
      }}>
        C · self-writing list · {['writing', 'folding', 'phone'][phase]}
      </div>
    </div>
  );
};

const Item = ({ text, delay, index }) => {
  const [visibleChars, setVisibleChars] = React.useState(0);

  React.useEffect(() => {
    setVisibleChars(0);
    const start = setTimeout(() => {
      let i = 0;
      const interval = setInterval(() => {
        i++;
        setVisibleChars(i);
        if (i >= text.length) clearInterval(interval);
      }, 40);
      return () => clearInterval(interval);
    }, delay * 1000);
    return () => clearTimeout(start);
  }, [text, delay]);

  return (
    <div style={{ minHeight: 40, position: 'relative' }}>
      <span>{text.slice(0, visibleChars)}</span>
      {visibleChars > 0 && visibleChars < text.length && (
        <span style={{
          display: 'inline-block', width: 2, height: 22,
          background: '#1a1a18', verticalAlign: 'middle',
          animation: 'blink 0.7s steps(2) infinite',
          marginLeft: 1,
        }} />
      )}
    </div>
  );
};

const PenCursor = ({ phase }) => {
  // Track current writing position via simple time-based approximation
  const [pos, setPos] = React.useState({ x: 60, y: 80 });

  React.useEffect(() => {
    if (phase !== 0) return;
    let raf, t = 0;
    const tick = () => {
      t += 0.016;
      // Move down through items roughly
      const itemIdx = Math.min(4, Math.floor(t / 0.95));
      const itemProgress = (t / 0.95) % 1;
      setPos({
        x: 60 + itemProgress * 140 + Math.sin(t * 12) * 2,
        y: 80 + itemIdx * 40 + Math.cos(t * 18) * 1,
      });
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, [phase]);

  if (phase !== 0) return null;
  return (
    <div style={{
      position: 'absolute', left: pos.x, top: pos.y,
      pointerEvents: 'none', zIndex: 10,
      transition: 'opacity 0.3s',
      transformOrigin: 'top left',
      transform: 'rotate(35deg)',
    }}>
      {/* Pen */}
      <div style={{
        width: 4, height: 80,
        background: 'linear-gradient(180deg, #04342c 0%, #021f1a 70%, #e8a020 70%, #ba7517 100%)',
        borderRadius: '2px 2px 0 0',
        boxShadow: '2px 4px 8px rgba(0,0,0,0.2)',
      }} />
      <div style={{
        width: 4, height: 8,
        background: '#1a1a18',
        clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
      }} />
    </div>
  );
};

// Inject blink keyframe
if (typeof document !== 'undefined' && !document.getElementById('hero-c-style')) {
  const s = document.createElement('style');
  s.id = 'hero-c-style';
  s.textContent = '@keyframes blink { 0%, 50% { opacity: 1; } 51%, 100% { opacity: 0; } }';
  document.head.appendChild(s);
}

window.HeroSelfWritingList = HeroSelfWritingList;
