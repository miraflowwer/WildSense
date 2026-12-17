import { THRESHOLDS, WEIGHTS } from '../alerts/engine/config'

const labels: Record<keyof typeof WEIGHTS, string> = {
  proximity: 'Distance to farmland',
  movement: 'Direction of movement',
  species: 'Species',
  history: 'Nearby incidents',
  timeOfDay: 'Time of day',
  groupSize: 'Group size',
  weather: 'Weather',
}

export default function MethodologyView({ onBack }: { onBack: () => void }) {
  return (
    <main className="min-h-dvh bg-[#FDFBF7] px-5 py-10 text-[#123524]">
      <article className="mx-auto max-w-2xl space-y-6">
        <button className="font-bold underline" onClick={onBack}>← Back to WildSense</button>
        <h1 className="text-4xl font-black">How the score works</h1>
        <p>WildSense uses seven rules to rank detections for ranger review. Each rule adds points up to the limit below.</p>
        <dl className="divide-y divide-neutral-200 rounded-2xl border border-[#E8E2D5] bg-white px-6">
          {(Object.keys(labels) as (keyof typeof WEIGHTS)[]).map(key => (
            <div key={key} className="flex justify-between py-3">
              <dt>{labels[key]}</dt>
              <dd className="font-bold text-[#C05621]">{WEIGHTS[key]}</dd>
            </div>
          ))}
        </dl>
        <p>Unknown movement earns zero movement points and subtracts eight more. Confidence below 60% subtracts five. Both conditions trigger a warning for manual review.</p>
        <p>Scores range from 0 to 100. Medium risk starts at {THRESHOLDS.low} and high risk starts at {THRESHOLDS.high}.</p>
        <p>These are design choices from the hackathon. The score orders the simulated incidents and cannot estimate the probability of an encounter.</p>
      </article>
    </main>
  )
}
