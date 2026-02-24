# AI Human State Dashboard — UI Only (React / Next.js)

## Goal

Create a **modern, visually rich dashboard UI** called:

> **"Human State Dashboard"**

This project must be **UI ONLY**.

❗ IMPORTANT:
- No backend
- No API calls
- No real calculations
- No authentication
- No data processing
- No business logic

All data must be **mocked/static**.

The purpose is to showcase a futuristic AI-powered personal analytics dashboard interface.

---

## Tech Stack

Use:

- Next.js (App Router) OR React (preferred: Next.js)
- TypeScript
- TailwindCSS
- shadcn/ui components
- Lucide React icons
- Recharts (for charts)
- Framer Motion (subtle animations)

---

## Design Style

Style must feel like:

- futuristic AI operating system
- calm but premium
- Apple Health + Neural Interface + Cyber minimalism

Visual characteristics:

- dark theme
- glassmorphism cards
- soft gradients
- rounded corners (2xl)
- smooth hover animations
- subtle glow accents
- clean typography

Color palette:

- background: near-black
- accents: violet / cyan / blue gradients
- success: soft green
- warning: amber
- stress/danger: soft red

---

## Layout

Create a responsive dashboard layout:

### Sidebar (left)
Navigation items:

- Overview
- Mental State
- Energy
- Human Design
- Behavior Patterns
- Insights
- Predictions
- Settings

Sidebar includes:
- user avatar
- name
- status indicator ("Synced")

---

### Top Bar

Contains:
- current date/time (static text)
- search input (non-functional)
- notification icon
- AI status indicator ("AI Active")

---

## Main Dashboard Sections

---

## 1. Human State Overview (Hero Section)

Large cards displaying:

- Mood Score (0–100)
- Energy Level
- Focus Index
- Stress Level
- Social Battery

Use progress rings or radial charts.

All values are mock numbers.

---

## 2. Emotional Timeline

Line chart showing mood variation across the week.

Mock labels:
Mon → Sun

Animated appearance using Framer Motion.

---

## 3. Energy Distribution

Bar chart showing:

- Morning energy
- Afternoon energy
- Evening energy
- Night recovery

---

## 4. Human Design Panel

Create a visually interesting pseudo-spiritual analytics panel.

Include:

- Type: Generator / Manifestor / Projector / Reflector
- Strategy
- Authority
- Profile (e.g. 5/1)
- Defined Centers visualization

Add a **bodygraph-style abstract diagram**:
(not accurate, just decorative geometric nodes connected by lines).

This is purely aesthetic.

---

## 5. Cognitive Metrics

Grid cards:

- Decision Speed
- Creativity Index
- Analytical Load
- Dopamine Stability
- Attention Span

Each card contains:
- icon
- percentage
- small sparkline chart

---

## 6. Behavior Patterns

Cards showing insights like:

- "Peak productivity: 11:00–14:00"
- "High distraction probability evenings"
- "Deep focus windows detected"

Static text only.

---

## 7. AI Insights Panel

Chat-style cards with AI observations:

Example:

> "You demonstrate increased cognitive efficiency after long focus sessions."

> "Emotional stability improved compared to last week."

No interaction required.

---

## 8. Future Prediction Widget

Cards predicting:

- Burnout Risk
- Motivation Trend
- Productivity Forecast

Use progress bars and labels:
Low / Medium / High.

---

## Components Requirements

Create reusable components:

- DashboardCard
- MetricCard
- ChartCard
- SidebarItem
- StatusBadge
- InsightCard

---

## Animations

Use Framer Motion for:

- card fade-in
- hover elevation
- smooth chart appearance

Keep animations subtle and premium.

---

## Mock Data

Create a separate file:
/data/mockData.ts


Store all static dashboard data there.

---

## Responsiveness

Must work on:

- desktop (primary)
- tablet
- mobile (stacked layout)

---

## Deliverables

Generate:

- full project structure
- all components
- example page `/dashboard`
- clean readable code
- no placeholder TODO comments

---

## Absolute Rules

DO NOT:

- implement logic
- fetch data
- calculate metrics
- connect APIs
- simulate AI processing

This is strictly a **visual prototype UI**.

Focus on aesthetics, layout, and believable AI dashboard visuals.