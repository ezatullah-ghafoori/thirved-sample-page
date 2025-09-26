import React, { useMemo, useState } from "react";

/**
 * Thrived — Single Page Marketing Site (EN/FR)
 * -------------------------------------------------
 * - Tailwind CSS for styling (import Tailwind in your app entry)
 * - Night Race Violet palette
 * - No prices shown; CTAs open a contact/demo modal
 * - Accessible, responsive, minimal
 * - Drop your logo file at /public/logo-thrived.jpg (or adjust src below)
 */

export default function ThrivedSite() {
  const [lang, setLang] = useState<'en' | 'fr'>('en');
  const [modalOpen, setModalOpen] = useState(false);
  const [leadType, setLeadType] = useState<'pricing' | 'demo'>('pricing');

  const palette = {
    primary: '#6D28D9', // Violet 700
    dark: '#0B0F1A',
    gold: '#F59E0B',
    n900: '#0F172A',
    n700: '#334155',
    n200: '#E2E8F0',
    n50: '#F8FAFC',
  } as const;

  const t = useMemo(() => translations[lang], [lang]);

  return (
    <div
      style={{
        ['--thrived-primary' as any]: palette.primary,
        ['--thrived-dark' as any]: palette.dark,
        ['--thrived-gold' as any]: palette.gold,
        ['--thrived-n900' as any]: palette.n900,
        ['--thrived-n700' as any]: palette.n700,
        ['--thrived-n200' as any]: palette.n200,
        ['--thrived-n50' as any]: palette.n50,
      }}
      className="min-h-screen bg-[var(--thrived-n50)] text-[var(--thrived-n900)]"
    >
      {/* NAV */}
      <header className="sticky top-0 z-40 backdrop-blur border-b border-white/10 bg-[var(--thrived-dark)]/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-3 group">
            <img
              src="/logo-thrived.jpg"
              onError={(e)=>{(e.target as HTMLImageElement).style.display='none';}}
              alt="Thrived logo"
              className="h-9 w-auto drop-shadow"/>
            <span className="text-white font-semibold text-lg tracking-wide">Thrived</span>
          </a>
          <nav className="hidden md:flex items-center gap-6 text-white/90">
            <a href="#how" className="hover:text-white transition">{t.nav.how}</a>
            <a href="#integrations" className="hover:text-white transition">{t.nav.integrations}</a>
            <a href="#pricing" className="hover:text-white transition">{t.nav.pricing}</a>
            <a href="#contact" className="hover:text-white transition">{t.nav.contact}</a>
            <LangSwitch lang={lang} setLang={setLang} />
            <button
              className="ml-2 inline-flex items-center gap-2 rounded-2xl bg-[var(--thrived-gold)] px-4 py-2 text-[var(--thrived-dark)] font-semibold shadow hover:shadow-lg transition"
              onClick={() => { setLeadType('demo'); setModalOpen(true); }}
            >
              {t.cta.bookDemo}
            </button>
          </nav>
          <div className="md:hidden flex items-center gap-3">
            <LangSwitch lang={lang} setLang={setLang} />
            <button
              className="inline-flex items-center rounded-xl bg-[var(--thrived-gold)] px-3 py-2 text-[var(--thrived-dark)] font-semibold shadow"
              onClick={() => { setLeadType('demo'); setModalOpen(true); }}
            >{t.cta.demoShort}</button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section id="home" className="relative isolate overflow-hidden">
        <div
          className="absolute inset-0 -z-10"
          aria-hidden
          style={{
            background: `radial-gradient(1200px 600px at 20% 10%, rgba(255,255,255,0.08), transparent 40%),
                         radial-gradient(1000px 600px at 90% 10%, rgba(245,158,11,0.10), transparent 40%),
                         linear-gradient(130deg, #3B0F8E 0%, var(--thrived-primary) 60%, #5B21B6 100%)`
          }}
        />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div className="text-white">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight drop-shadow-sm">{t.hero.h1}</h1>
              <p className="mt-4 text-lg sm:text-xl text-white/90 max-w-prose">{t.hero.sub}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  className="inline-flex items-center gap-2 rounded-2xl bg-[var(--thrived-gold)] px-5 py-3 text-[var(--thrived-dark)] font-semibold shadow hover:shadow-lg"
                  onClick={() => { setLeadType('pricing'); setModalOpen(true); }}
                >{t.cta.requestPricing}</button>
                <button
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/30 px-5 py-3 text-white font-semibold hover:bg-white/10"
                  onClick={() => document.querySelector('#how')?.scrollIntoView({behavior:'smooth'})}
                >{t.cta.seeHow}</button>
              </div>
              <p className="mt-6 text-sm text-white/80">{t.hero.trust}</p>
            </div>
            <div className="relative">
              <div className="aspect-[16/10] w-full rounded-3xl bg-white/5 ring-1 ring-white/10 shadow-2xl flex items-center justify-center">
                {/* Logo tile (replace with actual image if desired) */}
                <div className="p-8 text-center">
                  <div className="text-white text-2xl font-semibold">Thrived</div>
                  <div className="text-[var(--thrived-gold)] font-extrabold mt-2 tracking-wide">{t.tagline}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEM → SOLUTION → OUTCOME */}
      <Section title={t.pso.title} bg="white">
        <div className="grid md:grid-cols-3 gap-6">
          {t.pso.cards.map((c, i) => (
            <Card key={i} title={c.title} body={c.body} iconIndex={i} />
          ))}
        </div>
      </Section>

      {/* FEATURES */}
      <Section title={t.features.title} bg="slate">
        <div className="grid md:grid-cols-3 gap-6">
          {t.features.cards.map((c, i) => (
            <Feature key={i} {...c} />
          ))}
        </div>
      </Section>

      {/* HOW IT WORKS */}
      <Section id="how" title={t.how.title} bg="white">
        <ol className="grid md:grid-cols-3 gap-6 list-decimal pl-6">
          {t.how.steps.map((s, i) => (
            <li key={i} className="bg-white rounded-2xl shadow p-6 ring-1 ring-slate-100">
              <h4 className="font-semibold text-lg mb-2">{s.h}</h4>
              <p className="text-slate-600 leading-relaxed">{s.p}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* INTEGRATIONS */}
      <Section id="integrations" title={t.integrations.title} bg="slate">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {t.integrations.providers.map((p, i) => (
            <div key={i} className="rounded-2xl bg-white p-5 shadow ring-1 ring-slate-100 text-center">
              <div className="text-lg font-semibold mb-1">{p.name}</div>
              <div className="text-sm text-slate-600">{p.note}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* TESTIMONIALS */}
      <Section title={t.testimonials.title} bg="white">
        <div className="grid md:grid-cols-2 gap-6">
          {t.testimonials.items.map((q, i) => (
            <blockquote key={i} className="rounded-2xl p-6 bg-white shadow ring-1 ring-slate-100">
              <p className="text-lg">“{q.quote}”</p>
              <footer className="mt-3 text-sm text-slate-600">— {q.author}</footer>
            </blockquote>
          ))}
        </div>
      </Section>

      {/* PRICING (no numbers) */}
      <Section id="pricing" title={t.pricing.title} bg="slate">
        <p className="mb-6 text-slate-700">{t.pricing.kicker}</p>
        <div className="grid md:grid-cols-3 gap-6">
          {t.pricing.plans.map((pl, i) => (
            <div key={i} className="rounded-2xl bg-white p-6 shadow ring-1 ring-slate-100 flex flex-col">
              <div className="flex items-start justify-between">
                <h4 className="text-xl font-semibold">{pl.name}</h4>
                <span className="inline-flex items-center rounded-full bg-[var(--thrived-primary)]/10 text-[var(--thrived-primary)] px-3 py-1 text-xs font-semibold">{pl.for}</span>
              </div>
              <ul className="mt-4 space-y-2 text-slate-700">
                {pl.features.map((f, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[var(--thrived-gold)]" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 pt-4 border-t border-slate-100">
                <button
                  className="w-full rounded-2xl bg-[var(--thrived-gold)] text-[var(--thrived-dark)] font-semibold px-4 py-3 shadow hover:shadow-lg"
                  onClick={() => { setLeadType(i === 2 ? 'demo' : 'pricing'); setModalOpen(true); }}
                >{pl.cta}</button>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-6 text-xs text-slate-600">{t.pricing.note}</p>
      </Section>

      {/* FAQ */}
      <Section title={t.faq.title} bg="white">
        <div className="grid md:grid-cols-2 gap-6">
          {t.faq.qs.map((q, i) => (
            <details key={i} className="rounded-2xl bg-white p-5 shadow ring-1 ring-slate-100">
              <summary className="cursor-pointer font-semibold">{q.q}</summary>
              <p className="mt-2 text-slate-700">{q.a}</p>
            </details>
          ))}
        </div>
      </Section>

      {/* LEGAL & SECURITY */}
      <Section id="legal" title={t.legal.title} bg="slate">
        <div className="grid md:grid-cols-3 gap-6">
          {t.legal.blocks.map((b, i) => (
            <div key={i} className="rounded-2xl bg-white p-6 shadow ring-1 ring-slate-100">
              <h4 className="font-semibold mb-2">{b.h}</h4>
              <ul className="list-disc pl-5 text-slate-700 space-y-1">
                {b.items.map((it, idx) => <li key={idx}>{it}</li>)}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-6 text-xs text-slate-600">{t.legal.note}</p>
      </Section>

      {/* CONTACT */}
      <Section id="contact" title={t.contact.title} bg="white">
        <div className="rounded-3xl bg-white p-6 shadow ring-1 ring-slate-100 max-w-3xl mx-auto">
          <ContactForm lang={lang} presetLeadType={leadType} />
        </div>
      </Section>

      {/* FOOTER */}
      <footer className="mt-12 border-t border-slate-200/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-600">© {new Date().getFullYear()} Thrived. {t.footer.rights}</p>
          <nav className="text-sm text-slate-600 flex items-center gap-4">
            <a href="#legal" className="hover:text-[var(--thrived-primary)]">Privacy</a>
            <a href="#legal" className="hover:text-[var(--thrived-primary)]">Terms</a>
            <a href="#legal" className="hover:text-[var(--thrived-primary)]">Security</a>
          </nav>
        </div>
      </footer>

      {/* MODAL */}
      {modalOpen && (
        <Modal onClose={() => setModalOpen(false)}>
          <div className="max-w-xl">
            <h3 className="text-2xl font-semibold mb-1">{leadType === 'pricing' ? t.modal.pricingTitle : t.modal.demoTitle}</h3>
            <p className="text-slate-600 mb-5">{t.modal.kicker}</p>
            <ContactForm lang={lang} presetLeadType={leadType} compact />
          </div>
        </Modal>
      )}
    </div>
  );
}

/* --------------------------- UI PRIMITIVES --------------------------- */
function Section({ id, title, bg, children }: { id?: string; title: string; bg: 'white'|'slate'; children: React.ReactNode }) {
  const wrap = bg === 'white' ? 'bg-[var(--thrived-n50)]' : 'bg-white/40';
  return (
    <section id={id} className={`${wrap} py-14 sm:py-18`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight mb-6 text-[var(--thrived-dark)]">{title}</h2>
        {children}
      </div>
    </section>
  );
}

function Card({ title, body, iconIndex }: { title: string; body: string; iconIndex?: number }) {
  const icons = ['🏁','🛡️','📈'];
  return (
    <div className="rounded-2xl bg-white p-6 shadow ring-1 ring-slate-100">
      <div className="text-2xl mb-2">{icons[iconIndex ?? 0]}</div>
      <h3 className="font-semibold text-lg mb-1">{title}</h3>
      <p className="text-slate-700 leading-relaxed">{body}</p>
    </div>
  );
}

function Feature({ title, desc, badge }: { title: string; desc: string; badge?: string }) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow ring-1 ring-slate-100">
      {badge && (
        <span className="inline-flex items-center rounded-full bg-[var(--thrived-primary)]/10 text-[var(--thrived-primary)] px-3 py-1 text-xs font-semibold mb-3">{badge}</span>
      )}
      <h4 className="font-semibold text-lg mb-2">{title}</h4>
      <p className="text-slate-700 leading-relaxed">{desc}</p>
    </div>
  );
}

function LangSwitch({ lang, setLang }: { lang: 'en'|'fr'; setLang: (l:'en'|'fr')=>void }) {
  return (
    <div className="flex items-center gap-1 text-white/80">
      <button aria-label="English" className={`px-2 py-1 rounded-md ${lang==='en'?'bg-white/15 text-white':'hover:bg-white/10'}`} onClick={()=>setLang('en')}>EN</button>
      <span className="opacity-60">/</span>
      <button aria-label="Français" className={`px-2 py-1 rounded-md ${lang==='fr'?'bg-white/15 text-white':'hover:bg-white/10'}`} onClick={()=>setLang('fr')}>FR</button>
    </div>
  );
}

function Modal({ children, onClose }: { children: React.ReactNode; onClose: ()=>void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative z-10 w-full max-w-2xl rounded-3xl bg-white p-6 shadow-xl ring-1 ring-slate-100">
        <button aria-label="Close" onClick={onClose} className="absolute right-4 top-4 text-slate-500 hover:text-slate-700">✕</button>
        {children}
      </div>
    </div>
  );
}

function ContactForm({ lang, presetLeadType, compact }: { lang: 'en'|'fr'; presetLeadType?: 'pricing'|'demo'; compact?: boolean }) {
  const t = translations[lang];
  const [leadType, setLeadType] = useState<'pricing'|'demo'>(presetLeadType || 'pricing');

  return (
    <form className="grid grid-cols-1 sm:grid-cols-2 gap-4" method="POST" action="#" onSubmit={(e)=>{e.preventDefault(); alert(t.form.success);}}>
      {/* Lead type (hidden on compact) */}
      <div className={`${compact?'hidden':'block'} sm:col-span-2`}>
        <label className="text-sm font-medium text-slate-700 mb-1 block">{t.form.iAmInterestedIn}</label>
        <div className="flex gap-2">
          <button type="button" onClick={()=>setLeadType('pricing')} className={`px-3 py-2 rounded-xl border ${leadType==='pricing'?'border-[var(--thrived-primary)] bg-[var(--thrived-primary)]/10':'border-slate-200'}`}>{t.cta.requestPricing}</button>
          <button type="button" onClick={()=>setLeadType('demo')} className={`px-3 py-2 rounded-xl border ${leadType==='demo'?'border-[var(--thrived-primary)] bg-[var(--thrived-primary)]/10':'border-slate-200'}`}>{t.cta.bookDemo}</button>
          <input type="hidden" name="lead_type" value={leadType} />
        </div>
      </div>

      <Input name="name" label={t.form.name} required />
      <Input name="email" type="email" label={t.form.email} required />

      <Input name="org" label={t.form.org} required />
      <Select name="role" label={t.form.role} options={t.form.roleOptions} />

      <Select name="country" label={t.form.country} options={t.form.countryOptions} />
      <Select name="event_type" label={t.form.eventType} options={t.form.eventTypeOptions} multiple />

      <Select name="event_size" label={t.form.size} options={t.form.sizeOptions} />
      <Select name="timing" label={t.form.timing} options={[{label:'MYLAPS', value:'mylaps'},{label:'RACE RESULT', value:'raceresult'},{label:t.form.otherCsv, value:'other'}]} />

      <Input name="go_live" label={t.form.goLive} placeholder="MM/YYYY" />

      <div className="sm:col-span-2">
        <label className="text-sm font-medium text-slate-700 mb-1 block" htmlFor="msg">{t.form.message}</label>
        <textarea id="msg" name="message" rows={compact?3:5} className="w-full rounded-xl border border-slate-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[var(--thrived-primary)]" placeholder={t.form.placeholder}></textarea>
      </div>

      <div className="sm:col-span-2 flex items-start gap-2">
        <input id="consent" name="consent" type="checkbox" required className="mt-1" />
        <label htmlFor="consent" className="text-sm text-slate-600">{t.form.consent}</label>
      </div>

      <div className="sm:col-span-2">
        <button type="submit" className="w-full sm:w-auto rounded-2xl bg-[var(--thrived-gold)] text-[var(--thrived-dark)] font-semibold px-5 py-3 shadow hover:shadow-lg">
          {t.form.submit}
        </button>
      </div>
    </form>
  );
}

function Input({ name, label, required, type = 'text', placeholder }: { name: string; label: string; required?: boolean; type?: string; placeholder?: string }) {
  return (
    <div>
      <label className="text-sm font-medium text-slate-700 mb-1 block" htmlFor={name}>{label}{required && ' *'}</label>
      <input id={name} name={name} type={type} required={required} placeholder={placeholder}
        className="w-full rounded-xl border border-slate-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[var(--thrived-primary)]" />
    </div>
  );
}

function Select({ name, label, options, multiple }: { name: string; label: string; options: {label:string, value:string}[]; multiple?: boolean }) {
  return (
    <div>
      <label className="text-sm font-medium text-slate-700 mb-1 block" htmlFor={name}>{label}</label>
      <select id={name} name={name} multiple={multiple}
        className="w-full rounded-xl border border-slate-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[var(--thrived-primary)] bg-white">
        {options.map((o, i) => <option key={i} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
}

/* --------------------------- TRANSLATIONS --------------------------- */
const translations: Record<'en'|'fr', any> = {
  en: {
    tagline: 'Finish. Verified.',
    nav: { how: 'How it works', integrations: 'Integrations', pricing: 'Pricing', contact: 'Contact' },
    cta: { requestPricing: 'Request pricing', bookDemo: 'Book a demo', demoShort: 'Demo', seeHow: 'See how it works' },
    hero: {
      h1: 'Turn every finish into a verifiable digital medal',
      sub: 'Organizer‑branded, walletless claiming, and instant verification—preserved on‑chain and delightful to share.',
      trust: 'GDPR‑aligned • Walletless claims • Timing‑feed native'
    },
    pso: {
      title: 'From problem → solution → outcome',
      cards: [
        { title: 'Results that disappear', body: 'PDFs and old result pages get lost. Thrived keeps finishes on the record.' },
        { title: 'Proof you can trust', body: 'Tamper‑resistant, verifiable certificates—no personal data on‑chain.' },
        { title: 'Reach that compounds', body: 'Shareable medals drive post‑race buzz and sponsor value.' },
      ]
    },
    features: {
      title: 'Feature highlights',
      cards: [
        { title: 'Verifiable certificates', desc: 'Event‑branded, time + bib + category, cryptographically verifiable.' },
        { title: 'Frictionless claiming', desc: 'Email/QR flows with wallet abstraction. One tap; optional wallet later.' },
        { title: 'Organizer analytics', desc: 'Claim rate, share rate, and engagement stats right out of the box.' },
      ]
    },
    how: {
      title: 'How it works',
      steps: [
        { h: 'Connect results', p: 'CSV import or live sync from MYLAPS / RACE RESULT / API.' },
        { h: 'Set your template', p: 'Pick layout & fields; add sponsor placements.' },
        { h: 'Issue & share', p: 'Participants claim by email/QR and share anywhere.' },
      ]
    },
    integrations: {
      title: 'Integrations',
      providers: [
        { name: 'MYLAPS / Sporthive', note: 'Timing feeds' },
        { name: 'RACE RESULT', note: 'Timing feeds' },
        { name: 'Strava / Garmin', note: 'Athlete context' },
        { name: 'Tezos', note: 'Low‑fee chain' },
      ]
    },
    testimonials: {
      title: 'What finishers say',
      items: [
        { quote: 'Crossing the line was unforgettable—and now it’s officially on the record. I added my certificate to LinkedIn. It’s proof I’ll keep forever.', author: 'Aude Le Roy' },
        { quote: 'Thrived turned each of my marathon finishes into a verifiable certificate I can share and keep forever.', author: 'Pierre Corre' },
      ]
    },
    pricing: {
      title: 'Pricing & plans',
      kicker: 'We tailor plans to your event size, integrations, and support needs.',
      plans: [
        { name: 'Launch', for: 'Single races', cta: 'Request pricing', features: [
          'Verifiable finisher certificates (event‑branded)',
          'Share pages + social preview links',
          'CSV import or timing feed (MYLAPS / RACE RESULT)',
          'GDPR‑aligned data handling (no PII on‑chain)',
          'Basic analytics dashboard'] },
        { name: 'Scale', for: 'Series / growth', cta: 'Request pricing', features: [
          'Everything in Launch',
          'API access & live result syncing',
          'Custom certificate templates',
          'Team seats & roles',
          'Priority race‑week support',
          'Sponsor link placements'] },
        { name: 'Enterprise', for: 'Major events', cta: 'Talk to sales', features: [
          'Everything in Scale',
          'SSO (SAML/SCIM) & access controls',
          'Advanced analytics & exports',
          'Uptime & incident comms',
          'Custom integrations / onboarding',
          'Dedicated success manager'] },
      ],
      note: 'Service terms and commercial details are finalized in a meeting.'
    },
    faq: {
      title: 'Frequently asked questions',
      qs: [
        { q: 'Do athletes need a wallet?', a: 'No. Claiming works via QR/email; a wallet is optional.' },
        { q: 'Is personal data written on‑chain?', a: 'No. We never store PII on‑chain.' },
        { q: 'Which timing systems are supported?', a: 'MYLAPS, RACE RESULT, or CSV/API.' },
        { q: 'How long does setup take?', a: 'Most organizers can publish after a quick configuration session.' },
        { q: 'Can we white‑label the certificates?', a: 'Yes—event branding is supported by design.' },
      ]
    },
    legal: {
      title: 'Legal & Security (overview)',
      blocks: [
        { h: 'Roles & bases', items: ['Processor for organizer data','Controller for account/analytics','Contract + Legitimate interests + Consent'] },
        { h: 'Design for privacy', items: ['No PII on‑chain','Non‑transferable tokens','Revocation/hide in UI','EU data residency options'] },
        { h: 'Security', items: ['Encryption in transit/at rest','SSO/MFA for staff','Audit logging','Incident response & breach notice'] },
      ],
      note: 'Full Privacy, Terms, DPA summary, and Cookie Policy available on request.'
    },
    contact: { title: 'Request pricing or book a demo' },
    form: {
      iAmInterestedIn: 'I’m interested in…',
      name: 'Full name', email: 'Work email', org: 'Organization / Event', role: 'Role',
      country: 'Country', eventType: 'Event type', size: 'Expected finishers', timing: 'Timing system', otherCsv: 'Other / CSV', goLive: 'Desired go‑live (MM/YYYY)',
      message: 'Message', placeholder: 'Share your event size, date(s), and timing provider…',
      consent: 'I agree to be contacted about Thrived.',
      submit: 'Send request', success: 'Thanks! We’ll follow up shortly.',
      roleOptions: [
        {label:'Organizer', value:'organizer'}, {label:'Timing partner', value:'timing'}, {label:'Sponsor', value:'sponsor'}, {label:'Other', value:'other'}
      ],
      countryOptions: [
        {label:'France', value:'FR'}, {label:'Belgium', value:'BE'}, {label:'Switzerland', value:'CH'}, {label:'United Kingdom', value:'UK'}, {label:'Other', value:'OTHER'}
      ],
      eventTypeOptions: [
        {label:'Marathon', value:'marathon'}, {label:'Half marathon', value:'half'}, {label:'Trail/Ultra', value:'trail'}, {label:'Triathlon', value:'tri'}, {label:'Hyrox/OCR', value:'ocr'}, {label:'Other', value:'other'}
      ],
      sizeOptions: [
        {label:'< 1,000', value:'lt1k'}, {label:'1–5k', value:'1to5k'}, {label:'5–10k', value:'5to10k'}, {label:'10k+', value:'gt10k'}
      ],
    },
    footer: { rights: 'All rights reserved.' },
    modal: { pricingTitle: 'Request pricing', demoTitle: 'Book a demo', kicker: 'Share a few details and we’ll tailor the plan to your event.' }
  },
  fr: {
    tagline: 'Terminez. C’est vérifié.',
    nav: { how: 'Fonctionnement', integrations: 'Intégrations', pricing: 'Tarifs', contact: 'Contact' },
    cta: { requestPricing: 'Demander un tarif', bookDemo: 'Demander une démo', demoShort: 'Démo', seeHow: 'Découvrir' },
    hero: {
      h1: 'Transformez chaque arrivée en certificat finisher vérifiable',
      sub: 'Aux couleurs de l’organisateur, sans wallet, vérifiable instantanément—enregistré on‑chain et prêt à être partagé.',
      trust: 'Conforme RGPD • Claim sans wallet • Natif chronométrage'
    },
    pso: {
      title: 'Du problème → à la solution → au résultat',
      cards: [
        { title: 'Des résultats qui disparaissent', body: 'PDFs et anciennes pages se perdent. Thrived garde les arrivées “on the record”.' },
        { title: 'Une preuve fiable', body: 'Certificats infalsifiables et vérifiables—aucune donnée perso on‑chain.' },
        { title: 'Une portée durable', body: 'Des médailles partageables qui boostent le post‑course et les sponsors.' },
      ]
    },
    features: {
      title: 'Fonctionnalités clés',
      cards: [
        { title: 'Certificats vérifiables', desc: 'Branding organisateur, temps + dossard + catégorie, preuve cryptographique.' },
        { title: 'Claim sans friction', desc: 'Email/QR avec abstraction de wallet. Un clic; wallet optionnel plus tard.' },
        { title: 'Analytique organisateur', desc: 'Taux de claim, de partage et engagement—prêts à l’emploi.' },
      ]
    },
    how: {
      title: 'Comment ça marche',
      steps: [
        { h: 'Connecter les résultats', p: 'Import CSV ou synchro live depuis MYLAPS / RACE RESULT / API.' },
        { h: 'Personnaliser le modèle', p: 'Choisissez la mise en page et les champs; ajoutez des sponsors.' },
        { h: 'Émettre & partager', p: 'Les participants récupèrent par email/QR et partagent partout.' },
      ]
    },
    integrations: {
      title: 'Intégrations',
      providers: [
        { name: 'MYLAPS / Sporthive', note: 'Flux chrono' },
        { name: 'RACE RESULT', note: 'Flux chrono' },
        { name: 'Strava / Garmin', note: 'Contexte athlète' },
        { name: 'Tezos', note: 'Chaîne à faibles coûts' },
      ]
    },
    testimonials: {
      title: 'Ils témoignent',
      items: [
        { quote: 'Passer la ligne, c’était inoubliable—et maintenant c’est officiellement enregistré. J’ai ajouté mon certificat sur LinkedIn. Une preuve pour toujours.', author: 'Aude Le Roy' },
        { quote: 'Thrived a transformé chacune de mes arrivées en certificat vérifiable que je peux partager et garder à vie.', author: 'Pierre Corre' },
      ]
    },
    pricing: {
      title: 'Tarifs & forfaits',
      kicker: 'Nous adaptons l’offre à la taille de votre événement, à vos intégrations et au support souhaité.',
      plans: [
        { name: 'Launch', for: 'Courses uniques', cta: 'Demander un tarif', features: [
          'Certificats finisher vérifiables (branding organisateur)',
          'Pages de partage + aperçus sociaux',
          'Import CSV ou flux chrono (MYLAPS / RACE RESULT)',
          'Données perso hors‑chaîne (conforme RGPD)',
          'Tableau de bord analytique basique'] },
        { name: 'Scale', for: 'Séries / croissance', cta: 'Demander un tarif', features: [
          'Tout Launch',
          'Accès API & synchro live',
          'Modèles de certificats personnalisés',
          'Comptes équipe & rôles',
          'Support prioritaire semaine de course',
          'Emplacements sponsor'] },
        { name: 'Enterprise', for: 'Événements majeurs', cta: 'Contacter les ventes', features: [
          'Tout Scale',
          'SSO (SAML/SCIM) & contrôles d’accès',
          'Analytique avancée & exports',
          'Disponibilité & communication incidents',
          'Intégrations / onboarding sur mesure',
          'Customer success dédié'] },
      ],
      note: 'Les détails commerciaux sont finalisés lors d’un échange.'
    },
    faq: {
      title: 'Questions fréquentes',
      qs: [
        { q: 'Faut‑il un wallet ?', a: 'Non. Email/QR suffit; le wallet est optionnel.' },
        { q: 'Des données perso sur la blockchain ?', a: 'Non. Aucune donnée personnelle n’est écrite on‑chain.' },
        { q: 'Systèmes de chrono pris en charge ?', a: 'MYLAPS, RACE RESULT, ou CSV/API.' },
        { q: 'Délai de mise en place ?', a: 'La plupart des organisateurs publient après une courte configuration.' },
        { q: 'Marque blanche ?', a: 'Oui—certificats aux couleurs de l’événement.' },
      ]
    },
    legal: {
      title: 'Juridique & sécurité (aperçu)',
      blocks: [
        { h: 'Rôles & bases', items: ['Sous‑traitant pour les données événement','Responsable pour comptes/analytics','Contrat + Intérêt légitime + Consentement'] },
        { h: 'Privacy by design', items: ['Aucune donnée perso on‑chain','Jetons non transférables','Masquage/révocation dans l’UI','Résidence des données UE'] },
        { h: 'Sécurité', items: ['Chiffrement en transit/au repos','SSO/MFA pour l’équipe','Journalisation','Réponse incident & notification'] },
      ],
      note: 'Politique de confidentialité, CGU, DPA et Cookies disponibles sur demande.'
    },
    contact: { title: 'Demander un tarif ou une démo' },
    form: {
      iAmInterestedIn: 'Je suis intéressé(e) par…',
      name: 'Nom complet', email: 'Email pro', org: 'Organisation / Événement', role: 'Rôle',
      country: 'Pays', eventType: 'Type d’événement', size: 'Nombre de finishers', timing: 'Système de chrono', otherCsv: 'Autre / CSV', goLive: 'Mise en ligne souhaitée (MM/AAAA)',
      message: 'Message', placeholder: 'Taille, date(s) et prestataire de chrono…',
      consent: 'J’accepte d’être contacté au sujet de Thrived.', submit: 'Envoyer la demande', success: 'Merci ! Nous revenons vers vous rapidement.',
      roleOptions: [
        {label:'Organisateur', value:'organizer'}, {label:'Chronométreur', value:'timing'}, {label:'Sponsor', value:'sponsor'}, {label:'Autre', value:'other'}
      ],
      countryOptions: [
        {label:'France', value:'FR'}, {label:'Belgique', value:'BE'}, {label:'Suisse', value:'CH'}, {label:'Royaume‑Uni', value:'UK'}, {label:'Autre', value:'OTHER'}
      ],
      eventTypeOptions: [
        {label:'Marathon', value:'marathon'}, {label:'Semi', value:'half'}, {label:'Trail/Ultra', value:'trail'}, {label:'Triathlon', value:'tri'}, {label:'Hyrox/OCR', value:'ocr'}, {label:'Autre', value:'other'}
      ],
      sizeOptions: [
        {label:'< 1 000', value:'lt1k'}, {label:'1–5k', value:'1to5k'}, {label:'5–10k', value:'5to10k'}, {label:'10k+', value:'gt10k'}
      ],
    },
    footer: { rights: 'Tous droits réservés.' },
    modal: { pricingTitle: 'Demander un tarif', demoTitle: 'Demander une démo', kicker: 'Partagez quelques infos et nous adaptons l’offre à votre événement.' }
  }
};
