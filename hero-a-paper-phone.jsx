// Hero A — Paper → Phone in 3D
// CSS 3D transforms (2.5D approach), no Three.js. Loops every 9 seconds.
const HeroPaperPhone = () => {
  const [phase, setPhase] = React.useState(0); // 0 idle, 1 lift, 2 dissolve, 3 phone

  React.useEffect(() => {
    let timers = [];
    const cycle = () => {
      setPhase(0);
      timers.push(setTimeout(() => setPhase(1), 1200));
      timers.push(setTimeout(() => setPhase(2), 3400));
      timers.push(setTimeout(() => setPhase(3), 5400));
      timers.push(setTimeout(cycle, 9000));
    };
    cycle();
    return () => timers.forEach(clearTimeout);
  }, []);

  const items = ['eggs', 'oat milk', 'spinach', 'tomatoes', 'cilantro'];

  return (
    <div style={{
      width: '100%', height: '100%',
      background: 'linear-gradient(135deg, #04342c 0%, #021f1a 100%)',
      position: 'relative', overflow: 'hidden',
      fontFamily: "'Outfit', sans-serif",
      perspective: '1400px',
    }}>
      {/* Ambient glow */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(60% 60% at 70% 50%, rgba(232,160,32,0.18), transparent 60%), radial-gradient(50% 50% at 25% 30%, rgba(29,158,117,0.15), transparent 60%)',
        pointerEvents: 'none',
      }} />

      {/* Headline (static) */}
      <div style={{
        position: 'absolute', left: 56, top: 56, right: 56,
        zIndex: 5,
      }}>
        <div style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 11, letterSpacing: '0.25em', textTransform: 'uppercase',
          color: '#e8a020', marginBottom: 16,
        }}>The fix · grubshelf</div>
        <h1 style={{
          fontSize: 56, fontWeight: 700, lineHeight: 1.0, letterSpacing: '-0.03em',
          color: '#e1f5ee', maxWidth: 480,
        }}>
          The list on the fridge<br />
          <span style={{ color: 'rgba(225,245,238,0.5)' }}>follows you</span><br />
          <span style={{ color: '#e8a020' }}>to the store.</span>
        </h1>
      </div>

      {/* Stage */}
      <div style={{
        position: 'absolute', right: 0, top: 0, width: '55%', height: '100%',
        transformStyle: 'preserve-3d',
      }}>
        {/* Fridge magnet (subtle hint of fridge) */}
        <div style={{
          position: 'absolute', right: 80, top: 90,
          width: 22, height: 22, borderRadius: '50%',
          background: 'radial-gradient(circle at 35% 35%, #e8a020, #ba7517)',
          boxShadow: '0 4px 12px rgba(0,0,0,0.4)',
          opacity: phase >= 1 ? 0.4 : 1,
          transition: 'opacity 0.6s',
          zIndex: 3,
        }} />

        {/* Paper note */}
        <div style={{
          position: 'absolute',
          right: phase >= 3 ? '50%' : 60,
          top: phase === 0 ? 110 : phase === 1 ? 60 : 80,
          width: 240, height: 320,
          background: '#fff8eb',
          borderRadius: 4,
          padding: '32px 28px',
          boxShadow: phase >= 1
            ? '0 60px 80px -20px rgba(0,0,0,0.6), 0 20px 40px rgba(0,0,0,0.3)'
            : '0 12px 24px rgba(0,0,0,0.3), 0 4px 8px rgba(0,0,0,0.2)',
          transformOrigin: 'center center',
          transform: phase === 0
            ? 'rotate(-3deg) translateZ(0)'
            : phase === 1
            ? 'rotate(-8deg) translateZ(120px) rotateX(15deg) rotateY(-12deg)'
            : phase === 2
            ? 'rotate(-12deg) translateZ(80px) rotateX(25deg) rotateY(-18deg) scale(0.95)'
            : 'rotate(0deg) translateZ(0) translateX(50%) scale(0.3) translateY(80px)',
          opacity: phase >= 3 ? 0 : 1,
          transition: 'all 1.4s cubic-bezier(0.22, 1, 0.36, 1)',
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 35px, rgba(4,52,44,0.08) 35px, rgba(4,52,44,0.08) 36px)',
        }}>
          <div style={{
            position: 'absolute', left: 36, top: 0, bottom: 0,
            width: 1, background: 'rgba(163,45,45,0.25)',
          }} />
          <div style={{
            fontFamily: "'Patrick Hand', cursive",
            fontSize: 22, lineHeight: '36px', color: '#1a1a18',
            paddingLeft: 18,
          }}>
            {items.map((item, i) => (
              <div key={i} style={{
                opacity: phase >= 2 ? 0 : 1,
                transform: phase >= 2 ? `translateX(${20 + i * 8}px) translateY(-${10 + i * 4}px)` : 'none',
                transition: `all 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${i * 0.08}s`,
              }}>{item}</div>
            ))}
          </div>
          {/* Tape */}
          <div style={{
            position: 'absolute', top: -8, left: '50%', transform: 'translateX(-50%) rotate(-2deg)',
            width: 60, height: 20, background: 'rgba(232,160,32,0.5)',
            opacity: phase >= 1 ? 0 : 1,
            transition: 'opacity 0.4s',
          }} />
        </div>

        {/* Floating items (during dissolve) */}
        {items.map((item, i) => {
          const angle = (i / items.length) * Math.PI - Math.PI / 2;
          const radius = 200;
          const tx = Math.cos(angle) * radius;
          const ty = Math.sin(angle) * radius * 0.6;
          return (
            <div key={i} style={{
              position: 'absolute',
              right: '50%', top: '50%',
              fontFamily: "'Patrick Hand', cursive",
              fontSize: 22, color: '#fff8eb',
              transform: phase === 2
                ? `translate(${tx + 100}px, ${ty}px) rotate(${(i - 2) * 8}deg) scale(1.1)`
                : phase === 3
                ? 'translate(50px, 100px) rotate(0deg) scale(0.7)'
                : 'translate(50px, 0) scale(0.8)',
              opacity: phase === 2 ? 1 : phase === 3 ? 0 : 0,
              transition: `all 1.6s cubic-bezier(0.22, 1, 0.36, 1) ${i * 0.06}s`,
              textShadow: '0 4px 12px rgba(0,0,0,0.4)',
              zIndex: 4,
              whiteSpace: 'nowrap',
            }}>{item}</div>
          );
        })}

        {/* Phone */}
        <div style={{
          position: 'absolute',
          right: '20%', top: '50%',
          width: 240, height: 480,
          background: '#1a1a18',
          borderRadius: 36,
          border: '6px solid #2a2a28',
          boxShadow: phase >= 3
            ? '0 60px 100px -20px rgba(0,0,0,0.7), 0 20px 40px rgba(0,0,0,0.4), 0 0 0 1px rgba(232,160,32,0.2)'
            : 'none',
          transform: phase >= 3
            ? 'translate(50%, -50%) translateY(0) scale(1)'
            : 'translate(50%, -50%) translateY(60px) scale(0.85)',
          opacity: phase >= 3 ? 1 : 0,
          transition: 'all 1.2s cubic-bezier(0.22, 1, 0.36, 1)',
          overflow: 'hidden',
          padding: 20,
          zIndex: 5,
        }}>
          {/* Notch */}
          <div style={{
            position: 'absolute', top: 12, left: '50%', transform: 'translateX(-50%)',
            width: 90, height: 24, background: '#000', borderRadius: 14,
          }} />
          {/* Screen */}
          <div style={{
            background: '#faeeda',
            width: '100%', height: '100%',
            borderRadius: 22,
            padding: '40px 18px 18px',
            display: 'flex', flexDirection: 'column', gap: 8,
          }}>
            <div style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase',
              color: '#5f5e5a', marginBottom: 4,
            }}>Today's run · 0/5</div>
            {items.map((item, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '6px 8px',
                background: '#fff8eb',
                borderRadius: 8,
                border: '1px solid #e8d8b8',
                opacity: phase >= 3 ? 1 : 0,
                transform: phase >= 3 ? 'translateX(0)' : 'translateX(-12px)',
                transition: `all 0.5s cubic-bezier(0.22, 1, 0.36, 1) ${0.4 + i * 0.1}s`,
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
      </div>

      {/* Phase indicator */}
      <div style={{
        position: 'absolute', bottom: 24, left: 56,
        fontFamily: "'IBM Plex Mono', monospace",
        fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase',
        color: 'rgba(225,245,238,0.4)',
      }}>
        A · paper → phone · {['idle', 'lift', 'dissolve', 'land'][phase]}
      </div>
    </div>
  );
};

window.HeroPaperPhone = HeroPaperPhone;
