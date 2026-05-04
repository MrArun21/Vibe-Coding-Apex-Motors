import { useState, useEffect } from 'react';
import './index.css';
import './App.css';
import CarScene      from './components/CarScene';
import ConfigureTab  from './components/ConfigureTab';
import CompareTab    from './components/CompareTab';
import FinanceTab    from './components/FinanceTab';
import { CAR_DATA }  from './data/cars';

const NAV = ['Showroom', 'Configure', 'Compare', 'Finance'];

export default function App() {
  const [page,        setPage]    = useState('Showroom');
  const [activeCar,   setActiveCar] = useState(0);
  const [activeColor, setColor]   = useState(CAR_DATA[0].defaultColor);
  const [specTab,     setSpecTab] = useState('specs');
  const [loaded,      setLoaded]  = useState(false);
  const [animKey,     setAnimKey] = useState(0);
  const car = CAR_DATA[activeCar];

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 2200);
    return () => clearTimeout(t);
  }, []);

  const handleCarChange = (idx) => {
    setActiveCar(idx);
    setColor(CAR_DATA[idx].defaultColor);
    setAnimKey(k => k + 1);
  };

  const handleNav = (tab) => {
    setPage(tab);
    // keep activeCar in sync when jumping to configure
    if (tab === 'Configure') setAnimKey(k => k + 1);
  };

  return (
    <>
      {/* Loading Screen */}
      <div className={`loading-screen ${loaded ? 'hidden' : ''}`}>
        <div style={{ fontSize: 40, marginBottom: 8 }}>🏎️</div>
        <div className="loading-logo">APEX MOTORS</div>
        <div className="loading-bar-wrapper"><div className="loading-bar" /></div>
        <div className="loading-text">Preparing Showroom</div>
      </div>

      <div className="showroom">
        {/* Ambient */}
        <div className="ambient-bg">
          <div className="ambient-orb orb1" />
          <div className="ambient-orb orb2" />
          <div className="ambient-orb orb3" />
        </div>

        {/* 3D Canvas (always rendered, hidden behind other tabs) */}
        <div className="canvas-wrapper" style={{ display: page === 'Showroom' ? 'block' : 'none' }}>
          <CarScene key={animKey} carData={car} color={activeColor} />
        </div>

        {/* ── Header ── */}
        <header className="header">
          <div className="logo">
            <div className="logo-icon">🏎</div>
            <div className="logo-text">APEX <span>MOTORS</span></div>
          </div>
          <nav className="header-nav">
            {NAV.map(tab => (
              <button
                key={tab}
                id={`nav-${tab.toLowerCase()}`}
                className={`nav-btn ${page === tab ? 'active' : ''}`}
                onClick={() => handleNav(tab)}
              >{tab}</button>
            ))}
          </nav>
          <div className="header-actions">
            <button className="action-btn" title="Search">🔍</button>
            <button className="action-btn" title="Wishlist">♡</button>
            <button className="cta-btn" onClick={() => handleNav('Finance')}>Book a Drive</button>
          </div>
        </header>

        {/* ── Showroom page ── */}
        {page === 'Showroom' && (
          <>
            {/* Left panel */}
            <aside className="car-panel">
              {CAR_DATA.map((c, idx) => (
                <div
                  key={c.id}
                  className={`car-card ${idx === activeCar ? 'active' : ''}`}
                  onClick={() => handleCarChange(idx)}
                  id={`car-card-${idx}`}
                >
                  <div className="car-card-inner">
                    <div className="car-thumb">
                      <span style={{ fontSize: 28 }}>🏎️</span>
                      <div className="car-thumb-glow" style={{ background: `radial-gradient(circle, ${c.colors[0]}33, transparent 70%)` }} />
                    </div>
                    <div className="car-card-name">{c.name}</div>
                    <div className="car-card-brand">{c.brand}</div>
                    <div className="car-card-price">{c.price}</div>
                  </div>
                  {idx === activeCar && <div className="active-indicator" />}
                </div>
              ))}
            </aside>

            {/* Right info panel */}
            <aside className="info-panel" key={animKey}>
              <div className="car-title-section car-info-enter">
                <div className="car-brand-badge">{car.brand}</div>
                <div className="car-main-name">{car.name}</div>
                <div className="car-main-year">{car.year} MODEL YEAR</div>
                <div className="car-main-price">{car.price}</div>
                <div className="car-main-price-sub">{car.priceNote}</div>
                <div className="feature-pills">
                  {car.features.map(f => <span key={f} className="feature-pill">{f}</span>)}
                </div>
              </div>

              <div className="stats-grid car-info-enter" style={{ animationDelay: '0.05s' }}>
                {car.stats.map((s, i) => (
                  <div key={i} className="stat-card">
                    <div className="stat-icon">{s.icon}</div>
                    <div className="stat-value">{s.value}</div>
                    <div className="stat-unit">{s.unit}</div>
                    <div className="stat-label">{s.label}</div>
                  </div>
                ))}
              </div>

              <div className="color-section car-info-enter" style={{ animationDelay: '0.1s' }}>
                <div className="section-label">Exterior Color</div>
                <div className="color-swatches">
                  {car.colors.map((c, i) => (
                    <div
                      key={i}
                      className={`color-swatch ${activeColor === c ? 'active' : ''}`}
                      style={{ background: c }}
                      onClick={() => setColor(c)}
                      id={`color-swatch-${i}`}
                    />
                  ))}
                </div>
              </div>

              <div className="spec-tabs car-info-enter" style={{ animationDelay: '0.15s' }}>
                <div className="spec-tab-header">
                  {['specs', 'performance'].map(t => (
                    <button
                      key={t}
                      className={`spec-tab-btn ${specTab === t ? 'active' : ''}`}
                      onClick={() => setSpecTab(t)}
                      id={`tab-${t}`}
                    >
                      {t === 'specs' ? 'Specs' : 'Perf.'}
                    </button>
                  ))}
                </div>
                <div className="spec-tab-content">
                  {specTab === 'specs' && Object.entries(car.specs).map(([k, v]) => (
                    <div key={k} className="spec-row">
                      <span className="spec-key">{k.charAt(0).toUpperCase() + k.slice(1)}</span>
                      <span className="spec-val">{v}</span>
                    </div>
                  ))}
                  {specTab === 'performance' && Object.entries(car.performance).map(([k, v]) => (
                    <div key={k} className="spec-row">
                      <span className="spec-key">
                        {k === 'zeroToSixty' ? '0–100 km/h' : k === 'topSpeed' ? 'Top Speed' : k === 'downforce' ? 'Downforce' : 'Braking'}
                      </span>
                      <span className="spec-val">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </aside>

            {/* Bottom */}
            <div className="bottom-actions">
              <button className="btn-secondary" onClick={() => handleNav('Configure')}>⚙ Configure</button>
              <button className="btn-primary" onClick={() => handleNav('Finance')}>Reserve Now →</button>
            </div>
            <div className="controls-hint">
              <div className="hint-item"><span className="hint-key">Drag</span><span>Rotate</span></div>
              <div className="hint-item"><span className="hint-key">Scroll</span><span>Zoom</span></div>
              <div className="hint-item"><span className="hint-key">Click</span><span>Color</span></div>
            </div>
            <div className="car-counter">
              <div className="car-counter-number">0{activeCar + 1}</div>
              <div className="car-counter-label">/ 0{CAR_DATA.length} Models</div>
            </div>
          </>
        )}

        {/* ── Other tabs ── */}
        {page === 'Configure' && (
          <div className="sub-page-wrapper">
            <ConfigureTab activeCar={activeCar} setActiveCar={setActiveCar} />
          </div>
        )}
        {page === 'Compare' && (
          <div className="sub-page-wrapper">
            <CompareTab />
          </div>
        )}
        {page === 'Finance' && (
          <div className="sub-page-wrapper">
            <FinanceTab />
          </div>
        )}
      </div>
    </>
  );
}
