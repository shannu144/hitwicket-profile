# Project Report: Hitwicket Player Profile Redesign

## Introduction

When I started this assignment, my goal wasn't just to build a "player profile" but to create an experience that felt native to a high-end cricket strategy game. I wanted the user to feel the excitement of managing a star player like Hardik Pandya. The challenge was to balance a visually rich, immersive interface with the practical needs of a data-heavy dashboard.

This document outlines my journey, the decisions I made, and how I tackled the technical challenges along the way.

---

## Design Philosophy: "Game-First" Aesthetic

I started by asking myself: *What makes a gaming interface feel premium?*

My answer: **Depth, Vibrancy, and Interactivity.**

Instead of a standard flat web design, I opted for a dark, moody aesthetic that fits the "night match" vibe of cricket. I used deep blues and blacks (`#071026` to `#0b0f1a`) as the canvas, which allows the vibrant Mumbai Indians-inspired gold and blue accents to really pop.

To create depth, I used a **glassmorphism** approach. The cards aren't just solid blocks; they have semi-transparent backgrounds with backdrop blurs. This mimics the look of modern HUDs (Heads-Up Displays) in AAA games.

---

## The Journey & Technical Challenges

### 1. The "Hero" Image Problem
One of the first hurdles I hit was the hero image. I had a great photo of Hardik, but it had a stark white background that clashed horribly with my dark theme.

**My Solution:**
Instead of spending hours in Photoshop, I used CSS `mix-blend-mode: screen`. This was a neat trick—it effectively made the white pixels transparent, allowing the dark gradient to show through, while keeping the player visible. I then tweaked the brightness and contrast filters to make him stand out against the new background. It was a quick, code-only fix that saved a lot of time.

### 2. Organizing the Chaos (Information Architecture)
A cricket player has *a lot* of stats. Batting averages, bowling economy, skill levels, special abilities... dumping it all on one page felt overwhelming.

**My Approach:**
I implemented a **Tabbed Navigation system**.
- **Overview Tab:** This is the "hype" page. It shows the hero image, key attributes, and the cool interactive skill tree. It's designed for quick scanning.
- **Stats Tab:** This is for the data nerds. I moved the detailed career tables and the radar chart here.

This separation keeps the UI clean without sacrificing depth.

### 3. Making it Feel "Alive"
A static page feels boring. I wanted the interface to react to the user.

**What I added:**
- **Entrance Animations:** When you load the page, elements don't just appear; they slide in and fade up. I used staggered delays (100ms, 200ms, etc.) so the content cascades in. It feels much more dynamic.
- **Hover Effects:** I added subtle scale and glow effects to the cards. When you hover over a stat, it lifts up slightly. It’s a small detail, but it makes the interface feel tactile.

---

## Key Features I Built

### Real-Time Edit Mode
I didn't want a separate "Settings" page. I wanted users to edit stats right where they see them. I built an "Edit Mode" that toggles input fields directly on the profile cards.
- **Technical Detail:** I used two state objects: `player` (the committed data) and `tempPlayer` (the data being edited). Changes are only saved when you hit the "Save" button, which prevents accidental edits.

### Performance Radar Chart
Numbers in a table are hard to visualize. I integrated `Recharts` to build a Radar Chart (spider graph). This gives an instant visual snapshot of whether a player is a batter, bowler, or all-rounder. I styled it with the same gold accents to match the theme.

### Interactive Skill Tree
This was the most fun part. I wanted to gamify the progression. I built a node-based skill tree where users can "spend" XP to unlock abilities.
- **Logic:** You can only unlock a skill if you have enough XP *and* if the previous node is unlocked. It adds a layer of strategy to the profile management.

### Player Comparison
Recruitment is all about comparing candidates. I added a "Compare" mode that opens a modal overlay. It puts Hardik's stats side-by-side with another player (e.g., Virat Kohli) using a dual-colored radar chart. It’s a powerful tool for making quick decisions.
# Project Report: Hitwicket Player Profile Redesign

## Introduction

When I started this assignment, my goal wasn't just to build a "player profile" but to create an experience that felt native to a high-end cricket strategy game. I wanted the user to feel the excitement of managing a star player like Hardik Pandya. The challenge was to balance a visually rich, immersive interface with the practical needs of a data-heavy dashboard.

This document outlines my journey, the decisions I made, and how I tackled the technical challenges along the way.

---

## Design Philosophy: "Game-First" Aesthetic

I started by asking myself: *What makes a gaming interface feel premium?*

