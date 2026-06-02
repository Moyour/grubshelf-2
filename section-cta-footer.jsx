const Footer = () => {
  return (
    <footer style={{
      background: '#021f1a',
      color: 'rgba(225,245,238,0.5)',
      padding: '64px clamp(24px, 5vw, 80px) 40px',
      borderTop: '1px solid rgba(225,245,238,0.08)'
    }}>
      <div className="site-footer-grid" style={{
        maxWidth: 1240, margin: '0 auto',
        display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: 60,
        marginBottom: 56
      }}>
        <div>
          <span style={{
            fontFamily: "'Outfit', sans-serif", fontWeight: 600,
            fontSize: 16, color: '#e1f5ee', letterSpacing: '-0.01em',
            display: 'block', marginBottom: 16
          }}>grubshelf</span>
          <p style={{
            fontSize: 14, lineHeight: 1.6, color: 'rgba(225,245,238,0.5)',
            margin: 0, maxWidth: 320
          }}>
            A quieter way through the store.
          </p>
        </div>
        <FooterCol title="Product" links={[
          { label: 'Features', href: '#vf-features' },
          { label: 'Pricing', href: '#pricing' },
          { label: 'FAQ', href: '#v5-faq' },
          { label: 'Join the Waiting List', href: '#vf-waitlist' },
        ]} />
        <FooterCol title="Legal" links={[
          { label: 'Privacy', href: '/privacy' },
          { label: 'Terms', href: '/terms' },
        ]} />
      </div>

      <div style={{
        maxWidth: 1240, margin: '0 auto',
        paddingTop: 32, borderTop: '1px solid rgba(225,245,238,0.08)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        flexWrap: 'wrap', gap: 16
      }}>
        <div style={{
          fontFamily: "'IBM Plex Mono', monospace", fontSize: 11,
          letterSpacing: '0.18em', textTransform: 'uppercase'
        }}>© 2026 grubshelf · made for tuesdays</div>
        <div style={{ display: 'flex', gap: 16, fontSize: 13 }}>
          <a style={{ color: 'rgba(225,245,238,0.5)', textDecoration: 'none' }}>Twitter</a>
          <a style={{ color: 'rgba(225,245,238,0.5)', textDecoration: 'none' }}>Instagram</a>
          <a style={{ color: 'rgba(225,245,238,0.5)', textDecoration: 'none' }}>RSS</a>
        </div>
      </div>
    </footer>);

};

const FooterCol = ({ title, links }) =>
<div>
    <div style={{
    fontFamily: "'IBM Plex Mono', monospace", fontSize: 10,
    letterSpacing: '0.25em', textTransform: 'uppercase',
    color: '#e8a020', marginBottom: 16, fontWeight: 600
  }}>{title}</div>
    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
      {links.map((link, i) =>
    <li key={i}>
          <a href={link.href} style={{
        color: 'rgba(225,245,238,0.7)', textDecoration: 'none',
        fontSize: 14, transition: 'color 0.2s',
        cursor: 'pointer'
      }}>{link.label}</a>
        </li>
    )}
    </ul>
  </div>;


window.Footer = Footer;
