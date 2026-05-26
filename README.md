# Tax Loss Harvesting Tool

A responsive React application built to help users optimize their tax liabilities through tax loss harvesting. It features a premium, modern design, real-time recalculations, and simulated API integrations.

## Features

- **Mock APIs**: Simulates real-world data fetching with loading states for Capital Gains and Holdings.
- **Pre-Harvesting Card**: Displays current profits, losses, and realized net gains.
- **After Harvesting Card**: A dynamic blue-gradient card that updates in real-time as holdings are selected.
- **Smart Savings Banner**: Displays a dynamic "You're going to save X in taxes" badge when the post-harvesting realized capital gains are reduced.
- **Interactive Holdings Table**: Sortable table with individual row selection, "Select All" functionality, and "View All" toggle to expand the list.
- **Responsive Design**: Stacks into a single column for mobile devices.

## Tech Stack

- **React 18** (Vite + TypeScript)
- **Vanilla CSS** with modern custom properties and glassmorphism UI.
- **lucide-react** for iconography.

## Setup Instructions

1. **Clone the repository** (if applicable) or navigate to the project root.
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Run the development server:**
   ```bash
   npm run dev
   ```
4. **Build for production:**
   ```bash
   npm run build
   ```

## Assumptions & Decisions

- **State Management**: Used React's built-in hooks (`useState`, `useContext`, `useMemo`) rather than Redux, as the state complexity is contained and localized to this feature.
- **Styling**: Opted for Vanilla CSS with global custom variables to achieve a high-fidelity, premium look without the overhead of additional frameworks, satisfying the prompt's request for rich aesthetics and dynamic hover effects.
- **Mock Data Delay**: Added artificial delays to the mock APIs to demonstrate robust loading states and spinner animations.
- **Icons**: Used `lucide-react` and standard fallback logic for crypto logos that fail to load (showing the first 2 letters of the symbol).
