// Newsletter — "From the Shelf" signup (Buttondown via POST /api/newsletter)
// Copied from Grubshelf Web v5-newsletter-section, styled for grubshelf-2.

const GS = {
  accent: '#faeeda',
  secondary: '#04342c',
  primary: '#1d9e75',
  danger: '#a32d2d',
};

const ALREADY_SUBSCRIBED_RE = /already subscribed/i;
const ALREADY_SUBSCRIBED_MESSAGE = "You're already on the list — welcome back.";

function sanitizeUpstreamMessage(message) {
  if (ALREADY_SUBSCRIBED_RE.test(message)) return ALREADY_SUBSCRIBED_MESSAGE;
  return message;
}

function upstreamErrorToMessage(detail) {
  if (detail == null) return 'Something went wrong. Please try again.';
  if (typeof detail === 'string') return sanitizeUpstreamMessage(detail);
  if (Array.isArray(detail)) {
    const parts = detail
      .map((item) => {
        if (typeof item === 'string') return item;
        if (item != null && typeof item === 'object' && 'msg' in item) {
          const msg = item.msg;
          return typeof msg === 'string' ? msg : null;
        }
        return null;
      })
      .filter(Boolean);
    if (parts.length > 0) return sanitizeUpstreamMessage(parts.join(' '));
  }
  if (typeof detail === 'object') {
    if (typeof detail.msg === 'string') return sanitizeUpstreamMessage(detail.msg);
    if (typeof detail.message === 'string') return sanitizeUpstreamMessage(detail.message);
  }
  return 'Something went wrong. Please try again.';
}

const NewsletterSection = () => {
  const [email, setEmail] = React.useState('');
  const [status, setStatus] = React.useState('idle'); // idle | loading | success | error
  const [message, setMessage] = React.useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    setMessage('');

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus('success');
        setMessage(
          data.alreadySubscribed
            ? ALREADY_SUBSCRIBED_MESSAGE
            : "You're in. First one drops soon. Check your inbox.",
        );
        setEmail('');
      } else {
        setStatus('error');
        setMessage(upstreamErrorToMessage(data.error ?? data.detail));
      }
    } catch {
      setStatus('error');
      setMessage('Could not connect. Please try again.');
    }
  };

  return (
    <section
      id="vf-waitlist"
      style={{
        background: GS.accent,
        padding: '112px 80px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* background shapes */}
      <div
        aria-hidden
        style={{
          pointerEvents: 'none',
          position: 'absolute',
          top: -128,
          right: -128,
          width: 500,
          height: 500,
          borderRadius: '50%',
          background: GS.secondary,
          opacity: 0.04,
        }}
      />
      <div
        aria-hidden
        style={{
          pointerEvents: 'none',
          position: 'absolute',
          bottom: -96,
          left: -96,
          width: 288,
          height: 288,
          borderRadius: '50%',
          background: GS.primary,
          opacity: 0.06,
        }}
      />

      <div style={{ maxWidth: 560, margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <div
          style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 11,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: GS.primary,
            fontWeight: 700,
            marginBottom: 12,
          }}
        >
          From the Shelf
        </div>

        <h2
          style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: 'clamp(28px, 5vw, 44px)',
            fontWeight: 700,
            lineHeight: 1.15,
            letterSpacing: '-0.03em',
            color: GS.secondary,
            margin: 0,
          }}
        >
          Your fridge has opinions.
          <br />
          <span style={{ color: GS.primary }}>We write them down.</span>
        </h2>

        <p
          style={{
            marginTop: 20,
            marginBottom: 0,
            fontSize: 16,
            lineHeight: 1.65,
            color: `${GS.secondary}88`,
            maxWidth: 420,
            marginLeft: 'auto',
            marginRight: 'auto',
          }}
        >
          A short email every week or so. Food hacks that actually work,
          features before anyone else, recipes worth keeping, and the kind of
          stuff that saves you money and rescues that cilantro you forgot about.
        </p>

        <form
          onSubmit={handleSubmit}
          style={{
            marginTop: 32,
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            maxWidth: 420,
            marginLeft: 'auto',
            marginRight: 'auto',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status === 'error') setStatus('idle');
              }}
              placeholder="you@example.com"
              disabled={status === 'loading'}
              style={{
                flex: 1,
                minWidth: 0,
                padding: '14px 20px',
                borderRadius: 16,
                border: `1px solid ${GS.secondary}15`,
                background: '#fff',
                color: GS.secondary,
                fontFamily: "'Outfit', sans-serif",
                fontSize: 14,
                outline: 'none',
                boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
                opacity: status === 'loading' ? 0.5 : 1,
              }}
            />
            <button
              type="submit"
              disabled={status === 'loading'}
              style={{
                padding: '14px 28px',
                borderRadius: 16,
                border: 'none',
                background: GS.secondary,
                color: '#fff',
                fontFamily: "'Outfit', sans-serif",
                fontSize: 14,
                fontWeight: 700,
                cursor: status === 'loading' ? 'wait' : 'pointer',
                boxShadow: '0 4px 14px rgba(4,52,44,0.2)',
                opacity: status === 'loading' ? 0.5 : 1,
              }}
            >
              {status === 'loading' ? 'Joining...' : "I'm in"}
            </button>
          </div>
        </form>

        {message && (
          <p
            style={{
              marginTop: 16,
              marginBottom: 0,
              fontFamily: "'Outfit', sans-serif",
              fontSize: 14,
              fontWeight: 500,
              color: status === 'error' ? GS.danger : GS.primary,
            }}
          >
            {message}
          </p>
        )}

        <p
          style={{
            marginTop: 16,
            marginBottom: 0,
            fontFamily: "'Outfit', sans-serif",
            fontSize: 12,
            color: `${GS.secondary}44`,
          }}
        >
          Free forever. Unsubscribe in one click. Zero&nbsp;spam.
        </p>
      </div>
    </section>
  );
};

window.NewsletterSection = NewsletterSection;
