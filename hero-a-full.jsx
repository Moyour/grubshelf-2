// Hero A — fully fleshed: paper → phone, scroll-driven cinematic
// Five phases, scroll-tied. Hero is sticky for 2 viewport heights so the scene plays.

const HeroAFull = () => {
  const sectionRef = React.useRef(null);
  const [progress, setProgress] = React.useState(0); // 0 → 1 across the sticky region

  React.useEffect(() => {
    const onScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const scrolled = -rect.top;
      const p = Math.max(0, Math.min(1, scrolled / total));
      setProgress(p);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Phase mapping
  // 0.00–0.15 idle (paper + headline reveal on load, not scroll)
  // 0.15–0.40 lift (paper detaches, rotates in space)
  // 0.40–0.65 dissolve (items fly off paper)
  // 0.65–0.85 phone rises, items land
  // 0.85–1.00 settle (CTA reveals)

  const lerp = (a, b, t) => a + (b - a) * Math.max(0, Math.min(1, t));
  const range = (p, a, b) => Math.max(0, Math.min(1, (p - a) / (b - a)));
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);

  const liftP = easeOut(range(progress, 0.15, 0.40));
  const dissolveP = easeOut(range(progress, 0.40, 0.65));
  const phoneP = easeOut(range(progress, 0.65, 0.85));
  const ctaP = easeOut(range(progress, 0.85, 1.00));

  const items = [
  { text: 'eggs', expiry: '8d', tone: 'good' },
  { text: 'oat milk', expiry: '5d', tone: 'good' },
  { text: 'spinach', expiry: '2d', tone: 'warn' },
  { text: 'tomatoes', expiry: '4d', tone: 'good' },
  { text: 'cilantro!!', expiry: 'today', tone: 'bad' }];


  const tones = {
    good: { bg: 'rgba(29,158,117,0.18)', fg: '#1d9e75' },
    warn: { bg: 'rgba(232,160,32,0.20)', fg: '#ba7517' },
    bad: { bg: 'rgba(163,45,45,0.18)', fg: '#a32d2d' }
  };

  return (
    <div ref={sectionRef} style={{
      position: 'relative',
      height: '300vh', // 3 viewports of scroll for the scene
      background: '#04342c'
    }}>
      {/* Sticky stage */}
      <div style={{
        position: 'sticky', top: 0,
        height: '100vh', overflow: 'hidden',
        background: '#04342c',
        perspective: '1600px'
      }}>
        {/* Noise */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          opacity: 0.12, mixBlendMode: 'soft-light', pointerEvents: 'none'
        }} />

        {/* Top nav */}
        <div className="hero-nav" style={{
          position: 'absolute', top: 0, left: 0, right: 0, zIndex: 50,
          padding: '24px clamp(24px, 5vw, 56px)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between'
        }}>
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}
            aria-label="grubshelf home"
          >
            <img
              src="/brand/wordmark/grubshelf-wordmark-mint-on-dark.svg"
              alt="grubshelf"
              style={{ height: 28, width: 'auto', display: 'block' }}
            />
          </a>
          <div className="hero-nav-links" style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
            <a href="#vf-features" style={{ color: 'rgba(225,245,238,0.65)', fontSize: 14, textDecoration: 'none' }}>Features</a>
            <a href="#pricing" style={{ color: 'rgba(225,245,238,0.65)', fontSize: 14, textDecoration: 'none' }}>Pricing</a>
            <a href="#v5-faq" style={{ color: 'rgba(225,245,238,0.65)', fontSize: 14, textDecoration: 'none' }}>FAQ</a>
            <a href="#vf-waitlist" style={{
              background: '#e8a020', color: '#412402',
              padding: '10px 20px', borderRadius: 999,
              fontSize: 13, fontWeight: 700, textDecoration: 'none'
            }}>Join the Waiting List</a>
          </div>
        </div>

        {/* Headline column */}
        <div style={{
          position: 'absolute', left: 80, top: '50%', transform: 'translateY(-50%)',
          maxWidth: 540, zIndex: 20,
          opacity: 1 - ctaP * 0.0
        }}>
          <div style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 11, letterSpacing: '0.28em', textTransform: 'uppercase',
            color: '#e8a020', marginBottom: 24,
            opacity: 0,
            animation: 'heroReveal12 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0s forwards'
          }}>
