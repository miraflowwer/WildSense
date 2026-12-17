<p align="center">
  <img src="src/shared/img/logo.png" width="72" alt="WildSense logo">
</p>

<h1 align="center">WildSense</h1>

<p align="center">
  <strong>Which wildlife sighting needs a ranger's attention first?</strong><br>
  An explainable human-wildlife conflict triage dashboard helping rangers prioritize alerts, inspect risk factors, and coordinate patrol and village responses.
</p>

<p align="center">
  <a href="#recognition">
    <img alt="Second place at AI4Good Incubator 2026" src="https://img.shields.io/badge/AI4Good_2026-2nd_place-f5c451?style=for-the-badge&amp;labelColor=153d36">
  </a>
  <a href="https://miraflowwer.github.io/WildSense/">
    <img alt="Try Live Demo" src="https://img.shields.io/badge/Try_Live_Demo-08785e?style=for-the-badge">
  </a>
  <a href="#bandipur-gate-the-problem-wildsense-solves">
    <img alt="Languages: English, Kannada, Tamil" src="https://img.shields.io/badge/Languages-EN_%C2%B7_KN_%C2%B7_TA-216186?style=for-the-badge">
  </a>
</p>

<p align="center">
  <a href="https://react.dev/">
    <img alt="React" src="https://img.shields.io/badge/React-15536A?style=for-the-badge&amp;logo=react&amp;logoColor=white">
  </a>
  <a href="https://www.typescriptlang.org/">
    <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-245E9D?style=for-the-badge&amp;logo=typescript&amp;logoColor=white">
  </a>
  <a href="https://leafletjs.com/">
    <img alt="Leaflet" src="https://img.shields.io/badge/Leaflet-356d32?style=for-the-badge&amp;logo=leaflet&amp;logoColor=white">
  </a>
  <a href="https://tailwindcss.com/">
    <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-085975?style=for-the-badge&amp;logo=tailwindcss&amp;logoColor=white">
  </a>
  <a href="https://vite.dev/">
    <img alt="Vite" src="https://img.shields.io/badge/Vite-6342B5?style=for-the-badge&amp;logo=vite&amp;logoColor=white">
  </a>
  <a href=".github/workflows/pages.yml">
    <img alt="GitHub Pages" src="https://img.shields.io/badge/GitHub_Pages-20262d?style=for-the-badge&amp;logo=github&amp;logoColor=white">
  </a>
</p>

<p align="center">
  <a href="#recognition">Recognition</a> ·
  <a href="#walkthrough-and-live-demo">Walkthrough</a> ·
  <a href="#run-locally">Run locally</a> ·
  <a href="#bandipur-gate-the-problem-wildsense-solves">About WildSense</a> ·
  <a href="#credits">Credits &amp; FAQ</a>
</p>

---

## Recognition

