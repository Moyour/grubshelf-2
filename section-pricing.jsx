// Pricing — 2-tier card layout, on cream
const PricingSection = () => {
  const tiers = [
  {
    name: 'Free',
    price: '$0',
    sub: 'forever',
    blurb: 'The core loop. Pantry, list, expiry tracking. Enough to break the cycle.',
    features: [
    'Up to 50 pantry items',
    'Shopping list with aisle sort',
    'Expiry reminders',
    'One device'],

    cta: 'Start free',
    ctaStyle: 'secondary',
    highlighted: false
  },
  {
    name: 'Household',
    price: '$4',
    sub: 'per month · or $36/yr',
    blurb: "Everything, plus the bits that make it actually live in your home.",
    features: [
    'Unlimited pantry',
    'Family sharing (up to 5 people)',
    'Receipt scanning',
    'Meal recommendations from expiring items',
    'Recipe library + meal planning',
    'Priority support'],

    cta: 'Try free for 14 days',
    ctaStyle: 'primary',
    highlighted: true,
    tag: 'most popular'
  }];


  return (
    <section style={{
      background: '#fff8eb',
      padding: '160px 80px',
      position: 'relative'
    }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 80 }}>
          <div style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 11, letterSpacing: '0.28em', textTransform: 'uppercase',
            color: '#ba7517', marginBottom: 20
          }}>
</div>
          <h2 style={{ fontFamily: "'Outfit', sans-serif",
              fontSize: 52, fontWeight: 700, lineHeight: 1.05, letterSpacing: '-0.03em',
              color: '#04342c', margin: 0, marginBottom: 16
            }}>Two ways in.</h2>
          <p style={{
            fontSize: 17, lineHeight: 1.6, color: '#5f5e5a',
            maxWidth: 540, marginLeft: 'auto', marginRight: 'auto'
          }}>
            The free tier is real. We use it ourselves. Upgrade when you want it everywhere — not before.
          </p>
        </div>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 24
        }}>
          {tiers.map((tier, i) =>
          <PricingCard key={i} {...tier} />
          )}
        </div>

        <p style={{
          textAlign: 'center', marginTop: 32,
          fontSize: 14, color: '#5f5e5a',
          fontFamily: "'Outfit', sans-serif"
        }}>
          Cancel anytime. No "we're sorry to see you go" emails. Promise.
        </p>
      </div>
    </section>);

};

const PricingCard = ({ name, price, sub, blurb, features, cta, ctaStyle, highlighted, tag }) => {
  return (
    <div style={{
      background: highlighted ? '#04342c' : '#faeeda',
      color: highlighted ? '#e1f5ee' : '#04342c',
      borderRadius: 18,
      padding: 40,
      border: highlighted ? 'none' : '1px solid #e8d8b8',
      position: 'relative',
      boxShadow: highlighted ?
      '0 30px 60px rgba(4,52,44,0.25), 0 0 0 1px rgba(232,160,32,0.2)' :
      '0 4px 12px rgba(4,52,44,0.04)'
    }}>
      {tag &&
      <div style={{
        position: 'absolute', top: -12, right: 24,
        fontFamily: "'IBM Plex Mono', monospace", fontSize: 10,
        letterSpacing: '0.2em', textTransform: 'uppercase',
        background: '#e8a020', color: '#412402',
        padding: '6px 14px', borderRadius: 999, fontWeight: 600
      }}>{tag}</div>
      }
      <div style={{
        fontFamily: "'IBM Plex Mono', monospace", fontSize: 11,
        letterSpacing: '0.28em', textTransform: 'uppercase',
        color: highlighted ? '#e8a020' : '#ba7517',
        marginBottom: 12, fontWeight: 600
      }}>{name}</div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 8 }}>
        <span style={{
          fontFamily: "'Outfit', sans-serif", fontSize: 56, fontWeight: 700,
          letterSpacing: '-0.04em', lineHeight: 1
        }}>{price}</span>
        <span style={{
          fontFamily: "'Outfit', sans-serif", fontSize: 14,
          color: highlighted ? 'rgba(225,245,238,0.6)' : '#5f5e5a'
        }}>{sub}</span>
      </div>
      <p style={{
        fontSize: 15, lineHeight: 1.6,
        color: highlighted ? 'rgba(225,245,238,0.7)' : '#5f5e5a',
        marginBottom: 28, marginTop: 12
      }}>{blurb}</p>

      <ul style={{
        listStyle: 'none', padding: 0, margin: 0,
        display: 'flex', flexDirection: 'column', gap: 12,
        marginBottom: 32
      }}>
        {features.map((f, i) =>
        <li key={i} style={{
          display: 'flex', alignItems: 'flex-start', gap: 12,
          fontSize: 14,
          color: highlighted ? 'rgba(225,245,238,0.85)' : '#1a1a18'
        }}>
            <span style={{
            flexShrink: 0, marginTop: 1,
            width: 18, height: 18, borderRadius: 5,
            background: highlighted ? 'rgba(29,158,117,0.25)' : 'rgba(29,158,117,0.15)',
            color: '#1d9e75',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 11, fontWeight: 700
          }}>✓</span>
            {f}
          </li>
        )}
      </ul>

      <button style={{
        width: '100%',
        padding: '16px 24px',
        borderRadius: 12, border: 'none',
        cursor: 'pointer',
        fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 15,
        background: ctaStyle === 'primary' ? '#e8a020' : 'transparent',
        color: ctaStyle === 'primary' ? '#412402' : highlighted ? '#e1f5ee' : '#04342c',
        boxShadow: ctaStyle === 'primary' ?
        '0 12px 24px rgba(232,160,32,0.3)' :
        'none',
        border: ctaStyle === 'primary' ? 'none' :
        `1.5px solid ${highlighted ? 'rgba(225,245,238,0.25)' : '#04342c'}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10
      }}>
        {cta} <span>→</span>
      </button>
    </div>);

};

window.PricingSection = PricingSection;