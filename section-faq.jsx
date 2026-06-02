// FAQ — collapsible accordion (keep in sync with src/lib/marketing-faqs.ts)
const FAQS = [
  {
    q: 'How does the pantry track what I have?',
    a: "Scan a receipt or barcode once — we match items to our database and add them to your pantry. You see quantities, expiry dates, and what's about to go off. Filter by expiring, fresh, or low stock. No more guessing whether you have eggs."
  },
  {
    q: 'How does scan-to-add work?',
    a: "Take a photo of your receipt. We OCR it and match items to our database. The first time you scan, expect to confirm a few things — after that it's instant. We don't store the photo or the receipt itself."
  },
  {
    q: 'How does the shopping list know what I already have?',
    a: 'It\'s linked to your pantry. Items you already have at home show up dimmed with a "have it" label — so you don\'t buy a fourth bottle of olive oil. The list sorts by aisle, works offline in dead zones, and you cross off as you go.'
  },
  {
    q: 'How do meal suggestions work?',
    a: 'We weight recipes by what\'s expiring soon — cilantro and chicken both due Tuesday means chicken with cilantro-lime rice, not a recipe that needs saffron. Save the keepers, archive the rest. No "do you have X" suggestions for things you don\'t.'
  },
  {
    q: 'What notifications do I get?',
    a: "One default: things expiring tomorrow that aren't already in tonight's meal plan. You can turn it off, but most people keep it on because it's the only one that matters."
  },
  {
    q: 'How does family sharing work?',
    a: 'Pantry, shopping list, meals, and history sync across your household. Free is a shared pantry for two; Premium adds unlimited members. When your partner adds milk at the store, you see it. The two-buying-the-same-milk problem is the easiest one we solve.'
  },
  {
    q: 'What platforms is GrubShelf on?',
    a: 'iOS first — iPhone and iPad. Download free on the App Store today. Android and web are on the roadmap; join the waiting list below for updates.'
  },
  {
    q: 'When can I get the app?',
    a: 'Download GrubShelf on the App Store. Join the waiting list on this page if you want launch updates, tips, and early feature news.'
  },
  {
    q: 'How much does it cost?',
    a: 'Free is $0 — shared pantry for two, up to 75 items, 2 shopping lists, and 20 barcode scans per month, plus 7-day insights, one household budget, expiry reminders, and email support. Premium is $4.99/month or $49.99/year (save ~17%) with unlimited members, items, lists, and scans, plus full analytics, exports, and priority support. Download on the App Store; Premium is subscribed inside the app.'
  }
];

const FAQSection = () => {
  const [open, setOpen] = React.useState(0);

  return (
    <section id="v5-faq" style={{
      background: '#faeeda',
      padding: '96px clamp(24px, 5vw, 80px)'
    }}>
      <div style={{ maxWidth: 880, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <h2 style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: 52, fontWeight: 700, lineHeight: 1.05, letterSpacing: '-0.03em',
            color: '#04342c', margin: 0
          }}>Things people ask</h2>
        </div>

        <div style={{
          background: '#fff8eb', borderRadius: 18,
          border: '1px solid #e8d8b8', overflow: 'hidden'
        }}>
          {FAQS.map((faq, i) =>
          <FAQItem
            key={faq.q}
            {...faq}
            isOpen={open === i}
            onToggle={() => setOpen(open === i ? -1 : i)}
            isLast={i === FAQS.length - 1} />
          )}
        </div>
      </div>
    </section>);

};

const FAQItem = ({ q, a, isOpen, onToggle, isLast }) => (
  <div style={{
    borderBottom: isLast ? 'none' : '1px solid #e8d8b8'
  }}>
    <button type="button" onClick={onToggle} style={{
      width: '100%', padding: '24px 32px',
      background: 'transparent', border: 'none', cursor: 'pointer',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      textAlign: 'left',
      fontFamily: "'Outfit', sans-serif"
    }}>
      <span style={{
        fontSize: 18, fontWeight: 600, color: '#04342c',
        letterSpacing: '-0.01em'
      }}>{q}</span>
      <span style={{
        width: 24, height: 24, flexShrink: 0,
        color: '#ba7517', fontSize: 20, fontWeight: 700,
        transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
        transition: 'transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
        display: 'flex', alignItems: 'center', justifyContent: 'center'
      }}>+</span>
    </button>
    <div style={{
      maxHeight: isOpen ? 400 : 0,
      overflow: 'hidden',
      transition: 'max-height 0.5s cubic-bezier(0.22, 1, 0.36, 1)'
    }}>
      <div style={{
        padding: '0 32px 28px',
        fontSize: 16, lineHeight: 1.7, color: '#5f5e5a',
        maxWidth: 700
      }}>{a}</div>
    </div>
  </div>
);

window.FAQSection = FAQSection;
