import StatBar from './StatBar.jsx';

function StatsSidebar({ stats, previousStats, playerName }) {
  return (
    <div className="stats-sidebar">
      <div className="stats-header">
        <h2 className="stats-title">{playerName}</h2>
        <div className="stats-divider"></div>
      </div>
      <div className="stats-list">
        <StatBar
          label="Health"
          value={stats.health}
          maxValue={100}
          previousValue={previousStats.health}
          color="linear-gradient(90deg, #8b0000, #ff4444, #44ff44)"
          icon="&#10084;"
        />
        <StatBar
          label="Gold"
          value={stats.gold}
          maxValue={200}
          previousValue={previousStats.gold}
          color="linear-gradient(90deg, #8b6914, #ffd700, #ffec80)"
          icon="&#9733;"
        />
        <StatBar
          label="Reputation"
          value={stats.reputation}
          maxValue={100}
          previousValue={previousStats.reputation}
          color="linear-gradient(90deg, #2a0a4a, #8844cc, #bb88ff)"
          icon="&#9812;"
        />
      </div>
      <div className="stats-footer">
        <div className="stats-divider"></div>
        <p className="stats-hint">Your choices shape your destiny</p>
      </div>
    </div>
  );
}

export default StatsSidebar;
