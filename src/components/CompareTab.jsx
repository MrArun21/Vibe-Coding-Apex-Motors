import { useState } from 'react';
import { CAR_DATA } from '../data/cars';

const STAT_LABELS = {
  zeroToSixty: '0–100 km/h',
  topSpeed:    'Top Speed',
  downforce:   'Downforce',
  braking:     'Braking',
};

function Bar({ val, max, color }) {
  const pct = Math.min((parseFloat(val) / max) * 100, 100);
  return (
    <div className="cmp-bar-track">
      <div className="cmp-bar-fill" style={{ width: `${pct}%`, background: color }} />
    </div>
  );
}

export default function CompareTab() {
  const [leftIdx,  setLeft]  = useState(0);
  const [rightIdx, setRight] = useState(1);
  const left  = CAR_DATA[leftIdx];
  const right = CAR_DATA[rightIdx];

  const statRows = left.stats.map((s, i) => ({ ...s, rightStat: right.stats[i] }));

  const perfRows = Object.entries(left.performance).map(([k, v]) => ({
    label: STAT_LABELS[k] || k,
    leftVal:  v,
    rightVal: right.performance[k],
  }));

  return (
    <div className="tab-page compare-page">
      <div className="cmp-header">
        <h1 className="cmp-title">Compare Models</h1>
        <p className="cmp-sub">Select two models to compare side by side</p>
      </div>

      {/* Selectors */}
      <div className="cmp-selectors">
        <div className="cmp-selector-group">
          {CAR_DATA.map((c, i) => (
            <button
              key={c.id}
              className={`cmp-selector-btn ${i === leftIdx ? 'active-left' : ''}`}
              onClick={() => setLeft(i)}
              disabled={i === rightIdx}
            >{c.name}</button>
          ))}
        </div>
        <div className="cmp-vs">VS</div>
        <div className="cmp-selector-group">
          {CAR_DATA.map((c, i) => (
            <button
              key={c.id}
              className={`cmp-selector-btn ${i === rightIdx ? 'active-right' : ''}`}
              onClick={() => setRight(i)}
              disabled={i === leftIdx}
            >{c.name}</button>
          ))}
        </div>
      </div>

      <div className="cmp-body">
        {/* Left car hero */}
        <div className="cmp-car-hero" style={{ borderColor: left.colors[0] + '66' }}>
          <div className="cmp-hero-emoji">🏎️</div>
          <div className="car-brand-badge">{left.brand}</div>
          <div className="cmp-hero-name">{left.name}</div>
          <div className="cmp-hero-price" style={{ color: left.colors[0] }}>{left.price}</div>
          <div className="feature-pills" style={{ justifyContent: 'center' }}>
            {left.features.map(f => <span key={f} className="feature-pill">{f}</span>)}
          </div>
        </div>

        {/* Stats comparison */}
        <div className="cmp-stats-col">
          {/* Big stat cards */}
          <div className="cmp-stat-rows">
            {statRows.map((s, i) => (
              <div key={i} className="cmp-stat-row">
                <div className="cmp-stat-val" style={{ color: left.colors[0] || '#ff6b00' }}>
                  {s.value}<span className="cmp-stat-unit">{s.unit}</span>
                </div>
                <div className="cmp-stat-label">{s.label}</div>
                <div className="cmp-stat-val" style={{ color: right.colors[0] || '#00c3ff' }}>
                  {s.rightStat.value}<span className="cmp-stat-unit">{s.rightStat.unit}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Performance bars */}
          <div className="cmp-perf-section">
            <div className="section-label" style={{ textAlign: 'center', marginBottom: 12 }}>Performance Metrics</div>
            {perfRows.map((row, i) => {
              const lNum = parseFloat(row.leftVal);
              const rNum = parseFloat(row.rightVal);
              const max  = Math.max(lNum, rNum) * 1.1;
              // lower is better for 0-100 and braking
              const lBetter = row.label.includes('0–') || row.label.includes('Braking')
                ? lNum <= rNum : lNum >= rNum;
              return (
                <div key={i} className="cmp-perf-row">
                  <div className="cmp-perf-label">{row.label}</div>
                  <div className="cmp-bars">
                    <div className="cmp-bar-wrap cmp-bar-left">
                      <span className="cmp-bar-num" style={{ color: left.colors[0] }}>{row.leftVal}</span>
                      <Bar val={lNum} max={max} color={lBetter ? '#22c55e' : left.colors[0]} />
                    </div>
                    <div className="cmp-bar-wrap cmp-bar-right">
                      <Bar val={rNum} max={max} color={!lBetter ? '#22c55e' : right.colors[0]} />
                      <span className="cmp-bar-num" style={{ color: right.colors[0] }}>{row.rightVal}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Spec table */}
          <div className="cmp-spec-table">
            {Object.entries(left.specs).map(([k, v]) => (
              <div key={k} className="cmp-spec-row">
                <span className="cmp-spec-val" style={{ color: left.colors[0] }}>{v}</span>
                <span className="cmp-spec-key">{k.charAt(0).toUpperCase() + k.slice(1)}</span>
                <span className="cmp-spec-val" style={{ color: right.colors[0] }}>{right.specs[k]}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right car hero */}
        <div className="cmp-car-hero" style={{ borderColor: right.colors[0] + '66' }}>
          <div className="cmp-hero-emoji">🏎️</div>
          <div className="car-brand-badge" style={{ background: right.colors[0] }}>{right.brand}</div>
          <div className="cmp-hero-name">{right.name}</div>
          <div className="cmp-hero-price" style={{ color: right.colors[0] }}>{right.price}</div>
          <div className="feature-pills" style={{ justifyContent: 'center' }}>
            {right.features.map(f => <span key={f} className="feature-pill">{f}</span>)}
          </div>
        </div>
      </div>
    </div>
  );
}
