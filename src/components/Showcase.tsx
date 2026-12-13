import { useEffect, useRef, useState, type ReactNode } from 'react';

/*
 * Working previews of components I built. Each one is rebuilt for this page in React with made-up data,
 * styled after Lightning, so you can use it rather than read about it. No client code or data is used.
 */

const money = (n: number) => 'R ' + n.toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function Demo({ tag, where, what, children, wide }: { tag: string; where: string; what: string; children: ReactNode; wide?: boolean }) {
  return (
    <article className={`demo${wide ? ' demo-wide' : ''}`} data-reveal>
      <header className="demo-head">
        <p className="demo-tag">
          &lt;c-{tag}&gt;
        </p>
        <p className="demo-where">{where}</p>
      </header>
      <div className="demo-stage">{children}</div>
      <p className="demo-what">{what}</p>
    </article>
  );
}

/* ── 1. signature pad ── */
function SignaturePad() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState<'draw' | 'type'>('draw');
  const [typed, setTyped] = useState('');
  const [inked, setInked] = useState(false);
  const [adopted, setAdopted] = useState(false);

  useEffect(() => {
    const c = ref.current;
    if (!c || mode !== 'draw') return;
    const ctx = c.getContext('2d')!;
    const fit = () => {
      const r = c.getBoundingClientRect();
      const dpr = Math.min(devicePixelRatio || 1, 2);
      c.width = r.width * dpr;
      c.height = r.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.lineWidth = 2.2;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = '#032d60';
    };
    fit();
    let down = false;
    let last: [number, number] = [0, 0];
    const pos = (e: PointerEvent): [number, number] => {
      const r = c.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top];
    };
    const start = (e: PointerEvent) => {
      down = true;
      last = pos(e);
      c.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!down) return;
      const p = pos(e);
      ctx.beginPath();
      ctx.moveTo(...last);
      ctx.lineTo(...p);
      ctx.stroke();
      last = p;
      setInked(true);
    };
    const end = () => (down = false);
    c.addEventListener('pointerdown', start);
    c.addEventListener('pointermove', move);
    c.addEventListener('pointerup', end);
    c.addEventListener('pointercancel', end);
    return () => {
      c.removeEventListener('pointerdown', start);
      c.removeEventListener('pointermove', move);
      c.removeEventListener('pointerup', end);
      c.removeEventListener('pointercancel', end);
    };
  }, [mode, adopted]);

  const clear = () => {
    const c = ref.current;
    c?.getContext('2d')?.clearRect(0, 0, c.width, c.height);
    setInked(false);
    setTyped('');
    setAdopted(false);
  };
  const ready = mode === 'draw' ? inked : typed.trim().length > 1;

  return (
    <div className="lx-card">
      <div className="lx-card-h">
        <span className="lx-icon lx-i-sign" aria-hidden="true">✎</span>
        <div>
          <p className="lx-title">Sign: Service Agreement 2026-014</p>
          <p className="lx-sub">Signer 2 of 2 · Thandi Nkosi</p>
        </div>
      </div>
      {adopted ? (
        <div className="lx-success" role="status">
          <b>Signature adopted.</b> The document is sealed and the audit trail is updated.
          <button type="button" className="lx-btn lx-btn-link" onClick={clear}>
            Start again
          </button>
        </div>
      ) : (
        <>
          <div className="lx-seg" role="tablist" aria-label="Signature method">
            {(['draw', 'type'] as const).map((m) => (
              <button key={m} type="button" role="tab" aria-selected={mode === m} onClick={() => setMode(m)}>
                {m === 'draw' ? 'Draw' : 'Type'}
              </button>
            ))}
          </div>
          {mode === 'draw' ? (
            <canvas ref={ref} className="lx-pad" aria-label="Signature pad. Draw your signature with a mouse, pen or finger, or switch to Type." />
          ) : (
            <div className="lx-typed">
              <label className="lx-label" htmlFor="sig-typed">
                Full name
              </label>
              <input id="sig-typed" className="lx-input" value={typed} onChange={(e) => setTyped(e.target.value)} placeholder="Type your name" />
              <p className="lx-script" aria-hidden="true">
                {typed || 'Your signature'}
              </p>
            </div>
          )}
          <div className="lx-actions">
            <button type="button" className="lx-btn" onClick={clear}>
              Clear
            </button>
            <button type="button" className="lx-btn lx-btn-brand" disabled={!ready} onClick={() => setAdopted(true)}>
              Adopt and sign
            </button>
          </div>
        </>
      )}
    </div>
  );
}

