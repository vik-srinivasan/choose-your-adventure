import { useRef, useEffect } from 'react';

function SceneHistory({ history }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [history.length]);

  if (history.length === 0) {
    return (
      <aside className="scene-history">
        <h3 className="history-title">Journey Log</h3>
        <div className="history-empty">
          <p>Your story has just begun...</p>
        </div>
      </aside>
    );
  }

  return (
    <aside className="scene-history">
      <h3 className="history-title">Journey Log</h3>
      <div className="history-scroll">
        {history.map((entry, index) => (
          <div key={index} className="history-entry">
            <div className="history-scene-number">Scene {index + 1}</div>
            <p className="history-scene-text">
              {entry.scene.length > 200
                ? entry.scene.substring(0, 200) + '...'
                : entry.scene}
            </p>
            {entry.choices && entry.choices[entry.chosenIndex] && (
              <div className="history-choice-made">
                <span className="history-choice-label">Chose:</span>
                <span className="history-choice-text">
                  {entry.choices[entry.chosenIndex].text}
                </span>
              </div>
            )}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
    </aside>
  );
}

export default SceneHistory;
