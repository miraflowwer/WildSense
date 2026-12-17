# How the static demo works

A single Vite build produces the site in `dist/`. Every script, style, map layer and video used by the app loads from the same site. Relative asset paths let the build run at the site root or under `/WildSense/`. The walkthrough in the README stays outside the site bundle.

## Follow one alert

1. [Demo data](../src/data/demoData.ts) defines the locations, farms, sensors and eight detections. [Scenario setup](../src/data/scenario.ts) supplies the roster, sample notifications and prior actions.
2. The [risk engine](../src/engine/riskEngine.ts) returns a score, a level, point contributions and any uncertainty warning. Manual entries use the same function.
3. The [store](../src/store/store.tsx) keeps the events and review history in memory. [Selectors](../src/store/selectors.ts) filter the events and sort by descending score, then by most recent timestamp.
4. [Leaflet](../src/lib/scenarioMap.ts) draws the scenario on a local illustration. The alert panel reads the selected record. The [tour](../src/components/DemoTour.tsx) guides the visitor through these same controls.
5. The SMS simulator previews a zone message with fictional recipients and fixed delivery results. The outcome form records a decision for the session.

## What persists

Only the selected language is saved in browser storage. Reset restores the scenario in the current tab. Starting the guided demo also resets that tab.

On desktop, **Open team view** opens a second tab as K. Rao. When both tabs are open, the browser’s BroadcastChannel API relays new incident actions between WildSense tabs on the same origin. Each tab keeps its own filters, selections and message previews. Open the second tab first because previous actions are never replayed. This demonstration has no cross-device sync.

## Publishing the archive

GitHub Pages uses GitHub Actions as its source. Each push to `main` starts the [publishing workflow](../.github/workflows/pages.yml). It installs dependencies from the npm lockfile, runs verification, adds the standalone recording player to `dist/walkthrough/` and publishes `dist/`. The app loads independently of the recording.

The [deployment history](https://github.com/miraflowwer/WildSense/deployments) shows which commit is live. To republish the same code, run **Publish WildSense to GitHub Pages** manually from `main`. No scheduled jobs run.

When dependencies change, update both lockfiles. Run `npm install` followed by `pnpm import` and check a clean install with each package manager.
