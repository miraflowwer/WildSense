# Research and ethics

The hackathon question was how rangers could decide which detections around farms deserve attention first. The team modeled a corridor inspired by Bandipur, Nagarhole and Mudumalai in southern India. The demo uses real place names with illustrative boundaries, synthetic sightings and fictional responders.

The team’s background reading included [reporting on elephant range and conflict in India](https://india.mongabay.com/2025/09/expanding-elephant-range-fuels-human-wildlife-conflict/) and [a paper in Nature Sustainability](https://www.nature.com/articles/s41893-022-00970-0). These links give context for the design question. No external dataset trains the scoring rules or supplies the demo at runtime.

## Limits of the demonstration

- Each contribution can be inspected. The team chose the weights for a prototype. Measuring missed incidents and false alarms would require independent field data.
- A missing signal can lower a score. The interface flags uncertainty so a ranger can review the evidence.
- Anyone with access to the site can inspect all bundled data and coordinates. The SMS example uses a zone name, but the dashboard has no access restrictions. Use fictional data only.
- All dispatches, delivery receipts, replies and outcomes stay in the simulation. The app cannot contact a ranger or warn a community.

Real use would require community input, field validation, safeguards for sensitive wildlife locations and an independent review of access and consent.
