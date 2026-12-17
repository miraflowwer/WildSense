<h1 align="center">WildSense</h1>
<p align="center"><strong>Which wildlife sighting needs a ranger’s attention first?</strong></p>
<p align="center">
  <a href="#second-place-at-ai4good"><img alt="Second place at AI4Good Incubator 2026" src="https://img.shields.io/badge/AI4Good_2026-2nd_place-f5c451?style=for-the-badge&amp;labelColor=153d36"></a>
  <a href="https://miraflowwer.github.io/WildSense/"><img alt="Try the live demo" src="https://img.shields.io/badge/Try_the_live_demo-08785e?style=for-the-badge"></a>
  <a href="https://miraflowwer.github.io/WildSense/walkthrough/"><img alt="Watch with sound, 1 minute 23 seconds" src="https://img.shields.io/badge/Watch_with_sound-1m_23s-216186?style=for-the-badge"></a>
</p>

Five elephants appear near Bandipur Gate at dusk. The last few sightings trace a path toward farmland. A ranger has seven other reports waiting. Should this herd move to the front of the queue?

**WildSense** brings those clues together on a map. It ranks sightings by the risk of conflict between people and wildlife, shows the reasons behind each score, and lets a ranger decide when to send a patrol or warn a village.

## The hackathon walkthrough

[![Gabriel demonstrates the map, alert queue, risk breakdown, patrol response and simulated village warning](docs/assets/walkthrough.gif)](https://miraflowwer.github.io/WildSense/walkthrough/)

[Watch the original recording with sound](https://miraflowwer.github.io/WildSense/walkthrough/) · [Download the MP4](hackathon-documentation/demo-vid.mp4) · [Try the guided demo](https://miraflowwer.github.io/WildSense/)

## Second place at AI4Good

**Team GAHM** (Global Actions on Habitats and Marine) built WildSense in three days at the **AI4Good Incubator 2026**, organized by [Teens in AI](https://www.teensinai.com/). More than 40 teams took part across Asia, Europe, Africa and North America. Our team placed **second**.

<p align="center">
  <a href="docs/assets/second-place.jpg"><img src="docs/assets/second-place.jpg" width="540" alt="The award announcement names Team GAHM (Wildsense) as the second-place winner."></a>
</p>

### Meet Team GAHM

| Team member | Role |
| --- | --- |
| [Gabriel L.](https://github.com/miraflowwer) | Technical Lead |
| Harima K. | Project Lead |
| Mathew M. | Prototype Lead |

**Gabriel’s technical contribution.** I led the implementation of WildSense, from scoring incoming sightings to building the map and ranger dashboard. One design decision shaped the whole project. A ranger should be able to question the ranking. That meant showing exactly how much each clue contributed and flagging missing information alongside the score.

<!-- Add the approved certificate at docs/assets/incubator-certificate.pdf when available. -->

## Follow the elephant alert

Open [WildSense](https://miraflowwer.github.io/WildSense/) and choose **Guided demo**. You can start immediately without an account or installation.

1. **Follow the herd.** Select **EVT-1042** and trace its recent movements toward farmland.
2. **Read the two numbers.** The simulated detector reports **91% confidence** in the sighting. WildSense assigns **87/100** for conflict risk. That score tells the ranger how urgently to review the alert. It does not predict an 87% chance of conflict.
3. **Choose a response.** Acknowledge the alert, assign a patrol and preview a message for Hangala. No message leaves your browser.

[![The current dashboard shows the herd’s trail, the alert queue and the points behind the score of 87](docs/assets/dashboard.png)](https://miraflowwer.github.io/WildSense/)

Try **EVT-1045** next. Missing movement data and low confidence cost it 13 points. The warning shows why a ranger should still check it. Use the **…** menu to reset or replay the tour.

## Inside the prototype

[![React](https://img.shields.io/badge/React-142e3c?logo=react)](src/App.tsx)
[![TypeScript](https://img.shields.io/badge/TypeScript-24599a?logo=typescript&logoColor=white)](src/engine/riskEngine.ts)
[![Leaflet](https://img.shields.io/badge/Leaflet-356d32?logo=leaflet&logoColor=white)](src/lib/scenarioMap.ts)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-085975?logo=tailwindcss)](src/components/AlertPanel.tsx)
[![Vite](https://img.shields.io/badge/Vite-5840ac?logo=vite&logoColor=white)](vite.config.ts)
[![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-20262d?logo=github)](.github/workflows/pages.yml)

The recording shows the hackathon build. The archived demo runs entirely in your browser with eight fictional sightings, an illustrated map and simulated patrols. The dashboard supports English, Kannada and Tamil. The tour is in English.

```mermaid
flowchart LR
  A[Sample sightings] --> B[Seven scoring rules]
  B --> C[Ranked alerts]
  C --> D[Map and ranger review]
  D --> E[Patrol and SMS preview]
  D <--> F[Team view in another tab]
```

- [How the score works](docs/risk-engine.md) walks through the arithmetic behind an alert.
- [Architecture](docs/architecture.md) explains how two tabs share updates without a server.
- [Research and ethics](docs/research-and-ethics.md) covers the limits of the simulated detections and scoring rules. The system has no field validation.

## Run it on your computer

The [live demo](https://miraflowwer.github.io/WildSense/) is the easiest way to explore. To work with the code, install [Git](https://git-scm.com/downloads) and [Node.js 22](https://nodejs.org/en/download) (22.18 or later in the 22.x series). Node includes npm.

**Get your first copy.** Open Terminal or PowerShell and run these commands.

```sh
git clone https://github.com/miraflowwer/WildSense.git
cd WildSense
```

**Start the app.** Choose one of the following methods. Open the local address printed in the terminal. Press Ctrl+C to stop.

| Package manager | Install dependencies | Start WildSense | Check and build |
| --- | --- | --- | --- |
| npm | `npm ci` | `npm run dev` | `npm run verify` |
| [pnpm](https://pnpm.io/installation) | `pnpm install --frozen-lockfile` | `pnpm dev` | `pnpm run verify` |

**Update an existing copy.** From your WildSense folder, save your work and run the following commands. Then repeat the install and start steps above.

```sh
git switch main
git pull --ff-only origin main
```
