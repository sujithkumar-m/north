# Global Retail Command Center

A high-performance, interactive 3D command center for monitoring global retail operations. Built with Next.js 14, React Three Fiber, and D3.js.

## Features

### 3D Interactive Globe
- **Visuals**: Premium "Dark Muted Blue" aesthetic with light gray landmasses.
- **Rendering**: Uses dynamic CanvasTexture generation via D3.js for crisp 110m resolution without heavy geometry overhead.
- **Interactivity**: 
  - Click to select countries.
  - Active markets (e.g., USA, China, India) are highlighted with amber pulses.
  - Smooth rotation controls.

### Analytics Dashboard
- **Desktop Mode**: Slide-in side panel with glassmorphism effects.
- **Mobile Mode**: Bottom sheet layout with touch-friendly controls.
- **Charts**:
  - Sales Trends (Line Chart)
  - Category Distribution (Pie Chart)
  - Employee Performance (Radar Chart)

### Tech Stack
- **Framework**: Next.js 14 (App Router)
- **3D Engine**: React Three Fiber / Three.js
- **Data Visualization**: Recharts + D3.js
- **Styling**: Tailwind CSS + Custom Glassmorphism

## Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run Development Server**:
   ```bash
   npm run dev
   ```

3. **Open Browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Architecture

- **`src/components/globe`**: Contains the 3D Globe logic. The map is drawn on a 2D canvas using D3 projected as an Equirectangular map and wrapped around a sphere. This ensures all country borders are accurate and performance is high (1 draw call for the map).
- **`src/contexts`**: Global state management for display modes and selection.
- **`src/data`**: Mock enterprise data for active markets.
