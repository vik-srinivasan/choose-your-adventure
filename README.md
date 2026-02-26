# Choose Your Adventure

A dark fantasy "Choose Your Own Adventure" web game powered by Claude AI. Each playthrough generates a unique story with branching narratives, meaningful choices, and dynamic stat tracking.

## Tech Stack

- **React 19** with Vite for fast development and builds
- **React Router** for page navigation
- **Claude API** (claude-sonnet-4-20250514) for AI-powered story generation
- **CSS** with custom properties, transitions, and animations
- **Google Fonts** (Cinzel + Crimson Text) for fantasy typography

## Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/vik-srinivasan/choose-your-adventure.git
   cd choose-your-adventure
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file from the example:
   ```bash
   cp .env.example .env
   ```

4. Add your Anthropic API key to `.env`:
   ```
   VITE_ANTHROPIC_API_KEY=your_api_key_here
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```

## Game Mechanics

### Story Flow

- Enter your character name on the home screen and begin your adventure
- Claude generates immersive fantasy scenes with three choices per turn
- Each choice carries a risk level (Safe, Risky, or Dangerous) indicated by color
- Your decisions affect the narrative and your character stats
- The game ends when your health reaches zero or through story events

### Stats System

Three stats track your character's state throughout the adventure:

| Stat | Starting Value | Range | Description |
|------|---------------|-------|-------------|
| **Health** | 100 | 0-100 | Physical well-being. Reaching 0 means death and game over. |
| **Gold** | 50 | 0-200 | Wealth for purchases and bribes. |
| **Reputation** | 50 | 0-100 | Standing with NPCs and factions. |

Stats are displayed as animated bars in the left sidebar. Changes flash and animate when values update -- green pulses for gains, red shakes for losses.

### Risk Levels

Each choice is tagged with a risk level:

- **Safe** (green) -- Low risk, modest rewards
- **Risky** (yellow) -- Moderate risk and reward
- **Dangerous** (red) -- High risk, high reward (or dire consequences)

### Journey Log

The right sidebar maintains a scrollable history of all past scenes, showing a summary of each scene's narrative and which choice you made.

## Project Structure

```
src/
  api/claude.js          - Claude API client
  components/
    Home.jsx             - Landing screen with name input
    Game.jsx             - Main game logic and state management
    StoryPanel.jsx       - Current scene narrative display
    ChoiceButtons.jsx    - Three choice buttons with risk indicators
    StatsSidebar.jsx     - Left sidebar with stat bars
    StatBar.jsx          - Individual animated stat bar
    SceneHistory.jsx     - Right sidebar journey log
    GameOver.jsx         - End screen with adventure summary
  App.jsx                - Route definitions
  App.css                - All styles
  main.jsx               - Entry point
```

## Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.
