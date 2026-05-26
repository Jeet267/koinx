<div align="center">
  <img src="https://www.koinx.com/_next/image?url=%2Flogo.svg&w=256&q=75" alt="KoinX Logo" width="150" />
  <h1>Tax Loss Harvesting Interface</h1>
  <p>A sophisticated React-based web application to simulate and visualize Tax Loss Harvesting strategies.</p>
</div>

---

## 📌 Overview

This project is a high-fidelity front-end implementation of a **Tax Loss Harvesting Tool**. It allows users to view their current capital gains, simulate selling specific holdings with negative gains, and instantly see the resulting reduction in their tax liability.

The application strictly adheres to modern UX/UI best practices, featuring a glassmorphism-inspired aesthetic, real-time data calculations, and dynamic interactivity.

## ✨ Features

- **Pre & Post Harvesting Visualization**: Side-by-side comparison cards. The "After Harvesting" card recalculates in real-time based on user selections.
- **Dynamic Savings Banner**: Intelligently calculates whether a user's tax burden decreases or increases based on selected assets, displaying a clear "Savings" badge.
- **Interactive Holdings Table**:
  - **Sorting**: Click on `Short-Term` or `Long-Term` headers to sort assets (Ascending / Descending).
  - **Smart Pagination**: Displays 4 assets at a time with a seamless "View All / View Less" toggle.
  - **Select All**: Convenient header checkbox to select or deselect all assets instantly.
- **Informative Tooltips & Modals**:
  - Hover over "Current Price" for a native tooltip.
  - Click "How it works?" for a sleek, dismissable popover explaining the strategy.
  - Expandable "Important Notes And Disclaimers" accordion for detailed legal text.
- **Simulated API Integration**: Built-in mock services (`services/api.ts`) simulate asynchronous data fetching with polished loading spinners.
- **Responsive Layout**: Designed flex-based layouts that stack elegantly on mobile devices.

## 🛠️ Technology Stack

- **Framework**: [React 18](https://reactjs.org/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite](https://vitejs.dev/) for lightning-fast HMR and optimized builds.
- **Styling**: **Vanilla CSS** utilizing modern CSS Variables, Flexbox, CSS Grid, and custom animations (`index.css` & CSS Modules). No heavy CSS frameworks were used, ensuring maximum performance and customizability.
- **Icons**: [Lucide React](https://lucide.dev/)

## 🚀 Setup Instructions

1. **Clone the repository**
   ```bash
   git clone https://github.com/Jeet267/koinx.git
   cd koinx
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Run the Development Server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) to view it in the browser.

4. **Build for Production**
   ```bash
   npm run build
   ```

## 🧠 Technical Assumptions & Decisions

- **State Management**: Opted for React's native hooks (`useState`, `useContext`, `useMemo`) over Redux. The state is highly localized to the harvesting logic, and `useMemo` efficiently handles the heavy lifting of real-time recalculations without unnecessary re-renders.
- **Styling Choice**: As per the preference for rich aesthetics and maximum control, Vanilla CSS with custom properties (`--primary-blue`, `--bg-dark`) was used over Tailwind. This allowed for precise implementation of glassmorphism effects and custom hover states.
- **Mock Data Handling**: The application handles edge cases gracefully, such as missing crypto logos (falling back to a text avatar) and zero-gain balances.
- **Tax Logic**: If a user selects an asset with a positive gain, it correctly adds to the overall profits (increasing tax burden). If a negative gain is selected, it offsets the profits, demonstrating true tax loss harvesting.

## 📸 Screenshots

*(You can add screenshots of your running application here to demonstrate the UI)*

---
*Built as part of a frontend engineering assessment.*
