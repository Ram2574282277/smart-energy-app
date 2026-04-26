# Energy Monitoring Dashboard

A full-stack, real-time energy monitoring dashboard showcasing glassmorphic UI design and live data visualization.

## Architecture

This application uses a modern **React / Node.js** stack with **real-time polling**. The frontend continuously fetches updated metrics from the backend every 3 seconds to ensure the dashboard remains live and reactive.

```mermaid
graph TD
    subgraph Frontend [Client-Side]
        UI["React Application\n(Vite + Tailwind CSS v4)"]
        Charts["Recharts\n(Dynamic Graphing)"]
        UI --- Charts
    end

    subgraph Backend [Server-Side]
        API["Node.js Server\n(Express)"]
        DataGen["Simulated Real-time Data\n(Energy Metrics)"]
        API --- DataGen
    end

    UI -- "HTTP GET /api/stats\n(Polling every 3 seconds)" --> API
    API -- "JSON Payload\n(Live Data)" --> UI
```

## Technologies Used

### Frontend
- **React (Vite)**: Lightning-fast frontend build tooling and framework.
- **Tailwind CSS v4**: Utility-first CSS framework, used here for advanced "Glassmorphic" styling (blurred backgrounds, translucent borders, neon glowing effects).
- **Recharts**: Composable charting library built on React components for rendering the 24-hour energy trend line graph.
- **Axios**: Promise-based HTTP client used for continuous data polling.
- **Lucide React**: Clean, modern iconography.

### Backend
- **Node.js & Express**: Fast, unopinionated web framework for Node.js.
- **CORS**: Middleware for enabling Cross-Origin Resource Sharing.

## Features
- **Live Data Polling**: The frontend pulls fresh data from the server every 3 seconds, demonstrating real-time dashboard capabilities without websockets.
- **Premium Aesthetics**: Features a dark mode glassmorphism theme inspired by modern cyberpunk/neon aesthetics.
- **Responsive Layout**: Designed to adapt perfectly to mobile, tablet, and desktop screens.

## Getting Started

To run the application locally, start both the backend and frontend development servers.

1. **Start the Backend:**
   ```bash
   cd backend
   node server.js
   ```
   *(Server runs on `http://localhost:3001`)*

2. **Start the Frontend:**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   *(Frontend runs on `http://localhost:5173`)*