My answer: **Depth, Vibrancy, and Interactivity.**

Instead of a standard flat web design, I opted for a dark, moody aesthetic that fits the "night match" vibe of cricket. I used deep blues and blacks (`#071026` to `#0b0f1a`) as the canvas, which allows the vibrant Mumbai Indians-inspired gold and blue accents to really pop.

To create depth, I used a **glassmorphism** approach. The cards aren't just solid blocks; they have semi-transparent backgrounds with backdrop blurs. This mimics the look of modern HUDs (Heads-Up Displays) in AAA games.

---

## The Journey & Technical Challenges

### 1. The "Hero" Image Problem
One of the first hurdles I hit was the hero image. I had a great photo of Hardik, but it had a stark white background that clashed horribly with my dark theme.

**My Solution:**
Instead of spending hours in Photoshop, I used CSS `mix-blend-mode: screen`. This was a neat trick—it effectively made the white pixels transparent, allowing the dark gradient to show through, while keeping the player visible. I then tweaked the brightness and contrast filters to make him stand out against the new background. It was a quick, code-only fix that saved a lot of time.

### 2. Organizing the Chaos (Information Architecture)
A cricket player has *a lot* of stats. Batting averages, bowling economy, skill levels, special abilities... dumping it all on one page felt overwhelming.

**My Approach:**
I implemented a **Tabbed Navigation system**.
- **Overview Tab:** This is the "hype" page. It shows the hero image, key attributes, and the cool interactive skill tree. It's designed for quick scanning.
- **Stats Tab:** This is for the data nerds. I moved the detailed career tables and the radar chart here.

This separation keeps the UI clean without sacrificing depth.

### 3. Making it Feel "Alive"
A static page feels boring. I wanted the interface to react to the user.

**What I added:**
- **Entrance Animations:** When you load the page, elements don't just appear; they slide in and fade up. I used staggered delays (100ms, 200ms, etc.) so the content cascades in. It feels much more dynamic.
- **Hover Effects:** I added subtle scale and glow effects to the cards. When you hover over a stat, it lifts up slightly. It’s a small detail, but it makes the interface feel tactile.

---

## Key Features I Built

### Real-Time Edit Mode
I didn't want a separate "Settings" page. I wanted users to edit stats right where they see them. I built an "Edit Mode" that toggles input fields directly on the profile cards.
- **Technical Detail:** I used two state objects: `player` (the committed data) and `tempPlayer` (the data being edited). Changes are only saved when you hit the "Save" button, which prevents accidental edits.

### Performance Radar Chart
Numbers in a table are hard to visualize. I integrated `Recharts` to build a Radar Chart (spider graph). This gives an instant visual snapshot of whether a player is a batter, bowler, or all-rounder. I styled it with the same gold accents to match the theme.

### Interactive Skill Tree
This was the most fun part. I wanted to gamify the progression. I built a node-based skill tree where users can "spend" XP to unlock abilities.
- **Logic:** You can only unlock a skill if you have enough XP *and* if the previous node is unlocked. It adds a layer of strategy to the profile management.

### Player Comparison
Recruitment is all about comparing candidates. I added a "Compare" mode that opens a modal overlay. It puts Hardik's stats side-by-side with another player (e.g., Virat Kohli) using a dual-colored radar chart. It’s a powerful tool for making quick decisions.

---

## Tech Stack Choices

- **React & Vite:** Chosen for speed. Vite's HMR (Hot Module Replacement) made tweaking the UI incredibly fast.
- **Tailwind CSS:** I love utility classes for this kind of rapid prototyping. It let me handle responsiveness and hover states without writing a single line of custom CSS file.
- **Lucide React:** For consistent, clean iconography.

### Best Practices Followed
- **Component composition** - Reusable UI components
- **Single responsibility** - Each component has one job
- **Prop drilling avoided** - State lifted appropriately
- **Semantic HTML** - Proper tags for accessibility
- **Consistent naming** - camelCase for JS, kebab-case for CSS
- **Comments** - Explain complex logic

---

## Final Thoughts

This project was a great exercise in balancing form and function. I'm particularly proud of how the **Comparison Mode** and **Skill Tree** turned out—they add real utility while reinforcing the gaming theme.

The code is structured to be modular. You can easily swap out the `samplePlayer` object with an API call, and the entire UI will populate dynamically. It's production-ready logic wrapped in a prototype's skin.

I hope you enjoy exploring it as much as I enjoyed building it!
