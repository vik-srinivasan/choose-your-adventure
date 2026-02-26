import { useLocation, useNavigate } from 'react-router-dom';

function GameOver() {
  const location = useLocation();
  const navigate = useNavigate();

  const {
    playerName = 'Adventurer',
    finalStats = { health: 0, gold: 0, reputation: 0 },
    reason = 'Your adventure has come to an end.',
    lastScene = '',
    totalScenes = 0,
  } = location.state || {};

  const handleRestart = () => {
    navigate('/');
  };

  return (
    <div className="gameover-screen">
      <div className="gameover-content">
        <div className="gameover-header">
          <h1 className="gameover-title">Your Tale Has Ended</h1>
          <div className="gameover-divider"></div>
        </div>

        <div className="gameover-reason">
          <p>{reason}</p>
        </div>

        {lastScene && (
          <div className="gameover-last-scene">
            <p>{lastScene}</p>
          </div>
        )}

        <div className="gameover-summary">
          <h2 className="summary-title">The Legend of {playerName}</h2>
          <div className="summary-stats">
            <div className="summary-stat">
              <span className="summary-stat-icon">&#10084;</span>
              <span className="summary-stat-label">Health</span>
              <span className="summary-stat-value">{finalStats.health}</span>
            </div>
            <div className="summary-stat">
              <span className="summary-stat-icon">&#9733;</span>
              <span className="summary-stat-label">Gold</span>
              <span className="summary-stat-value">{finalStats.gold}</span>
            </div>
            <div className="summary-stat">
              <span className="summary-stat-icon">&#9812;</span>
              <span className="summary-stat-label">Reputation</span>
              <span className="summary-stat-value">{finalStats.reputation}</span>
            </div>
          </div>
          <p className="summary-scenes">Scenes experienced: {totalScenes}</p>
        </div>

        <button className="restart-button" onClick={handleRestart}>
          Begin a New Adventure
        </button>
      </div>
    </div>
  );
}

export default GameOver;
