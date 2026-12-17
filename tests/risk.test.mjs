import assert from 'node:assert/strict'
import test from 'node:test'
import { buildDemoState } from '../src/shared/data/demoData.ts'
import { computeRisk } from '../src/features/alerts/engine/riskEngine.ts'

test('the tour preserves the scores, warning causes and inclusive risk thresholds', () => {
  const events = buildDemoState()
  const herd = events.find(event => event.event_id === 'EVT-1042')
  const uncertain = events.find(event => event.event_id === 'EVT-1045')
  assert.equal(events.length, 8)
  assert.equal(herd.risk_score, 87)
  assert.equal(uncertain.risk_score, 46)
  assert.deepEqual(uncertain.uncertainty, { penalty: 13, warning: 'both' })

  const input = { ...herd, hour: 6, detection_confidence: 0.59 }
  const result = computeRisk(input)
  assert.deepEqual(result.uncertainty, { penalty: 5, warning: 'lowConfidence' })
  assert.doesNotMatch(result.reasons.at(-1).description, /movement/i)
  assert.equal(computeRisk({ ...input, detection_confidence: 0.6 }).uncertainty.penalty, 0)
  const score = result.risk_score
  assert.equal(computeRisk(input, { low: 40, high: score }).risk_level, 'high')
  assert.equal(computeRisk(input, { low: score, high: score + 1 }).risk_level, 'medium')
})
