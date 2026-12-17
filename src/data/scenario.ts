import type { AuditTrailEntry, DetectionEvent, InAppNotification, RangerProfile } from '../types'
import { buildDemoState, USER } from './demoData'

export const SEED_PROFILES: RangerProfile[] = [
  {
    userId: 'demo-p1',
    name: 'K. Rao',
    sector: 'Masinagudi',
    onDutySince: new Date(Date.now() - 3600000 * 3.5).toISOString(),
    lastAction: 'Acknowledged EVT-1043',
    lastActiveAt: new Date(Date.now() - 1000 * 60 * 4).toISOString(),
  },
  {
    userId: 'demo-p2',
    name: 'S. Gowda',
    sector: 'Hangala',
    onDutySince: new Date(Date.now() - 3600000 * 4.2).toISOString(),
    lastAction: 'Patrol dispatched for EVT-1040',
    lastActiveAt: new Date(Date.now() - 1000 * 60 * 18).toISOString(),
  },
  {
    userId: 'demo-p3',
    name: 'P. Naik',
    sector: 'Beechanahalli',
    onDutySince: new Date(Date.now() - 3600000 * 2.1).toISOString(),
    lastAction: 'Monitoring EVT-1045',
    lastActiveAt: new Date(Date.now() - 1000 * 60 * 24).toISOString(),
  },
  {
    userId: 'demo-p4',
    name: USER.name,
    sector: 'Central Corridor',
    onDutySince: new Date(Date.now() - 3600000 * 1).toISOString(),
    lastAction: 'Active on Duty',
    lastActiveAt: new Date().toISOString(),
  },
]

export const SEED_NOTIFICATIONS: InAppNotification[] = [
  {
    id: 'seed-notif-1',
    message: 'K. Rao acknowledged EVT-1043 (Elephant herd in Masinagudi sector)',
    timestamp: new Date(Date.now() - 1000 * 60 * 4).toISOString(),
    read: false,
    actor: 'K. Rao',
    eventId: 'EVT-1043',
  },
]

export function seedEventsWithAudit(): DetectionEvent[] {
  const events = buildDemoState()
  return events.map((e) => {
    const audit: AuditTrailEntry[] = []
    if (e.event_id === 'EVT-1040') {
      audit.push(
        { actor: 'S. Gowda', action: 'Acknowledged alert', at: '2026-08-12T14:15:00Z' },
        { actor: 'S. Gowda', action: 'Contacted field patrol unit', at: '2026-08-12T14:20:00Z' },
        { actor: 'S. Gowda', action: 'Sent community warning SMS (5 delivered)', at: '2026-08-12T14:25:00Z' },
        { actor: 'S. Gowda', action: 'Resolved: De-escalated before crop damage', at: '2026-08-12T14:45:00Z' },
      )
    } else if (e.event_id === 'EVT-1043') {
      audit.push({ actor: 'K. Rao', action: 'Acknowledged alert', at: '2026-08-12T20:18:00Z' })
    } else if (e.event_id === 'EVT-1045') {
      audit.push({ actor: 'P. Naik', action: 'Initiated active monitoring', at: '2026-08-12T21:05:00Z' })
    }
    return { ...e, auditTrail: audit }
  })
}