</div>

          <h1 style={{ fontFamily: "'Outfit', sans-serif",
              fontSize: 72, fontWeight: 700, lineHeight: 0.98, letterSpacing: '-0.035em',
              color: '#e1f5ee', margin: 0
            }}>
            <span style={{
              display: 'block',
              opacity: 0,
              animation: 'heroReveal20 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.05s forwards'
            }}>The list on</span>
            <span style={{
              display: 'block', color: 'rgba(225,245,238,0.45)',
              opacity: 0,
              animation: 'heroReveal20 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.12s forwards'
            }}>the fridge follows you</span>
            <span style={{
              display: 'block', color: '#e8a020',
              opacity: 0,
              animation: 'heroReveal20 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.2s forwards'
            }}>to the store.</span>
          </h1>

          <p style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: 17, lineHeight: 1.6, color: 'rgba(225,245,238,0.65)',
            marginTop: 28, maxWidth: 440,
            opacity: 0,
            animation: 'heroReveal20 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.28s forwards'
          }}>
            Track your pantry, expiry, and shopping list in one place. Less waste, fewer surprises — and the cilantro you forgot about, rescued before it goes blue.
          </p>

          {/* CTAs reveal at end */}
          <div style={{
            marginTop: 36, display: 'flex', gap: 16, alignItems: 'center',
            opacity: ctaP,
            transform: `translateY(${(1 - ctaP) * 24}px)`,
            transition: 'all 0.6s cubic-bezier(0.22, 1, 0.36, 1)'
          }}>
            <a href="#vf-waitlist" style={{
              background: '#e8a020', color: '#412402',
              border: 'none', padding: '16px 32px', borderRadius: 12,
              fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 15,
              cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10,
              textDecoration: 'none'
            }}>
              Join the Waiting List
              <span style={{ fontSize: 16 }}>→</span>
            </a>
            <a href="#vf-features" style={{
              background: 'transparent', color: '#e1f5ee',
              border: '1.5px solid rgba(225,245,238,0.25)',
              padding: '16px 28px', borderRadius: 12,
              fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: 15,
              cursor: 'pointer', textDecoration: 'none'
            }}>See how it works</a>
          </div>
        </div>

        {/* Stage column (right side) */}
        <div style={{
          position: 'absolute', right: 0, top: 0, bottom: 0, width: '50%',
          transformStyle: 'preserve-3d',
          pointerEvents: 'none'
        }}>
          {/* Fridge magnet */}
          <div style={{
            position: 'absolute', right: '40%', top: '20%',
            width: 28, height: 28, borderRadius: '50%',
            background: '#e8a020',
            boxShadow: '0 6px 16px rgba(0,0,0,0.5), inset -2px -2px 4px rgba(0,0,0,0.3)',
            opacity: 1 - liftP * 0.7,
            transform: `scale(${1 - liftP * 0.3})`
          }} />

          {/* Magnet shadow on fridge */}
          <div style={{
            position: 'absolute', right: '38%', top: '22%',
            width: 60, height: 60, borderRadius: '50%',
            background: 'rgba(0,0,0,0.25)',
            opacity: (1 - liftP) * 0.8,
            filter: 'blur(10px)'
          }} />

          {/* Paper */}
          <div style={{
            position: 'absolute',
            right: lerp(40, 55, dissolveP) + '%',
            top: lerp(48, 35, liftP) + '%',
            width: 280, height: 380,
            transform: `
              translate(50%, -50%)
              rotateX(${lerp(0, 25, liftP)}deg)
              rotateY(${lerp(-3, -22, liftP)}deg)
              rotateZ(${lerp(-3, -10, liftP) + lerp(0, 15, dissolveP)}deg)
              translateZ(${lerp(0, 180, liftP)}px)
              scale(${lerp(1, 0.92, liftP) * (1 - phoneP * 0.4)})
            `,
            transformOrigin: 'center center',
            transformStyle: 'preserve-3d',
            background: '#fff8eb',
            borderRadius: 4,
            padding: '36px 32px',
            boxShadow: liftP > 0.1 ?
            `0 ${40 + liftP * 60}px ${60 + liftP * 80}px -20px rgba(0,0,0,${0.4 + liftP * 0.3}), 0 ${10 + liftP * 20}px ${20 + liftP * 30}px rgba(0,0,0,0.2)` :
            '0 12px 24px rgba(0,0,0,0.3), 0 4px 8px rgba(0,0,0,0.2)',
            backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 35px, rgba(4,52,44,0.08) 35px, rgba(4,52,44,0.08) 36px)',
            opacity: 1 - phoneP,
            transition: 'opacity 0.3s'
          }}>
            {/* Margin */}
            <div style={{
              position: 'absolute', left: 50, top: 16, bottom: 16,
              width: 1, background: 'rgba(163,45,45,0.3)'
            }} />
            {/* Tape */}
            <div style={{
              position: 'absolute', top: -10, left: '50%',
              transform: `translateX(-50%) rotate(-2deg)`,
              width: 70, height: 22, background: 'rgba(232,160,32,0.5)',
              opacity: 1 - liftP,
              backdropFilter: 'blur(2px)'
            }} />
            {/* Header */}
            <div style={{
              fontFamily: "'Patrick Hand', cursive",
              fontSize: 16, color: 'rgba(4,52,44,0.5)',
              textAlign: 'right', marginBottom: 12, paddingRight: 4
            }}>tuesday · grocery run</div>
            {/* Items */}
            <div style={{
              fontFamily: "'Patrick Hand', cursive",
              fontSize: 26, lineHeight: '40px', color: '#1a1a18',
              paddingLeft: 22
            }}>
              {items.map((item, i) => {
                const itemDissolveP = easeOut(range(dissolveP, i / 8, (i + 4) / 8));
                return (
                  <div key={i} style={{
                    opacity: 1 - itemDissolveP,
                    transform: `translateX(${itemDissolveP * (15 + i * 6)}px) translateY(${-itemDissolveP * (8 + i * 3)}px) rotate(${itemDissolveP * (i - 2) * 4}deg)`,
                    filter: `blur(${itemDissolveP * 1.5}px)`
                  }}>{item.text}</div>);

              })}
            </div>
          </div>

          {/* Floating items in 3D space */}
          {items.map((item, i) => {
            // Items emerge from paper, swirl, then land on phone
            const startP = i / 8;
            const itemP = easeOut(range(progress, 0.42 + startP * 0.04, 0.78 + startP * 0.02));
            // Path: from paper position, arc through space, land on phone
            const startX = -100;
            const midX = -180 + i * 25;
            const endX = 0;
            const startY = -150 + i * 50;
            const midY = -250 + i * 20;
            const endY = -180 + i * 60;
            const startZ = 100;
            const midZ = 400;
            const endZ = 0;

            // Quadratic bezier
            const t = itemP;
            const x = (1 - t) * (1 - t) * startX + 2 * (1 - t) * t * midX + t * t * endX;
            const y = (1 - t) * (1 - t) * startY + 2 * (1 - t) * t * midY + t * t * endY;
            const z = (1 - t) * (1 - t) * startZ + 2 * (1 - t) * t * midZ + t * t * endZ;

            const visible = itemP > 0.01 && itemP < 0.99;
            const showOnPhone = itemP >= 0.99;

            return (
              <div key={i} style={{
                position: 'absolute',
                left: '50%', top: '50%',
                transform: `translate(${x}px, ${y}px) translateZ(${z}px) rotate(${(i - 2) * 6 + t * 30}deg) scale(${0.8 + Math.sin(t * Math.PI) * 0.4})`,
                fontFamily: "'Patrick Hand', cursive",
                fontSize: 24, color: '#fff8eb',
                whiteSpace: 'nowrap',
                opacity: visible ? Math.sin(itemP * Math.PI) : 0,
                textShadow: '0 6px 20px rgba(0,0,0,0.6), 0 2px 6px rgba(232,160,32,0.3)',
                pointerEvents: 'none',
                transition: showOnPhone ? 'opacity 0.3s' : 'none',
                zIndex: 30
              }}>{item.text}</div>);

          })}

          {/* Phone */}
          <div style={{
            position: 'absolute',
            right: '25%', top: '50%',
            width: 280, height: 560,
            transform: `
              translate(50%, -50%)
              translateY(${lerp(120, 0, phoneP)}px)
              scale(${lerp(0.85, 1, phoneP)})
              rotateY(${lerp(-15, 0, phoneP)}deg)
            `,
            opacity: phoneP,
            transition: 'opacity 0.3s',
            filter: `drop-shadow(0 ${40 + phoneP * 30}px ${60 + phoneP * 40}px rgba(0,0,0,${0.4 + phoneP * 0.3}))`,
            transformStyle: 'preserve-3d'
          }}>
            {/* Phone body */}
            <div style={{
              width: '100%', height: '100%',
              background: '#1f1f1d',
              borderRadius: 44,
              border: '3px solid #3a3a36',
              padding: 8,
              position: 'relative',
              boxShadow: 'inset 0 0 0 1px rgba(232,160,32,0.15)'
            }}>
              {/* Notch */}
              <div style={{
                position: 'absolute', top: 16, left: '50%', transform: 'translateX(-50%)',
                width: 110, height: 30, background: '#000', borderRadius: 18,
                zIndex: 2
              }} />
              {/* Screen */}
              <div style={{
                width: '100%', height: '100%',
                background: '#faeeda',
                borderRadius: 36,
                padding: '52px 18px 18px',
                display: 'flex', flexDirection: 'column', gap: 10,
                position: 'relative', overflow: 'hidden'
              }}>
                {/* Status bar */}
                <div style={{
                  position: 'absolute', top: 18, left: 24, right: 24,
                  display: 'flex', justifyContent: 'space-between',
                  fontFamily: "'IBM Plex Mono', monospace", fontSize: 11,
                  fontWeight: 600, color: '#1a1a18'
                }}>
                  <span>9:41</span>
                  <span style={{ display: 'flex', gap: 4, fontSize: 10 }}>
                    <span>•••</span><span>5G</span><span>96</span>
                  </span>
                </div>

                <div style={{ marginTop: 6 }}>
                  <div style={{
                    fontFamily: "'IBM Plex Mono', monospace", fontSize: 9,
                    letterSpacing: '0.2em', textTransform: 'uppercase',
                    color: '#5f5e5a', marginBottom: 4
                  }}>Tuesday's run</div>
                  <div style={{
                    fontFamily: "'Outfit', sans-serif", fontWeight: 700,
                    fontSize: 22, color: '#04342c', letterSpacing: '-0.02em'
                  }}>Grocery list</div>
                  <div style={{
                    fontFamily: "'Outfit', sans-serif", fontSize: 12,
                    color: '#5f5e5a', marginTop: 2
                  }}>5 items · ~58</div>
                </div>

                {/* Items */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 8 }}>
                  {items.map((item, i) => {
                    const landP = easeOut(range(progress, 0.72 + i * 0.02, 0.84 + i * 0.02));
                    return (
                      <div key={i} style={{
                        display: 'flex', alignItems: 'center', gap: 10,
                        padding: '8px 10px',
                        background: '#fff8eb',
                        borderRadius: 10,
                        border: '1px solid #e8d8b8',
                        opacity: landP,
                        transform: `translateY(${(1 - landP) * 12}px) scale(${0.94 + landP * 0.06})`,
                        boxShadow: landP > 0.5 ? '0 2px 4px rgba(4,52,44,0.04)' : 'none'
                      }}>
                        <div style={{
                          width: 16, height: 16,
                          border: '1.5px solid #d3c5a3', borderRadius: 4,
                          flexShrink: 0
                        }} />
                        <span style={{
                          fontFamily: "'Patrick Hand', cursive",
                          fontSize: 18, color: '#1a1a18', flex: 1
                        }}>{item.text}</span>
                        <span style={{
                          fontFamily: "'IBM Plex Mono', monospace",
                          fontSize: 9, letterSpacing: '0.12em', textTransform: 'uppercase',
                          background: tones[item.tone].bg,
                          color: tones[item.tone].fg,
                          padding: '3px 8px', borderRadius: 999,
                          fontWeight: 600
                        }}>{item.expiry}</span>
                      </div>);

                  })}
                </div>

                {/* Bottom CTA bar */}
                <div style={{
                  marginTop: 'auto',
                  display: 'flex', gap: 6, padding: 6,
                  background: '#fff8eb', borderRadius: 12,
                  border: '1px solid #e8d8b8',
                  opacity: easeOut(range(progress, 0.84, 0.92))
                }}>
                  <div style={{
                    flex: 1, padding: '8px 10px', textAlign: 'center',
                    background: '#04342c', color: '#e1f5ee', borderRadius: 8,
                    fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: 11
                  }}>Pantry</div>
                  <div style={{
                    flex: 1, padding: '8px 10px', textAlign: 'center',
                    color: '#5f5e5a',
                    fontFamily: "'Outfit', sans-serif", fontWeight: 500, fontSize: 11
                  }}>Meals</div>
                  <div style={{
                    flex: 1, padding: '8px 10px', textAlign: 'center',
                    color: '#5f5e5a',
                    fontFamily: "'Outfit', sans-serif", fontWeight: 500, fontSize: 11
                  }}>Shop</div>
                </div>
              </div>
            </div>

            {/* Glow ring on land */}
            <div style={{
              position: 'absolute', inset: -20,
              borderRadius: 60,
              boxShadow: `0 0 80px ${20 + phoneP * 40}px rgba(232,160,32,${phoneP * 0.15})`,
              pointerEvents: 'none'
            }} />
          </div>
        </div>

        {/* Scroll hint */}
        <div style={{
          position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)',
          opacity: 1 - progress * 4,
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 10, letterSpacing: '0.25em', textTransform: 'uppercase',
          color: 'rgba(225,245,238,0.4)',
          pointerEvents: 'none'
        }}>
          <span>Scroll to play</span>
          <div style={{
            width: 1, height: 24,
            background: 'rgba(232,160,32,0.5)',
            animation: 'scrollHint 1.6s ease-in-out infinite'
          }} />
        </div>
      </div>

      {/* After-hero space (just so scroll exists) */}
    </div>);

};

// Inject scroll hint keyframe
if (typeof document !== 'undefined' && !document.getElementById('hero-a-full-style')) {
  const s = document.createElement('style');
  s.id = 'hero-a-full-style';
  s.textContent = `
    @keyframes heroReveal12 {
      from { opacity: 0; transform: translateY(12px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes heroReveal20 {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes scrollHint {
      0% { transform: scaleY(0.3); transform-origin: top; opacity: 0.3; }
      50% { transform: scaleY(1); transform-origin: top; opacity: 1; }
      100% { transform: scaleY(0.3); transform-origin: bottom; opacity: 0.3; }
    }
  `;
  document.head.appendChild(s);
}

window.HeroAFull = HeroAFull;