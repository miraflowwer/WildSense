# Reading the risk score

WildSense ranks sightings with seven hand-written rules. A score of 87 means 87 points on the demo scale. It does not mean an 87% chance of conflict.

## Why EVT-1042 scores 87

| Signal | Scenario input | Points | Maximum |
| --- | --- | ---: | ---: |
| Proximity | The herd is 5.9 km from the farm boundary. | 14 | 25 |
| Movement | The herd is moving toward farmland. | 20 | 20 |
| Species | The detection identifies elephants. | 15 | 15 |
| History | Three nearby incidents contribute five points each. | 15 | 15 |
| Time | The detection falls in the evening window. | 10 | 10 |
| Group size | The estimate is five animals. | 8 | 10 |
| Weather | The scenario uses dry season conditions. | 5 | 5 |
| **Total** | **No uncertainty adjustment applies.** | **87** | **100** |

Proximity earns 25 points within 1 km and falls linearly to zero at 12 km, rounded to whole points. The seeded scenarios supply distances directly. Manual entries use the shortest distance to the edge of a modeled farm circle.

The prototype uses UTC for its simulated clock. Its peak windows run from 05:00 to before 08:00 and from 17:00 to before 20:00. They are fixed examples, independent of local daylight.

## Why EVT-1045 needs review

Unknown movement contributes zero movement points and subtracts eight additional points. Detection confidence below 60% subtracts five more. EVT-1045 meets both conditions, so its subtotal of 59 falls to **46**. Lower confidence can move a record down the queue even when the situation remains unclear. The panel flags that limitation.

The engine limits the final result to 0–100. Low risk covers 0–39, medium covers 40–69 and high starts at 70. The ranger chooses the response.

See the [configuration](../src/features/alerts/engine/config.ts), [calculation](../src/features/alerts/engine/riskEngine.ts) and [regression test](../tests/risk.test.mjs) for the exact rules and boundary checks.
