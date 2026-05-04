import { useState, useMemo } from 'react';
import { CAR_DATA } from '../data/cars';

function Slider({ label, min, max, step, value, onChange, format }) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className="fin-slider-group">
      <div className="fin-slider-top">
        <span className="fin-slider-label">{label}</span>
        <span className="fin-slider-val">{format(value)}</span>
      </div>
      <div className="fin-slider-wrap">
        <input
          type="range" min={min} max={max} step={step} value={value}
          onChange={e => onChange(Number(e.target.value))}
          className="fin-range"
          style={{ '--pct': `${pct}%` }}
        />
      </div>
    </div>
  );
}

export default function FinanceTab() {
  const [carIdx,    setCar]    = useState(0);
  const [down,      setDown]   = useState(20);       // % down payment
  const [term,      setTerm]   = useState(60);       // months
  const [rate,      setRate]   = useState(5.9);      // APR %
  const [tradeIn,   setTrade]  = useState(0);        // $k trade-in value
  const car = CAR_DATA[carIdx];

  const basePrice  = parseInt(car.price.replace(/[$,]/g, ''));
  const downAmt    = Math.round(basePrice * (down / 100));
  const tradeAmt   = tradeIn * 1000;
  const loanAmt    = basePrice - downAmt - tradeAmt;
  const monthRate  = (rate / 100) / 12;
  const monthly    = loanAmt > 0
    ? Math.round(loanAmt * (monthRate * Math.pow(1 + monthRate, term)) / (Math.pow(1 + monthRate, term) - 1))
    : 0;
  const totalPaid  = monthly * term + downAmt;
  const totalInt   = totalPaid - basePrice + tradeAmt;

  const fmtUSD  = v => `$${v.toLocaleString()}`;
  const fmtPct  = v => `${v}%`;
  const fmtMos  = v => `${v} mo`;
  const fmtK    = v => `$${v}k`;

  return (
    <div className="tab-page finance-page">
      <div className="fin-left">
        <div className="fin-heading">
          <h1 className="fin-title">Finance Calculator</h1>
          <p className="fin-sub">Estimate your monthly payments instantly</p>
        </div>

        {/* Car selector */}
        <div className="fin-car-selector">
          {CAR_DATA.map((c, i) => (
            <button
              key={c.id}
              className={`fin-car-btn ${i === carIdx ? 'active' : ''}`}
              onClick={() => setCar(i)}
            >
              <span className="fin-car-name">{c.name}</span>
              <span className="fin-car-price">{c.price}</span>
            </button>
          ))}
        </div>

        {/* Sliders */}
        <div className="fin-sliders glass" style={{ padding: 24, borderRadius: 'var(--radius-lg)' }}>
          <Slider label="Down Payment" min={5} max={60} step={1}    value={down}    onChange={setDown}    format={v => `${v}% — ${fmtUSD(Math.round(basePrice * v / 100))}`} />
          <Slider label="Loan Term"    min={24} max={84} step={12}  value={term}    onChange={setTerm}    format={fmtMos} />
          <Slider label="APR Interest" min={1.9} max={15} step={0.1} value={rate}  onChange={setRate}    format={fmtPct} />
          <Slider label="Trade-in Value" min={0} max={80} step={1}  value={tradeIn} onChange={setTrade}  format={fmtK} />
        </div>
      </div>

      <div className="fin-right">
        {/* Monthly hero */}
        <div className="fin-hero glass" style={{ padding: 32, borderRadius: 'var(--radius-xl)', border: '1px solid var(--border-glass)' }}>
          <div className="fin-hero-label">ESTIMATED MONTHLY</div>
          <div className="fin-hero-amount">${monthly.toLocaleString()}</div>
          <div className="fin-hero-sub">per month for {term} months</div>

          <div className="fin-breakdown">
            <div className="fin-bd-row">
              <span>Vehicle Price</span>
              <span>{fmtUSD(basePrice)}</span>
            </div>
            <div className="fin-bd-row">
              <span>Down Payment ({down}%)</span>
              <span>− {fmtUSD(downAmt)}</span>
            </div>
            {tradeIn > 0 && (
              <div className="fin-bd-row">
                <span>Trade-in Credit</span>
                <span>− {fmtUSD(tradeAmt)}</span>
              </div>
            )}
            <div className="fin-bd-row">
              <span>Loan Amount</span>
              <span>{fmtUSD(Math.max(loanAmt, 0))}</span>
            </div>
            <div className="fin-bd-row fin-bd-divider" />
            <div className="fin-bd-row">
              <span>Total Interest</span>
              <span style={{ color: '#f87171' }}>{fmtUSD(Math.max(totalInt, 0))}</span>
            </div>
            <div className="fin-bd-row fin-bd-total">
              <span>Total Cost</span>
              <span style={{ background: 'var(--gradient-brand)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{fmtUSD(Math.max(totalPaid, 0))}</span>
            </div>
          </div>
        </div>

        {/* Rate cards */}
        <div className="fin-rate-cards">
          {[
            { label: 'Good Credit',      rate: '3.9%',  term: '72 mo', monthly: Math.round((basePrice - downAmt - tradeAmt) * (0.039/12/100 * Math.pow(1+0.039/12/100,72)) / (Math.pow(1+0.039/12/100,72)-1)) },
            { label: 'Standard',         rate: '5.9%',  term: '60 mo' },
            { label: 'Extended',         rate: '7.4%',  term: '84 mo' },
          ].map((r, i) => (
            <div key={i} className="fin-rate-card glass">
              <div className="fin-rate-label">{r.label}</div>
              <div className="fin-rate-apr">{r.rate} APR</div>
              <div className="fin-rate-term">{r.term}</div>
            </div>
          ))}
        </div>

        <button className="btn-primary" style={{ width: '100%', padding: 16, fontSize: 15 }}>
          Apply for Financing →
        </button>
      </div>
    </div>
  );
}
