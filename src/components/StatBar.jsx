import { useState, useEffect } from 'react';

function StatBar({ label, value, maxValue, color, icon, previousValue }) {
  const [flash, setFlash] = useState(null);

  const percentage = Math.max(0, Math.min(100, (value / maxValue) * 100));
  const delta = value - previousValue;

  useEffect(() => {
    if (delta !== 0) {
      setFlash(delta > 0 ? 'positive' : 'negative');
      const timer = setTimeout(() => setFlash(null), 800);
      return () => clearTimeout(timer);
    }
  }, [value, delta]);

  return (
    <div className={`stat-bar-container ${flash ? `flash-${flash}` : ''}`}>
      <div className="stat-bar-header">
        <span className="stat-icon">{icon}</span>
        <span className="stat-label">{label}</span>
        <span className="stat-value">
          {value}
          {delta !== 0 && (
            <span className={`stat-delta ${delta > 0 ? 'delta-positive' : 'delta-negative'}`}>
              {delta > 0 ? `+${delta}` : delta}
            </span>
          )}
        </span>
      </div>
      <div className="stat-bar-track">
        <div
          className="stat-bar-fill"
          style={{
            width: `${percentage}%`,
            background: color,
          }}
        />
      </div>
    </div>
  );
}

export default StatBar;