**Team GAHM** (Global Actions on Habitats and Marine) built WildSense in three days at the **AI4Good Incubator 2026**, organized by [Teens in AI](https://www.teensinai.com/). More than 40 teams took part across Asia, Europe, Africa, and North America, and WildSense placed **second**.

<p align="center">
  <a href="docs/assets/second-place.jpg">
    <img src="docs/assets/second-place.jpg" width="540" alt="The award announcement names Team GAHM (Wildsense) as the second-place winner.">
  </a>
</p>
<p align="center">
  <em>AI4Good Incubator 2026 award announcement naming Team GAHM (WildSense) as second-place winner.</em>
</p>

<table align="center">
  <thead>
    <tr>
      <th align="left">Team member</th>
      <th align="left">Role</th>
      <th align="left">Contribution</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><a href="https://github.com/miraflowwer">Gabriel L.</a></td>
      <td>Technical Lead</td>
      <td>Led implementation from the seven-rule risk engine to the Leaflet map and ranger dashboard.</td>
    </tr>
    <tr>
      <td>Harima K.</td>
      <td>Project Lead</td>
      <td>Coordinated research framing, corridor context, and project direction.</td>
    </tr>
    <tr>
      <td>Mathew M.</td>
      <td>Prototype Lead</td>
      <td>Shaped early prototype workflows, demo storytelling, and presentation.</td>
    </tr>
  </tbody>
</table>
<p align="center">
  <em>Team GAHM (Global Actions on Habitats and Marine) at the AI4Good Incubator 2026.</em>
</p>

<!-- Add the approved certificate at docs/assets/incubator-certificate.pdf when available. -->

---

## Walkthrough and Live Demo

<p align="center">
  <a href="https://miraflowwer.github.io/WildSense/">
    <img src="docs/assets/walkthrough.gif" width="720" alt="Walkthrough of the WildSense map, alert queue, risk breakdown, patrol response, and simulated village warning.">
  </a>
</p>
<p align="center">
  <em>Walkthrough of the WildSense map, ranked alert queue, risk score breakdown, patrol dispatch, and simulated village warning.</em>
</p>

<p align="center">
  <a href="https://miraflowwer.github.io/WildSense/"><strong>Open Live Demo</strong></a> ·
  <a href="hackathon-documentation/demo-vid.mp4"><strong>Download Full Walkthrough MP4 with Audio (1m 23s)</strong></a>
</p>

---

## Run Locally

The [live demo](https://miraflowwer.github.io/WildSense/) runs directly in your browser with no account or installation. To run or modify the code locally, install [Git](https://git-scm.com/downloads) and [Node.js 22](https://nodejs.org/en/download) (`22.18` or later).

1. Clone the repository and enter the project folder.

   ```sh
   git clone https://github.com/miraflowwer/WildSense.git
   cd WildSense
   ```

2. Install dependencies and start the development server.

   ```sh
   npm ci
   npm run dev
   ```

3. Open the local URL printed in your terminal. Press `Ctrl+C` to stop.

<table align="center">
  <thead>
    <tr>
      <th align="left">Package manager</th>
      <th align="left">Install dependencies</th>
      <th align="left">Start WildSense</th>
      <th align="left">Lint, test, and build</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>npm</td>
      <td><code>npm ci</code></td>
      <td><code>npm run dev</code></td>
      <td><code>npm run verify</code></td>
    </tr>
    <tr>
      <td><a href="https://pnpm.io/installation">pnpm</a></td>
      <td><code>pnpm install</code></td>
      <td><code>pnpm dev</code></td>
      <td><code>pnpm run lint &amp;&amp; pnpm test &amp;&amp; pnpm run build</code></td>
    </tr>
  </tbody>
</table>
<p align="center">
  <em>Local development and verification commands for npm and pnpm.</em>
</p>

---

## Bandipur Gate: The Problem WildSense Solves

**Five elephants appear near Bandipur Gate at dusk. Recent sightings trace a path toward farmland, while seven other reports wait in the queue.**

When wildlife detections arrive across a wide corridor, rangers need to decide quickly which alert deserves attention first without trusting an opaque score. **WildSense** brings each sighting onto a shared map, ranks alerts using seven transparent rules, and flags missing information alongside the score so a ranger can verify the evidence before dispatching a patrol or warning a village.

### Transparent 7-Rule Scoring: EVT-1042 vs EVT-1045

Open [WildSense](https://miraflowwer.github.io/WildSense/) and select **Guided demo** to inspect both cases:

1. **Follow the herd (`EVT-1042`, score 87/100).** The simulated detector reports **91% confidence**, and the seven rules assign **87/100** for conflict urgency based on proximity to farmland (5.9 km), movement toward crops, species, nearby history, evening timing, herd size, and dry-season conditions. That score prioritizes review; it does not predict an 87% chance of conflict.
2. **Inspect uncertainty (`EVT-1045`, score 46/100).** Missing movement direction (-8 points) and low detection confidence (-5 points) drop the subtotal from 59 to **46**. WildSense surfaces an explicit warning so a ranger still checks why the score fell.
3. **Coordinate a response.** Acknowledge an alert, assign a patrol, or preview a village SMS for Hangala. All actions stay in your browser.

<p align="center">
  <a href="https://miraflowwer.github.io/WildSense/">
    <img src="docs/assets/dashboard.png" width="760" alt="WildSense dashboard showing the elephant herd trail, ranked alert queue, and the 87/100 risk breakdown.">
  </a>
</p>
<p align="center">
  <em>WildSense dashboard showing the Bandipur corridor map, ranked alert queue, and point-by-point risk breakdown for EVT-1042.</em>
</p>

### Engineering Highlights

- **Vertical Slice Architecture**: Features are organized by domain (`landing`, `alerts`, `map`, `response`) under `src/features/`, keeping UI components, map helpers, and scoring rules cohesive while shared state, types, and i18n live in `src/shared/`.
- **Deterministic, Explainable Risk Engine**: Seven hand-written rules in `riskEngine.ts` return the total score, risk level, exact point breakdown per rule, and uncertainty flags. Manual entries use the exact same calculation.
- **Multi-Tab Team View via BroadcastChannel**: Opening **Open team view** launches a second browser tab as responder K. Rao and syncs incident actions across same-origin tabs with no backend server.
- **Multilingual & Guided Onboarding**: Full dashboard localization in **English, Kannada, and Tamil** paired with an interactive guided tour for first-time reviewers.

```mermaid
flowchart LR
  A[Sample sightings] --> B[Seven scoring rules]
  B --> C[Ranked alerts]
  C --> D[Map and ranger review]
  D --> E[Patrol and SMS preview]
  D <--> F[Team view in another tab]
```

### Repository Structure

<table align="center">
  <thead>
    <tr>
      <th align="left">Path</th>
      <th align="left">Responsibility</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><a href="src/App.tsx"><code>src/App.tsx</code></a></td>
      <td>Top-level application shell, view switching, and guided tour integration.</td>
    </tr>
    <tr>
      <td><a href="src/features/landing/"><code>src/features/landing/</code></a></td>
      <td>Welcome view and scoring methodology overview.</td>
    </tr>
    <tr>
      <td><a href="src/features/alerts/"><code>src/features/alerts/</code></a></td>
      <td>Ranked alert queue, filters, risk breakdown modal, manual entry, outcome form, and the 7-rule <code>engine/</code>.</td>
    </tr>
    <tr>
      <td><a href="src/features/map/"><code>src/features/map/</code></a></td>
      <td>Leaflet corridor map, community view, location picker, and scenario map layers.</td>
    </tr>
    <tr>
      <td><a href="src/features/response/"><code>src/features/response/</code></a></td>
      <td>Operations bar, multi-tab team board, and simulated village SMS preview.</td>
    </tr>
    <tr>
      <td><a href="src/shared/"><code>src/shared/</code></a></td>
      <td>Store state, BroadcastChannel sync, demo data, English/Kannada/Tamil i18n, and shared components.</td>
    </tr>
    <tr>
      <td><a href="tests/"><code>tests/</code></a></td>
      <td>Regression tests verifying scoring rules, boundary conditions, and uncertainty penalties.</td>
    </tr>
    <tr>
      <td><a href="docs/"><code>docs/</code></a></td>
      <td><a href="docs/risk-engine.md">Risk engine math</a>, <a href="docs/architecture.md">architecture guide</a>, and <a href="docs/research-and-ethics.md">research and ethics</a>.</td>
    </tr>
  </tbody>
</table>
<p align="center">
  <em>Vertical slice organization of the WildSense frontend, tests, and documentation.</em>
</p>

---

## Credits

**Team GAHM** built WildSense during the **AI4Good Incubator 2026** (Teens in AI), finishing in **2nd place** out of more than 40 international teams.

<table align="center">
  <thead>
    <tr>
      <th align="left">Contributor</th>
      <th align="left">Role</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><a href="https://github.com/miraflowwer">Gabriel L.</a></td>
      <td>Technical Lead</td>
    </tr>
    <tr>
      <td>Harima K.</td>
      <td>Project Lead</td>
    </tr>
    <tr>
      <td>Mathew M.</td>
      <td>Prototype Lead</td>
    </tr>
  </tbody>
</table>
<p align="center">
  <em>Credits for the AI4Good Incubator 2026 WildSense prototype.</em>
</p>

## FAQ

**Why use seven hand-written rules instead of a machine learning classifier?**  
A ranger reviewing an alert needs to see why a sighting ranked first and what data is missing. Transparent point contributions let responders question the ranking, whereas a black-box score hides missing signals.

**What does a score of 87/100 mean?**  
It represents 87 urgency points on the demo scale across seven factors. It is a triage priority score, not a statistical probability of conflict.

**Why does EVT-1045 get flagged for review even though its score is lower?**  
Unknown movement direction and low detection confidence subtract 13 points from EVT-1045, dropping it to 46/100. Because missing data can push an uncertain sighting down the queue, WildSense displays an explicit warning so rangers do not overlook it.

**Does WildSense require a backend server or send real SMS alerts?**  
No. The entire demo runs client-side in your browser using eight fictional sightings and an illustrated corridor around Bandipur, Nagarhole, and Mudumalai. Dispatches and SMS previews stay inside the browser session.

**How does the second-tab team view stay in sync?**  
Both tabs share the same browser origin and exchange incident actions through the browser's `BroadcastChannel` API. Open the team view tab before taking actions, as earlier actions are not replayed.
