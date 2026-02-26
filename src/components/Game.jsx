import { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { callClaude } from '../api/claude.js';
import StatsSidebar from './StatsSidebar.jsx';
import StoryPanel from './StoryPanel.jsx';
import ChoiceButtons from './ChoiceButtons.jsx';
import SceneHistory from './SceneHistory.jsx';

const SYSTEM_PROMPT = `You are a fantasy story narrator for a "Choose Your Own Adventure" game. You create immersive, atmospheric scenes in a dark fantasy world.

You MUST ALWAYS respond with valid JSON in this EXACT format and nothing else (no markdown, no code fences, just raw JSON):
{
  "scene": "Narrative text describing what happens. Write 2-4 paragraphs of vivid, atmospheric prose.",
  "choices": [
    { "text": "Choice 1 description", "risk": "low" },
    { "text": "Choice 2 description", "risk": "medium" },
    { "text": "Choice 3 description", "risk": "high" }
  ],
  "statChanges": {
    "health": 0,
    "gold": 0,
    "reputation": 0
  },
  "gameOver": false,
  "gameOverReason": null
}

Rules:
- "scene" should be rich, immersive narrative prose (2-4 paragraphs)
- Always provide exactly 3 choices with varying risk levels (low, medium, high)
- "statChanges" are deltas (positive or negative integers) applied to current stats
- Health ranges 0-100, Gold 0-200, Reputation 0-100
- If health would reach 0 or below, set gameOver to true and provide a dramatic death scene
- gameOverReason should be a short summary when gameOver is true, null otherwise
- When gameOver is true, still provide the scene narrative but choices array should be empty
- Make stat changes meaningful: dangerous choices risk health, clever choices gain reputation, etc.
- Keep track of the story context from previous messages
- Create a cohesive, branching narrative with consequences`;

const INITIAL_STATS = { health: 100, gold: 50, reputation: 50 };

function Game() {
  const location = useLocation();
  const navigate = useNavigate();
  const playerName = location.state?.playerName || 'Adventurer';

  const [stats, setStats] = useState({ ...INITIAL_STATS });
  const [previousStats, setPreviousStats] = useState({ ...INITIAL_STATS });
  const [currentScene, setCurrentScene] = useState(null);
  const [currentChoices, setCurrentChoices] = useState([]);
  const [sceneHistory, setSceneHistory] = useState([]);
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const sceneRef = useRef(null);

  useEffect(() => {
    startAdventure();
  }, []);

  const startAdventure = async () => {
    setIsLoading(true);
    setError(null);

    const initialMessage = {
      role: 'user',
      content: `Begin a new adventure for a character named ${playerName}. Set the opening scene in a dark fantasy world. Their current stats are: Health 100, Gold 50, Reputation 50.`,
    };

    try {
      const response = await callClaude(SYSTEM_PROMPT, [initialMessage]);
      const parsed = parseResponse(response);

      if (!parsed) {
        throw new Error('Failed to parse story response');
      }

      const newMessages = [
        initialMessage,
        { role: 'assistant', content: response },
      ];

      setMessages(newMessages);
      applyScene(parsed);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const parseResponse = (text) => {
    try {
      // Try direct parse first
      return JSON.parse(text);
    } catch {
      // Try to extract JSON from the response
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        try {
          return JSON.parse(jsonMatch[0]);
        } catch {
          return null;
        }
      }
      return null;
    }
  };

  const applyScene = (parsed) => {
    const newStats = {
      health: Math.max(0, Math.min(100, stats.health + (parsed.statChanges?.health || 0))),
      gold: Math.max(0, Math.min(200, stats.gold + (parsed.statChanges?.gold || 0))),
      reputation: Math.max(0, Math.min(100, stats.reputation + (parsed.statChanges?.reputation || 0))),
    };

    setPreviousStats({ ...stats });
    setStats(newStats);
    setCurrentScene(parsed.scene);
    setCurrentChoices(parsed.choices || []);

    if (parsed.gameOver || newStats.health <= 0) {
      setTimeout(() => {
        navigate('/game-over', {
          state: {
            playerName,
            finalStats: newStats,
            reason: parsed.gameOverReason || 'Your health has been depleted.',
            lastScene: parsed.scene,
            totalScenes: sceneHistory.length + 1,
          },
        });
      }, 2000);
    }

    if (sceneRef.current) {
      sceneRef.current.scrollTop = 0;
    }
  };

  const handleChoice = async (choice, index) => {
    if (isLoading) return;

    // Add current scene to history before moving on
    setSceneHistory((prev) => [
      ...prev,
      {
        scene: currentScene,
        choices: currentChoices,
        chosenIndex: index,
        stats: { ...stats },
      },
    ]);

    setIsLoading(true);
    setError(null);

    const userMessage = {
      role: 'user',
      content: `${playerName} chooses: "${choice.text}". Current stats - Health: ${stats.health}, Gold: ${stats.gold}, Reputation: ${stats.reputation}. Continue the story based on this choice.`,
    };

    const updatedMessages = [...messages, userMessage];

    try {
      const response = await callClaude(SYSTEM_PROMPT, updatedMessages);
      const parsed = parseResponse(response);

      if (!parsed) {
        throw new Error('Failed to parse story response');
      }

      setMessages([...updatedMessages, { role: 'assistant', content: response }]);
      applyScene(parsed);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRetry = () => {
    if (messages.length === 0) {
      startAdventure();
    } else {
      setError(null);
    }
  };

  return (
    <div className="game-layout">
      <StatsSidebar stats={stats} previousStats={previousStats} playerName={playerName} />

      <main className="game-main" ref={sceneRef}>
        <div className="game-content">
          {error && (
            <div className="error-banner">
              <p className="error-text">{error}</p>
              <button className="error-retry" onClick={handleRetry}>
                Try Again
              </button>
            </div>
          )}

          <StoryPanel scene={currentScene} isLoading={isLoading} />

          <ChoiceButtons
            choices={currentChoices}
            onChoice={handleChoice}
            disabled={isLoading}
          />
        </div>
      </main>

      <SceneHistory history={sceneHistory} />
    </div>
  );
}

export default Game;