/* ── 2. quote line editor ── */
type Line = { id: number; product: string; qty: number; price: number; disc: number };
const START_LINES: Line[] = [
  { id: 1, product: 'Linear LED 1200 mm, 4000K', qty: 40, price: 1450, disc: 5 },
  { id: 2, product: 'Recessed downlight, IP65', qty: 120, price: 389, disc: 10 },
  { id: 3, product: 'DALI driver, 2-channel', qty: 40, price: 612, disc: 0 },
];
function QuoteLineEditor() {
  const [lines, setLines] = useState(START_LINES);
  const set = (id: number, k: 'qty' | 'disc', v: number) =>
    setLines((ls) => ls.map((l) => (l.id === id ? { ...l, [k]: Math.max(0, k === 'disc' ? Math.min(60, v) : Math.min(9999, v)) } : l)));
  const net = (l: Line) => l.qty * l.price * (1 - l.disc / 100);
  const total = lines.reduce((t, l) => t + net(l), 0);
  const maxDisc = Math.max(...lines.map((l) => l.disc));
  const route = maxDisc > 20 ? 'Finance director' : maxDisc > 12 ? 'Sales manager' : null;

  return (
    <div className="lx-card">
      <div className="lx-card-h">
        <span className="lx-icon lx-i-quote" aria-hidden="true">Q</span>
        <div>
          <p className="lx-title">Quote Q-00418 · Office fit-out</p>
          <p className="lx-sub">Edit quantity or discount. Totals and approval routing update as you type.</p>
        </div>
      </div>
      <div className="lx-table-wrap">
        <table className="lx-table">
          <thead>
            <tr>
              <th scope="col">Product</th>
              <th scope="col">Qty</th>
              <th scope="col">Unit</th>
              <th scope="col">Disc %</th>
              <th scope="col">Net</th>
            </tr>
          </thead>
          <tbody>
            {lines.map((l) => (
              <tr key={l.id} className={l.disc > 12 ? 'flag' : undefined}>
                <th scope="row">{l.product}</th>
                <td>
                  <input type="number" className="lx-cell" aria-label={`Quantity, ${l.product}`} value={l.qty} onChange={(e) => set(l.id, 'qty', +e.target.value)} />
                </td>
                <td>{money(l.price)}</td>
                <td>
                  <input type="number" className="lx-cell" aria-label={`Discount percent, ${l.product}`} value={l.disc} onChange={(e) => set(l.id, 'disc', +e.target.value)} />
                </td>
                <td className="num">{money(net(l))}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="lx-foot" aria-live="polite">
        <p className={`lx-badge ${route ? 'warn' : 'ok'}`}>{route ? `Needs approval: ${route}` : 'Within pricing policy'}</p>
        <p className="lx-total">
          Total <b>{money(total)}</b>
        </p>
      </div>
    </div>
  );
}

/* ── 3. approval chain ── */
function ApprovalCard() {
  const [state, setState] = useState<'pending' | 'approved' | 'rejected'>('pending');
  const [rejecting, setRejecting] = useState(false);
  const [note, setNote] = useState('');
  const steps = [
    { who: 'Naledi K.', role: 'Leasing manager', st: 'approved', when: 'Mon 09:14' },
    { who: 'You', role: 'Regional director', st: state === 'pending' ? 'current' : state, when: state === 'pending' ? 'Waiting' : 'Just now' },
    { who: 'Pieter V.', role: 'Finance', st: state === 'approved' ? 'current' : 'waiting', when: state === 'approved' ? 'Waiting' : '–' },
  ];
  const reset = () => {
    setState('pending');
    setRejecting(false);
    setNote('');
  };
  return (
    <div className="lx-card">
      <div className="lx-card-h">
        <span className="lx-icon lx-i-appr" aria-hidden="true">✓</span>
        <div>
          <p className="lx-title">Lease renewal · Unit 4B, Rosebank</p>
          <p className="lx-sub">36 months · escalation 7.5% · R 182,400 / month</p>
        </div>
      </div>
      <ol className="lx-chain">
        {steps.map((s) => (
          <li key={s.role} className={`st-${s.st}`}>
            <span className="lx-dot" aria-hidden="true" />
            <span className="lx-who">
              {s.who} <small>{s.role}</small>
            </span>
            <span className="lx-when">
              {s.st === 'approved' ? 'Approved' : s.st === 'rejected' ? 'Rejected' : s.st === 'current' ? 'Pending' : 'Not started'} · {s.when}
            </span>
          </li>
        ))}
      </ol>
      <div aria-live="polite">
        {state === 'pending' && !rejecting && (
          <div className="lx-actions">
            <button type="button" className="lx-btn lx-btn-danger-o" onClick={() => setRejecting(true)}>
              Reject
            </button>
            <button type="button" className="lx-btn lx-btn-brand" onClick={() => setState('approved')}>
              Approve
            </button>
          </div>
        )}
        {state === 'pending' && rejecting && (
          <div className="lx-reject">
            <label className="lx-label" htmlFor="rej-note">
              Reason for rejecting <span className="req">*</span>
            </label>
            <textarea id="rej-note" className="lx-input" rows={2} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Required. The submitter sees this." />
            <div className="lx-actions">
              <button type="button" className="lx-btn" onClick={() => setRejecting(false)}>
                Cancel
              </button>
              <button type="button" className="lx-btn lx-btn-danger" disabled={note.trim().length < 5} onClick={() => setState('rejected')}>
                Confirm rejection
              </button>
            </div>
          </div>
        )}
        {state !== 'pending' && (
          <div className={state === 'approved' ? 'lx-success' : 'lx-error'} role="status">
            <b>{state === 'approved' ? 'Approved.' : 'Rejected.'}</b>{' '}
            {state === 'approved' ? 'Routed to Finance and posted to the deal channel in Slack.' : 'Sent back to the submitter with your reason.'}
            <button type="button" className="lx-btn lx-btn-link" onClick={reset}>
              Reset demo
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ── 4. booking calendar ── */
const BOOKED = new Set([3, 4, 5, 11, 12, 18, 19, 20, 21, 27]);
const NIGHTLY = 2150;
function BookingCalendar() {
  const [from, setFrom] = useState<number | null>(8);
  const [to, setTo] = useState<number | null>(10);
  const days = 30;
  const lead = 2; // the month starts on a Wednesday
  const clash = (a: number, b: number) => {
    for (let d = a; d < b; d++) if (BOOKED.has(d)) return true;
    return false;
  };
  const pick = (d: number) => {
    if (BOOKED.has(d)) return;
    if (from === null || to !== null || d <= from) {
      setFrom(d);
      setTo(null);
    } else if (!clash(from, d)) setTo(d);
    else {
      setFrom(d);
      setTo(null);
    }
  };
  const nights = from !== null && to !== null ? to - from : 0;
  return (
    <div className="lx-card">
      <div className="lx-card-h">
        <span className="lx-icon lx-i-cal" aria-hidden="true">▦</span>
        <div>
          <p className="lx-title">Lodge availability · Riverside suite</p>
          <p className="lx-sub">Choose check-in, then check-out. Booked nights are blocked.</p>
        </div>
      </div>
      <p className="lx-month">November 2026</p>
      <div className="lx-cal" role="group" aria-label="November 2026">
        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
          <span key={i} className="lx-dow" aria-hidden="true">
            {d}
          </span>
        ))}
        {Array.from({ length: lead }, (_, i) => (
          <span key={`e${i}`} />
        ))}
        {Array.from({ length: days }, (_, i) => {
          const d = i + 1;
          const booked = BOOKED.has(d);
          const inRange = from !== null && to !== null && d > from && d < to;
          const edge = d === from || d === to;
          return (
            <button
              key={d}
              type="button"
              className={`lx-day${booked ? ' booked' : ''}${inRange ? ' range' : ''}${edge ? ' edge' : ''}`}
              disabled={booked}
              aria-pressed={edge || inRange}
              aria-label={`${d} November${booked ? ', booked' : ''}`}
              onClick={() => pick(d)}
            >
              {d}
            </button>
          );
        })}
      </div>
      <div className="lx-foot" aria-live="polite">
        <p className="lx-sub">{nights ? `${from} to ${to} Nov · ${nights} night${nights > 1 ? 's' : ''}` : from ? `Check-in ${from} Nov · pick check-out` : 'Pick check-in'}</p>
        <p className="lx-total">
          <b>{nights ? money(nights * NIGHTLY) : '–'}</b>
        </p>
      </div>
    </div>
  );
}

/* ── 5. KYC document checklist ── */
const DOCS = ['Certified ID copy', 'Proof of address (< 3 months)', 'Company registration (CIPC)', 'Bank confirmation letter', 'Board resolution'];
function DocumentChecklist() {
  const [got, setGot] = useState<Set<number>>(new Set([0]));
  const [busy, setBusy] = useState<number | null>(null);
  const upload = (i: number) => {
    setBusy(i);
    setTimeout(() => {
      setGot((g) => new Set(g).add(i));
      setBusy(null);
    }, 700);
  };
  const pct = Math.round((got.size / DOCS.length) * 100);
  return (
    <div className="lx-card">
      <div className="lx-card-h">
        <span className="lx-icon lx-i-kyc" aria-hidden="true">ID</span>
        <div>
          <p className="lx-title">Onboarding · Required documents</p>
          <p className="lx-sub">Applicant: Mokoena Logistics (Pty) Ltd</p>
        </div>
      </div>
      <div className="lx-progress" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Documents received">
        <span style={{ width: `${pct}%` }} />
      </div>
      <p className="lx-sub lx-pct">
        {got.size} of {DOCS.length} received{got.size === DOCS.length ? ' · ready for KYC review' : ''}
      </p>
      <ul className="lx-docs">
        {DOCS.map((d, i) => (
          <li key={d} className={got.has(i) ? 'done' : undefined}>
            <span className="lx-check" aria-hidden="true">
              {got.has(i) ? '✓' : ''}
            </span>
            <span className="lx-doc">{d}</span>
            {got.has(i) ? (
              <span className="lx-pill">Received</span>
            ) : (
              <button type="button" className="lx-btn lx-btn-sm" onClick={() => upload(i)} disabled={busy !== null}>
                {busy === i ? 'Uploading…' : 'Upload'}
              </button>
            )}
          </li>
        ))}
      </ul>
      {got.size > 1 && (
        <button type="button" className="lx-btn lx-btn-link" onClick={() => setGot(new Set([0]))}>
          Reset demo
        </button>
      )}
    </div>
  );
}

/* ── 6. journey tracker (path) ── */
const STAGES = [
  { name: 'Application', note: 'Form submitted by the client portal. Products selected: business current account, card.' },
  { name: 'Documents', note: 'Five documents requested. The checklist chases what is missing by email.' },
  { name: 'KYC review', note: 'Analyst checks the documents. Risk rating sets how deep the review goes.' },
  { name: 'Credit', note: 'Credit paper raised and approved in sequence. Amendments keep a version history.' },
  { name: 'Activation', note: 'Accounts opened, welcome pack generated as a PDF, journey closed.' },
];
function JourneyTracker() {
  const [cur, setCur] = useState(2);
  const [view, setView] = useState(2);
  return (
    <div className="lx-card">
      <div className="lx-card-h">
        <span className="lx-icon lx-i-path" aria-hidden="true">➜</span>
        <div>
          <p className="lx-title">Client journey · Business banking</p>
          <p className="lx-sub">Click a stage to read it. Mark the current one complete to move on.</p>
        </div>
      </div>
      <ol className="lx-path">
        {STAGES.map((s, i) => (
          <li key={s.name} className={i < cur ? 'complete' : i === cur ? 'current' : undefined}>
            <button type="button" aria-current={i === cur ? 'step' : undefined} aria-pressed={view === i} onClick={() => setView(i)}>
              {i < cur ? '✓ ' : ''}
              {s.name}
            </button>
          </li>
        ))}
      </ol>
      <div className="lx-guide" aria-live="polite">
        <p className="lx-label">
          {STAGES[view].name} · {view < cur ? 'Complete' : view === cur ? 'In progress' : 'Not started'}
        </p>
        <p>{STAGES[view].note}</p>
      </div>
      <div className="lx-actions">
        <button
          type="button"
          className="lx-btn"
          onClick={() => {
            setCur(2);
            setView(2);
          }}
        >
          Reset
        </button>
        <button
          type="button"
          className="lx-btn lx-btn-brand"
          disabled={cur >= STAGES.length}
          onClick={() => {
            const n = Math.min(cur + 1, STAGES.length);
            setCur(n);
            setView(Math.min(n, STAGES.length - 1));
          }}
        >
          {cur >= STAGES.length ? 'Journey complete' : 'Mark stage complete'}
        </button>
      </div>
    </div>
  );
}

export function Showcase() {
  return (
    <section className="showcase wrap" aria-labelledby="showcase-title">
      <p className="kicker" data-reveal>
        <span className="k-num">03</span> Components, running
      </p>
      <div className="wall-head">
        <h2 id="showcase-title" className="display" data-reveal>
          Don’t read about them. <em className="ital">Use them.</em>
        </h2>
        <p className="wall-intro" data-reveal>
          Six of the components below, rebuilt for this page so you can click, type and draw on them. The data is made up and the
          client code stays with the client: what you’re trying is the behaviour I built.
        </p>
      </div>
      <div className="demos">
        <Demo tag="quote-line-editor" where="Lighting manufacturer · Quoting" what="Inline editing with live totals and discount-based approval routing." wide>
          <QuoteLineEditor />
        </Demo>
        <Demo tag="signature-pad" where="Agreement Cloud · eSignature" what="Draw or type a signature; adopting it seals the document.">
          <SignaturePad />
        </Demo>
        <Demo tag="approval-decision" where="Property leasing · Approvals" what="Sequential approvals. A rejection can’t go through without a reason.">
          <ApprovalCard />
        </Demo>
        <Demo tag="booking-calendar" where="Hospitality · Lodge bookings" what="Range selection that refuses to cross a booked night, priced as you pick.">
          <BookingCalendar />
        </Demo>
        <Demo tag="document-checklist" where="KYC Scanner · Onboarding" what="Required documents with upload state and a progress gate for review.">
          <DocumentChecklist />
        </Demo>
        <Demo tag="journey-tracker" where="Investment bank · Client journey" what="A stage path you can read back through, with a guided next step." wide>
          <JourneyTracker />
        </Demo>
      </div>
    </section>
  );
}
