# AquaSense — Smart Water Management System

A responsive academic simulation demonstrating how Real Analysis concepts can support water-tank monitoring and overflow prediction.

## Features

- Interactive tank capacity, current water level, inflow-rate, and safety-threshold controls.
- Time-based simulation that advances automatically, can be paused, and stops at tank capacity.
- Water-level projection chart with a configurable prediction horizon.
- Separate Overview, Live Simulator, Mathematical Model, and Scenario Analysis views.
- Fill-time comparisons across multiple inflow-rate scenarios.
- Downloadable CSV simulation report.
- Automated tests for the mathematical model and simulation step.
- Responsive dashboard for desktop and mobile screens.

## Mathematical model

Let C be tank capacity, h₀ the initial water level, r the constant inflow rate in litres per minute, and t time in minutes. The physical water level is:

h(t) = min(C, h₀ + rt).

When 0 ≤ h₀ < C and r > 0, the predicted fill time is:

T = (C − h₀) / r.

The uncapped linear function g(t) = h₀ + rt is continuous. The physical model h(t) = min(C, g(t)) is also continuous. If g(0) < C and g(T₁) ≥ C for some T₁, the Intermediate Value Theorem guarantees a time c in [0, T₁] such that g(c) = C. As t approaches the fill time T from below, the water level approaches C.

## Run locally

~~~bash
npm install
npm test
npm run lint
npm run build
npm run dev
~~~

Open http://localhost:3000.

## Deployment

Connect this repository to Vercel and select the Next.js framework preset with the repository root as the project root. No environment variables or database are required for this academic simulation.

## Assumptions and limitations

This is a mathematical simulation, not a live sensor system. It assumes constant inflow, fixed tank capacity, no leakage, and no outflow. The simulation runs in real time for demonstration purposes: one real second represents one simulated second. A physical deployment would require calibrated sensors, variable-flow modelling, telemetry, and appropriate safety controls.
