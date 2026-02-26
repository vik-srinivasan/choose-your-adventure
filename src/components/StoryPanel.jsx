function StoryPanel({ scene, isLoading }) {
  if (isLoading) {
    return (
      <div className="story-panel">
        <div className="story-loading">
          <div className="loading-dots">
            <span></span>
            <span></span>
            <span></span>
          </div>
          <p className="loading-text">The story unfolds...</p>
        </div>
      </div>
    );
  }

  if (!scene) {
    return (
      <div className="story-panel">
        <p className="story-empty">Your adventure is about to begin...</p>
      </div>
    );
  }

  return (
    <div className="story-panel">
      <div className="story-text">
        {scene.split('\n').map((paragraph, i) => (
          paragraph.trim() && <p key={i}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
}

export default StoryPanel;
