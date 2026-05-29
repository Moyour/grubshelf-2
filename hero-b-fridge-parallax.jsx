// Hero B — Fridge interior parallax
// Mouse-driven 3D parallax over a fridge scene with depth layers.
const HeroFridgeParallax = () => {
  const [mouse, setMouse] = React.useState({ x: 0, y: 0 });
  const stageRef = React.useRef(null);

  const handleMove = (e) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setMouse({ x, y });
  };

  // Auto-drift when no mouse
  React.useEffect(() => {
    let raf, t = 0;
    const tick = () => {
      t += 0.008;
      setMouse(prev => {
        // Only auto-drift if mouse is at origin
        if (Math.abs(prev.x) < 0.05 && Math.abs(prev.y) < 0.05) {
          return { x: Math.sin(t) * 0.3, y: Math.cos(t * 0.7) * 0.2 };
        }
        return prev;
      });
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, []);

  // Item placement: depth (0 = back, 1 = front), x%, y%, label, expiry, color
  const items = [
    { d: 0.1, x: 22, y: 28, label: 'yogurt', exp: 'today', tone: 'bad', w: 90, h: 110, color: '#faeeda' },
    { d: 0.2, x: 70, y: 22, label: 'tomatoes', exp: '5d', tone: 'good', w: 80, h: 80, color: '#c44a2a' },
    { d: 0.4, x: 45, y: 35, label: 'milk · 2%', exp: '3d', tone: 'warn', w: 110, h: 160, color: '#fff8eb' },
    { d: 0.55, x: 15, y: 60, label: 'cilantro', exp: '2d', tone: 'warn', w: 100, h: 120, color: '#5dcaa5' },
    { d: 0.7, x: 75, y: 55, label: 'eggs', exp: '8d', tone: 'good', w: 130, h: 90, color: '#f7e6c6' },
    { d: 0.85, x: 38, y: 70, label: 'avocados', exp: '2d', tone: 'warn', w: 120, h: 100, color: '#1d9e75' },
  ];

  const tones = {
    good: { bg: 'rgba(29,158,117,0.95)', fg: '#fff' },
    warn: { bg: 'rgba(232,160,32,0.95)', fg: '#412402' },
    bad: { bg: 'rgba(163,45,45,0.95)', fg: '#fff' },
  };

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMove}
      style={{
        width: '100%', height: '100%',
        background: '#021f1a',
        position: 'relative', overflow: 'hidden',
        fontFamily: "'Outfit', sans-serif",
        perspective: '1600px',
        cursor: 'crosshair',
      }}
    >
      {/* Fridge interior gradient */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(80% 60% at 50% 30%, rgba(225,245,238,0.12), transparent 70%), radial-gradient(60% 80% at 50% 100%, rgba(15,110,86,0.3), transparent 70%)',
      }} />

      {/* Shelf line (back) */}
      <div style={{
        position: 'absolute', left: '5%', right: '5%', top: '50%',
        height: 2, background: 'linear-gradient(90deg, transparent, rgba(225,245,238,0.15), transparent)',
        transform: `translateY(${mouse.y * -8}px)`,
        transition: 'transform 0.4s ease-out',
      }} />

      {/* Headline */}
      <div style={{
        position: 'absolute', left: 56, top: 56, right: 56, zIndex: 100,
        pointerEvents: 'none',
      }}>
        <div style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 11, letterSpacing: '0.25em', textTransform: 'uppercase',
          color: '#e8a020', marginBottom: 16,
        }}>Inside your fridge · right now</div>
        <h1 style={{
          fontSize: 52, fontWeight: 700, lineHeight: 1.0, letterSpacing: '-0.03em',
          color: '#e1f5ee', maxWidth: 460,
        }}>
          Your fridge has<br />
          <span style={{ color: 'rgba(225,245,238,0.5)' }}>opinions.</span><br />
          <span style={{ color: '#e8a020' }}>We write them down.</span>
        </h1>
      </div>

      {/* Items */}
      {items.map((item, i) => {
        const depthPower = item.d; // 0 back → 1 front
        const moveStrength = -30 + depthPower * 60; // back items move opposite
        const tx = mouse.x * moveStrength;
        const ty = mouse.y * moveStrength * 0.7;
        const blur = (1 - depthPower) * 1.5;
        const scale = 0.7 + depthPower * 0.5;
        return (
          <div key={i} style={{
            position: 'absolute',
            left: `${item.x}%`, top: `${item.y}%`,
            transform: `translate(-50%, -50%) translate(${tx}px, ${ty}px) scale(${scale})`,
            transition: 'transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
            filter: `blur(${blur}px) brightness(${0.7 + depthPower * 0.4})`,
            zIndex: Math.round(depthPower * 50),
          }}>
            {/* Faux item */}
            <div style={{
              width: item.w, height: item.h,
              background: `radial-gradient(circle at 30% 30%, ${item.color}, ${item.color}aa)`,
              borderRadius: item.label === 'eggs' ? 18 : item.label === 'milk · 2%' ? 8 : '50%',
              boxShadow: `0 ${10 + depthPower * 30}px ${30 + depthPower * 40}px -10px rgba(0,0,0,0.7)`,
              position: 'relative',
            }}>
              {/* Highlight */}
              <div style={{
                position: 'absolute', top: '15%', left: '20%',
                width: '30%', height: '25%',
                background: 'rgba(255,255,255,0.3)', borderRadius: '50%',
                filter: 'blur(8px)',
              }} />
            </div>

            {/* Expiry label */}
            <div style={{
              position: 'absolute', top: '100%', left: '50%',
              transform: 'translate(-50%, 4px)',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
              whiteSpace: 'nowrap',
            }}>
              <span style={{
                fontFamily: "'Patrick Hand', cursive",
                fontSize: 16 + depthPower * 4,
                color: '#fff8eb',
                textShadow: '0 2px 6px rgba(0,0,0,0.6)',
              }}>{item.label}</span>
              <span style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: 10, letterSpacing: '0.15em', textTransform: 'uppercase',
                background: tones[item.tone].bg,
                color: tones[item.tone].fg,
                padding: '3px 8px', borderRadius: 999,
                fontWeight: 600,
                boxShadow: '0 4px 8px rgba(0,0,0,0.3)',
              }}>{item.exp}</span>
            </div>
          </div>
        );
      })}

      {/* Vignette */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.5) 100%)',
      }} />

      <div style={{
        position: 'absolute', bottom: 24, left: 56,
        fontFamily: "'IBM Plex Mono', monospace",
        fontSize: 10, letterSpacing: '0.2em', textTransform: 'uppercase',
        color: 'rgba(225,245,238,0.4)',
      }}>
        B · fridge parallax · move your cursor
      </div>
    </div>
  );
};

window.HeroFridgeParallax = HeroFridgeParallax;
