import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
  const [playerName, setPlayerName] = useState('');
  const navigate = useNavigate();

  const handleStart = () => {
    const name = playerName.trim() || 'Adventurer';
    navigate('/game', { state: { playerName: name } });
  };

  return (
    <div className="home-screen">
      <div className="home-content">
        <div className="title-section">
          <h1 className="game-title">Choose Your Adventure</h1>
          <p className="game-subtitle">A tale of danger, fortune, and fate awaits...</p>
        </div>
        <div className="home-form">
          <label className="name-label" htmlFor="playerName">What shall we call you, traveler?</label>
          <input
            id="playerName"
            type="text"
            className="name-input"
            placeholder="Enter your name..."
            value={playerName}
            onChange={(e) => setPlayerName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleStart()}
            maxLength={30}
          />
          <button className="start-button" onClick={handleStart}>
            Begin Your Adventure
          </button>
        </div>
        <div className="home-decoration">
          <span className="decoration-line"></span>
          <span className="decoration-symbol">&#9876;</span>
          <span className="decoration-line"></span>
        </div>
      </div>
    </div>
  );
}

export default Home;
