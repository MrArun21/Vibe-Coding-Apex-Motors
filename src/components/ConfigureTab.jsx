import { useState } from 'react';
import CarScene from './CarScene';
import { CAR_DATA } from '../data/cars';

const WHEELS = [
  { id: 'sport',   label: 'Sport 19"',   price: 0,    icon: '⚙️' },
  { id: 'forged',  label: 'Forged 20"',  price: 3500, icon: '🔩' },
  { id: 'carbon',  label: 'Carbon 21"',  price: 7200, icon: '🖤' },
  { id: 'aero',    label: 'Aero 20"',    price: 4800, icon: '🌀' },
];

const INTERIORS = [
  { id: 'black',   label: 'Onyx Black',    price: 0,    color: '#1a1a1a' },
  { id: 'cream',   label: 'Cream Leather', price: 2800, color: '#e8d5b0' },
  { id: 'red',     label: 'Sport Red',     price: 3200, color: '#8b1a1a' },
  { id: 'carbon',  label: 'Carbon Sport',  price: 5500, color: '#2d2d2d' },
];

const PACKAGES = [
  { id: 'sport',   label: 'Sport Package',   price: 8900,  desc: 'Adaptive suspension, carbon brakes, launch control' },
  { id: 'tech',    label: 'Tech Package',    price: 6400,  desc: 'HUD, 360 cameras, parking assist, wireless charging' },
  { id: 'premium', label: 'Premium Audio',   price: 3200,  desc: '1200W Burmester surround sound system' },
  { id: 'driver',  label: "Driver's Assist", price: 4700,  desc: 'Adaptive cruise, lane keep, auto emergency braking' },
];

export default function ConfigureTab({ activeCar, setActiveCar }) {
  const car = CAR_DATA[activeCar];
  const [color, setColor]     = useState(car.defaultColor);
  const [wheel, setWheel]     = useState('sport');
  const [interior, setInt]    = useState('black');
  const [packages, setPkgs]   = useState([]);
  const [animKey, setAnimKey] = useState(0);

  const handleCarChange = (idx) => {
    setActiveCar(idx);
    setColor(CAR_DATA[idx].defaultColor);
    setAnimKey(k => k + 1);
  };

  const pkgTotal = packages.reduce((s, id) => s + (PACKAGES.find(p => p.id === id)?.price || 0), 0);
  const whlPrice = WHEELS.find(w => w.id === wheel)?.price || 0;
  const intPrice = INTERIORS.find(i => i.id === interior)?.price || 0;
  const basePrice = parseInt(car.price.replace(/[$,]/g, ''));
  const total = basePrice + pkgTotal + whlPrice + intPrice;

  const togglePkg = (id) =>
    setPkgs(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);

  return (
    <div className="tab-page configure-page">
      {/* 3D canvas */}
      <div className="cfg-canvas">
        <CarScene key={`${animKey}-${color}`} carData={car} color={color} />
        {/* car selector strip */}
        <div className="cfg-car-strip">
          {CAR_DATA.map((c, i) => (
            <button
              key={c.id}
              className={`cfg-car-chip ${i === activeCar ? 'active' : ''}`}
              onClick={() => handleCarChange(i)}
            >
              <span>{c.name}</span>
              <span className="cfg-chip-brand">{c.brand}</span>
            </button>
          ))}
        </div>
      </div>

      {/* sidebar */}
      <div className="cfg-sidebar">
        <div className="cfg-header">
          <div className="cfg-title">
            <span className="car-brand-badge">{car.brand}</span>
            <h2 className="car-main-name" style={{ fontSize: 24 }}>{car.name}</h2>
          </div>
          <div className="cfg-total">
            <div className="cfg-total-label">Total</div>
            <div className="cfg-total-price">${total.toLocaleString()}</div>
          </div>
        </div>

        <div className="cfg-scroll">
          {/* Exterior Color */}
          <div className="cfg-section">
            <div className="cfg-section-title">Exterior Color</div>
            <div className="color-swatches" style={{ gap: 10 }}>
              {car.colors.map((c, i) => (
                <button
                  key={i}
                  className={`color-swatch ${color === c ? 'active' : ''}`}
                  style={{ background: c, width: 32, height: 32 }}
                  onClick={() => setColor(c)}
                />
              ))}
            </div>
          </div>

          {/* Wheels */}
          <div className="cfg-section">
            <div className="cfg-section-title">Wheels</div>
            <div className="cfg-options-grid">
              {WHEELS.map(w => (
                <button
                  key={w.id}
                  className={`cfg-option-card ${wheel === w.id ? 'active' : ''}`}
                  onClick={() => setWheel(w.id)}
                >
                  <div className="cfg-opt-icon">{w.icon}</div>
                  <div className="cfg-opt-label">{w.label}</div>
                  <div className="cfg-opt-price">{w.price ? `+$${w.price.toLocaleString()}` : 'Included'}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Interior */}
          <div className="cfg-section">
            <div className="cfg-section-title">Interior</div>
            <div className="cfg-options-grid">
              {INTERIORS.map(int => (
                <button
                  key={int.id}
                  className={`cfg-option-card ${interior === int.id ? 'active' : ''}`}
                  onClick={() => setInt(int.id)}
                >
                  <div className="cfg-opt-swatch" style={{ background: int.color }} />
                  <div className="cfg-opt-label">{int.label}</div>
                  <div className="cfg-opt-price">{int.price ? `+$${int.price.toLocaleString()}` : 'Included'}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Packages */}
          <div className="cfg-section">
            <div className="cfg-section-title">Packages</div>
            <div className="cfg-pkg-list">
              {PACKAGES.map(pkg => (
                <button
                  key={pkg.id}
                  className={`cfg-pkg-row ${packages.includes(pkg.id) ? 'active' : ''}`}
                  onClick={() => togglePkg(pkg.id)}
                >
                  <div className="cfg-pkg-check">{packages.includes(pkg.id) ? '✓' : '+'}</div>
                  <div className="cfg-pkg-info">
                    <div className="cfg-pkg-name">{pkg.label}</div>
                    <div className="cfg-pkg-desc">{pkg.desc}</div>
                  </div>
                  <div className="cfg-pkg-price">+${pkg.price.toLocaleString()}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="cfg-footer">
          <button className="btn-secondary" style={{ flex: 1 }}>Save Config</button>
          <button className="btn-primary" style={{ flex: 1 }}>Reserve →</button>
        </div>
      </div>
    </div>
  );
}
