// Pricing Design B — side-by-side comparison panel on dark teal
const FREE_TIER = {
  name: 'Free',
  price: '$0',
  sub: 'forever — no credit card',
  features: [
    'Shared pantry for two',
    'Up to 75 pantry items',
    '2 shopping lists',
    '20 barcode scans per month',
    '7-day insights and one household budget',
    'Expiry reminders and email support'
  ],
  cta: 'Download on the App Store',
  ctaStyle: 'secondary'
};

const PREMIUM_TIER = {
  name: 'Premium',
  price: '$4.99',
  sub: 'per month',
  yearlyNote: 'or $49.99/year — save ~17%',
  features: [
    'All Free features',
    'Unlimited members, items, lists, and scans',
    'Full analytics, custom categories, and storage locations',
    'Item photos, bulk operations, and per-category budgets',
    'PDF/Excel exports, priority support, and early access to new features'
  ],
  cta: 'Download on the App Store',
  ctaStyle: 'primary',
  tag: 'most popular'
};

const TierColumn = ({ tier, featured }) => (
  <div style={{
    display: 'flex', flexDirection: 'column',
    padding: '40px 36px 36px', minHeight: '100%',
    background: featured ? 'rgba(232,160,32,0.06)' : 'transparent'
  }}>
    {tier.tag ?
    <div style={{
      alignSelf: 'flex-start',
      fontFamily: "'IBM Plex Mono', monospace", fontSize: 10,
      letterSpacing: '0.2em', textTransform: 'uppercase',
      background: '#e8a020', color: '#412402',
      padding: '6px 12px', borderRadius: 999, fontWeight: 600,
      marginBottom: 16
    }}>{tier.tag}</div> :
    <div style={{ height: 34, marginBottom: 16 }} aria-hidden />
    }

    <div style={{
      fontFamily: "'IBM Plex Mono', monospace", fontSize: 11,
      letterSpacing: '0.28em', textTransform: 'uppercase',
      color: featured ? '#ba7517' : '#5f5e5a',
      marginBottom: 8, fontWeight: 600
    }}>{tier.name}</div>

    <div style={{
      display: 'flex', alignItems: 'flex-start', gap: 12,
      marginBottom: 24, flexWrap: 'wrap'
    }}>
      <div style={{
        fontFamily: "'Outfit', sans-serif", fontSize: 48, fontWeight: 700,
        letterSpacing: '-0.04em', lineHeight: 1, color: '#04342c', flexShrink: 0
      }}>{tier.price}</div>
      {(tier.sub || tier.yearlyNote) &&
      <div style={{ paddingTop: 6, minWidth: 0 }}>
        {tier.sub &&
        <div style={{
          fontFamily: "'Outfit', sans-serif", fontSize: 14, lineHeight: 1.4,
          color: '#5f5e5a'
        }}>{tier.sub}</div>
        }
        {tier.yearlyNote &&
        <div style={{
          fontFamily: "'Outfit', sans-serif", fontSize: 13, lineHeight: 1.45,
          color: '#ba7517', fontWeight: 600, marginTop: tier.sub ? 4 : 0
        }}>{tier.yearlyNote}</div>
        }
      </div>
      }
    </div>

    <ul style={{
      listStyle: 'none', padding: 0, margin: 0, flex: 1,
      display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 28
    }}>
      {tier.features.map((f) =>
      <li key={f} style={{
        display: 'flex', alignItems: 'flex-start', gap: 10,
        fontSize: 14, lineHeight: 1.55, color: '#1a1a18'
      }}>
          <span style={{
          flexShrink: 0, marginTop: 2, width: 6, height: 6,
          borderRadius: '50%', background: featured ? '#e8a020' : '#1d9e75'
        }} aria-hidden />
          {f}
        </li>
      )}
    </ul>

    <button style={{
      width: '100%', padding: '14px 20px', borderRadius: 10,
      cursor: 'pointer',
      fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 14,
      background: tier.ctaStyle === 'primary' ? '#e8a020' : 'transparent',
      color: tier.ctaStyle === 'primary' ? '#412402' : '#04342c',
      border: tier.ctaStyle === 'primary' ? 'none' : '1.5px solid #04342c',
      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8
    }}>
      {tier.cta} <span aria-hidden>→</span>
    </button>
  </div>
);

const PricingSectionB = () => (
  <section id="pricing-b" style={{
    background: '#04342c',
    color: '#e1f5ee',
    padding: '160px 80px',
    position: 'relative'
  }}>
    <div style={{ maxWidth: 960, margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: 56 }}>
        <div style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 11, letterSpacing: '0.28em', textTransform: 'uppercase',
          color: '#e8a020', marginBottom: 20
        }}>
          Design B · comparison panel
        </div>
        <h2 style={{
          fontFamily: "'Outfit', sans-serif",
          fontSize: 52, fontWeight: 700, lineHeight: 1.05, letterSpacing: '-0.03em',
          color: '#e1f5ee', margin: 0, maxWidth: 680, marginLeft: 'auto', marginRight: 'auto'
        }}>What it costs.</h2>
        <p style={{
          fontSize: 17, lineHeight: 1.6, color: 'rgba(225,245,238,0.65)',
          marginTop: 24, maxWidth: 540, marginLeft: 'auto', marginRight: 'auto'
        }}>
          Free on the App Store. Premium when your household needs the full shelf.
        </p>
      </div>

      <div style={{
        background: '#fff8eb',
        borderRadius: 20,
        border: '1px solid #e8d8b8',
        overflow: 'hidden',
        display: 'grid',
        gridTemplateColumns: '1fr 1px 1.05fr'
      }}>
        <TierColumn tier={FREE_TIER} />
        <div style={{ background: '#e8d8b8' }} aria-hidden />
        <TierColumn tier={PREMIUM_TIER} featured />
      </div>
    </div>
  </section>
);

window.PricingSectionB = PricingSectionB;
