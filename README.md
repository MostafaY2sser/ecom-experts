# Frontend Take-Home Bundle Builder

A production-style React application for building a customizable security system bundle.

The application provides a multi-step bundle builder experience with a live review panel that updates instantly based on selected products, variants, quantities, and pricing.

---

## 🚀 Live Demo

**Application:** https://throbbing-surf-4169.mostafayasser33mhy.workers.dev

---

## Features

- Multi-step accordion bundle builder (4 steps)
- Step navigation with selected items counter
- Product selection with real-time state updates
- Live review panel reflecting the current system configuration
- Quantity steppers synchronized between product cards and review panel
- Product variants support with independent quantity tracking per variant
- Dynamic pricing calculation with discounts and compare-at prices
- Selected / unselected product card states
- Persistent user configuration using localStorage
- Data-driven product rendering from JSON data
- JSON Server integration for serving product data
- Responsive design optimized for desktop and mobile layouts
- Accessibility-focused UI improvements:
  - Semantic HTML elements
  - Proper button states and labels
  - Keyboard-friendly interactions
  - Disabled states handling

---

## Tech Stack

### Core

- React.js 19
- TypeScript
- Vite
- Tailwind CSS

### State Management

- Zustand
  - Global bundle state management
  - Synchronizing selections between builder and review panel
  - Persistent state handling

### Data Fetching & API

- TanStack React Query
- Axios
- JSON Server

Used React Query with Axios for:

- Fetching product data
- Managing server state
- Handling loading and error states
- Optimizing data synchronization

### Routing

- React Router DOM

### UI & Utilities

- Lucide React (Icons)
- Sonner (Toast Notifications)
- clsx
- tailwind-merge

### Internationalization

- i18next
- react-i18next

### Code Quality

- ESLint
- Prettier
- TypeScript strict checking

---

## Data & API Structure

The application follows a data-driven architecture.

Product data is served using JSON Server:

`db.json`

The application consumes product data through API requests using Axios and React Query.

---

## Installation & Setup

Clone the repository:

```bash
git clone https://github.com/MostafaY2sser/ecom-experts.git
```

Navigate to the project:

```bash
cd ecom-experts
```

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_URL=http://localhost:3001
```

---

## Implementation Decisions

- Built the application using a reusable component-based architecture.
- Product rendering is fully data-driven instead of hardcoded UI.
- Zustand was selected for predictable and lightweight global state management.
- React Query handles server state and API communication.
- Axios is used as an API client layer for clean and maintainable requests.
- JSON Server was used as a lightweight mock backend solution.
- Product variants are stored independently, allowing each variant to maintain its own quantity.
- `localStorage` persistence allows users to save and restore their bundle configuration.
- Components were optimized to reduce unnecessary re-renders using React hooks such as:
  - `useMemo`
  - `useCallback`

---

## Performance Improvements

Implemented several optimizations to improve application performance:

- Memoized expensive calculations using `useMemo`
- Optimized event handlers using `useCallback`
- Reduced unnecessary component re-renders
- Lazy loading for images
- Efficient state updates using Zustand selectors
- Optimized bundle state management

---

## Accessibility Improvements

Focused on creating an accessible user experience:

- Semantic HTML structure
- Accessible button labels using aria attributes
- Proper disabled states for controls
- Clear interactive states
- Keyboard-friendly UI interactions
- Improved visual contrast and readability
