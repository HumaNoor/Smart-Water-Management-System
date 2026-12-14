# AquaSense — Smart Water Management System

An interactive academic digital artifact demonstrating how Real Analysis supports water-tank overflow prevention.

## Features
- Interactive tank capacity, current level, inflow rate, and safety-threshold controls.
- Predictive water-level chart and estimated time-to-full.
- Mathematical explanations of continuity, limits, and the Intermediate Value Theorem.
- CSV simulation report export.
- Pure mathematical model with automated Node.js tests.

## Model
For constant inflow and no outflow or leakage:
\n\`\`\`math
h(t) = h_0 + rt
T = (C - h_0) / r, when r > 0 and h_0 < C
\`\`\`
The model is continuous. If the initial level is below capacity and the model reaches or exceeds capacity, the Intermediate Value Theorem guarantees a time at which the level equals capacity.

## Run locally
\n\`\`\`bash
npm install
npm test
npm run dev
\`\`\`
Open http://localhost:3000.

## Deployment
Connect this repository to Vercel. Framework preset: Next.js. Root directory: repository root. No environment variables or database are required for the simulation MVP.

## Scope and limitations
This is a mathematical simulation, not a live sensor system. It assumes a constant inflow rate, fixed tank capacity, no leakage, and no outflow. Hardware monitoring requires calibrated sensors and a secure telemetry integration.