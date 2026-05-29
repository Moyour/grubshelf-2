// FAQ — collapsible accordion + final CTA + footer
const FAQSection = () => {
  const [open, setOpen] = React.useState(0);

  const faqs = [
  {
    q: "How does the pantry track what I have?",
    a: "Scan a receipt or barcode once — we match items to our database and add them to your pantry. You see quantities, expiry dates, and what's about to go off. Filter by expiring, fresh, or low stock. No more guessing whether you have eggs."
  },
  {
    q: "How does scan-to-add work?",
    a: "Take a photo of your receipt. We OCR it and match items to our database. The first time you scan, expect to confirm a few things — after that it's instant. We don't store the photo or the receipt itself."
  },
  {
    q: "How does the shopping list know what I already have?",
    a: "It's linked to your pantry. Items you already have at home show up dimmed with a \"have it\" label — so you don't buy a fourth bottle of olive oil. The list sorts by aisle, works offline in dead zones, and you cross off as you go."
  },
  {
    q: "How do meal suggestions work?",
    a: "We weight recipes by what's expiring soon — cilantro and chicken both due Tuesday means chicken with cilantro-lime rice, not a recipe that needs saffron. Save the keepers, archive the rest. No \"do you have X\" suggestions for things you don't."
  },
  {
    q: "What notifications do I get?",
    a: "One default: things expiring tomorrow that aren't already in tonight's meal plan. You can turn it off, but most early access users keep it on because it's the only one that matters."
  },
  {
    q: "How does family sharing work?",
    a: "Pantry, shopping list, meals, and history sync across your household — up to five people on Household. When your partner adds milk at the store, you see it. The two-buying-the-same-milk problem is the easiest one we solve."
  }];


  return (
    <section id="v5-faq" style={{
      background: '#faeeda',
      padding: '160px 80px'
    }}>
      <div style={{ maxWidth: 880, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <div style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 11, letterSpacing: '0.28em', textTransform: 'uppercase',
            color: '#ba7517', marginBottom: 20
          }}></div>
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
          {faqs.map((faq, i) =>
          <FAQItem
            key={i}
            {...faq}
            isOpen={open === i}
            onToggle={() => setOpen(open === i ? -1 : i)}
            isLast={i === faqs.length - 1} />

          )}
        </div>
      </div>
    </section>);

};

const FAQItem = ({ q, a, isOpen, onToggle, isLast }) => {
  return (
    <div style={{
      borderBottom: isLast ? 'none' : '1px solid #e8d8b8'
    }}>
      <button onClick={onToggle} style={{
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
    </div>);

};

window.FAQSection = FAQSection;