import {
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  type ReactNode,
} from 'react'
import type {
  StoreState,
  StoreAction,
  DetectionEvent,
  OutcomeRecord,
  Kpis,
  SmsState,
  RangerProfile,
  AuditTrailEntry,
} from '../types'
import { sensors, farmZones, USER } from '../data/demoData'
import { SEED_PROFILES, SEED_NOTIFICATIONS, seedEventsWithAudit } from '../data/scenario'
import { haversineKm } from '../../features/alerts/engine/geo'
import { StoreContext, type StoreContextValue } from './storeContext'

const EMPTY_SMS: SmsState = {
  openEventId: null,
  sentAt: null,
  delivered: 0,
  failed: 0,
  replies: [],
  allClearSent: false,
}

// Actions that mutate the shared demo scenario and are safe to sync across windows.
// Session-local actions (identity, tabs, filters, selections, modals, tour state)
// are deliberately excluded so a teammate window never reconfigures the main window.
const BROADCAST_ACTIONS = new Set<StoreAction['type']>([
  'ACKNOWLEDGE',
  'CONTACT_RANGER',
  'MONITOR',
  'ESCALATE',
  'MARK_FALSE',
  'RESOLVE',
  'ADD_EVENT',
])

function computeKpis(events: DetectionEvent[]): Kpis {
  const sensorsOnline = sensors.filter((s) => s.online).length
  const communitiesAffected = farmZones.filter((z) =>
    events.some(
      (e) =>
        e.status !== 'dismissed' &&
        e.status !== 'resolved' &&
        haversineKm(
          { lat: e.position.lat, lng: e.position.lng },
          { lat: z.center[0], lng: z.center[1] },
        ) -
          z.radiusKm <=
          5,
    ),
  ).length
  const outcomes = events.filter((e) => e.outcome != null)
  const avgResponseMinutes = outcomes.length
    ? Math.round(
        outcomes.reduce(
          (sum, e) => sum + (e.outcome as OutcomeRecord).responseMinutes,
          0,
        ) / outcomes.length,
      )
    : 0
  return {
    sensorsOnline,
    sensorsTotal: sensors.length,
    communitiesAffected,
    avgResponseMinutes,
  }
}

function initialState(): StoreState {
  const events = seedEventsWithAudit()
  return {
    events,
    selectedId: null,
    filter: { species: '', risk: '', status: 'awaiting_review', zone: '', community: '' },
    railTab: 'alerts',
    filtersExpanded: false,
    sms: { ...EMPTY_SMS },
    kpis: computeKpis(events),
    rangerName: USER.name,
    rangerSector: 'Central Corridor',
    notifications: [...SEED_NOTIFICATIONS],
    profiles: [...SEED_PROFILES],
  }
}

function appendAudit(
  events: DetectionEvent[],
  eventId: string,
  entry: AuditTrailEntry,
): DetectionEvent[] {
  return events.map((e) =>
    e.event_id === eventId
      ? { ...e, auditTrail: [...(e.auditTrail ?? []), entry] }
      : e,
  )
}

function updateProfileActivity(
  profiles: RangerProfile[],
  actorName: string,
  actionText: string,
): RangerProfile[] {
  const existing = profiles.find((p) => p.name === actorName)
  if (!existing) {
    return [
      ...profiles,
      {
        userId: `usr-${Date.now()}`,
        name: actorName,
        sector: 'Central Corridor',
        onDutySince: new Date().toISOString(),
        lastAction: actionText,
        lastActiveAt: new Date().toISOString(),
      },
    ]
  }
  return profiles.map((p) =>
    p.name === actorName
      ? { ...p, lastAction: actionText, lastActiveAt: new Date().toISOString() }
      : p,
  )
}

function reducer(state: StoreState, action: StoreAction): StoreState {
  const now = new Date().toISOString()

  switch (action.type) {
    case 'SELECT_ALERT':
      return { ...state, selectedId: action.id || null }

    case 'SET_RAIL_TAB':
      return { ...state, railTab: action.tab }

    case 'TOGGLE_FILTERS':
      return {
        ...state,
        filtersExpanded: action.expanded !== undefined ? action.expanded : !state.filtersExpanded,
      }

    case 'SET_RANGER_NAME':
      return { ...state, rangerName: action.name.trim() || USER.name }

    case 'CONTACT_RANGER': {
      const actor = action.actor || state.rangerName
      const entry: AuditTrailEntry = {
        actor,
        action: 'Contacted field patrol unit',
        at: now,
      }
      const updatedEvents = state.events.map((e) =>
        e.event_id === action.id
          ? {
              ...e,
              rangerContactedAt: e.rangerContactedAt ?? now,
              owner: e.owner ?? actor,
              auditTrail: [...(e.auditTrail ?? []), entry],
            }
          : e,
      )
      return {
        ...state,
        events: updatedEvents,
        profiles: updateProfileActivity(state.profiles, actor, `Contacted patrol for ${action.id}`),
      }
    }

    case 'ACKNOWLEDGE': {
      const actor = action.actor || state.rangerName
      const entry: AuditTrailEntry = {
        actor,
        action: 'Claimed and acknowledged alert',
        at: now,
      }
      const updatedEvents = state.events.map((e) =>
        e.event_id === action.id
          ? {
              ...e,
              status: 'under_review' as const,
              owner: actor,
              acknowledgedAt: e.acknowledgedAt ?? now,
              auditTrail: [...(e.auditTrail ?? []), entry],
            }
          : e,
      )
      return {
        ...state,
        events: updatedEvents,
        profiles: updateProfileActivity(state.profiles, actor, `Acknowledged ${action.id}`),
      }
    }

    case 'MONITOR': {
      const actor = action.actor || state.rangerName
      const entry: AuditTrailEntry = {
        actor,
        action: 'Marked for continuous active monitoring',
        at: now,
      }
      const updatedEvents = state.events.map((e) =>
        e.event_id === action.id
          ? {
              ...e,
              status: 'monitoring' as const,
              owner: e.owner ?? actor,
              auditTrail: [...(e.auditTrail ?? []), entry],
            }
          : e,
      )
      return {
        ...state,
        events: updatedEvents,
        profiles: updateProfileActivity(state.profiles, actor, `Monitoring ${action.id}`),
      }
    }

    case 'ESCALATE': {
      const actor = action.actor || state.rangerName
      const entry: AuditTrailEntry = {
        actor,
        action: 'Escalated priority to maximum alert level',
        at: now,
      }
      const updatedEvents = state.events.map((e) =>
        e.event_id === action.id
          ? {
              ...e,
              status: 'escalated' as const,
              auditTrail: [...(e.auditTrail ?? []), entry],
            }
          : e,
      )
      return {
        ...state,
        events: updatedEvents,
        profiles: updateProfileActivity(state.profiles, actor, `Escalated ${action.id}`),
      }
    }

    case 'MARK_FALSE': {
      const actor = action.actor || state.rangerName
      const entry: AuditTrailEntry = {
        actor,
        action: `Dismissed as false alert: "${action.note}"`,
        at: now,
      }
      const updatedEvents = state.events.map((e) =>
        e.event_id === action.id
          ? {
              ...e,
              status: 'dismissed' as const,
              auditTrail: [...(e.auditTrail ?? []), entry],
              outcome: {
                confirmed: false,
                conflictPrevented: false,
                actionTaken: 'None',
                feedback: 'false' as const,
                responseMinutes: 0,
                notes: action.note,
              },
            }
          : e,
      )
      return {
        ...state,
        events: updatedEvents,
        profiles: updateProfileActivity(state.profiles, actor, `Dismissed ${action.id}`),
      }
    }

    case 'RESOLVE': {
      const actor = action.actor || state.rangerName
      const entry: AuditTrailEntry = {
        actor,
        action: `Resolved incident (${action.outcome.actionTaken}): "${action.outcome.notes}"`,
        at: now,
      }
      const updatedEvents = state.events.map((e) =>
        e.event_id === action.id
          ? {
              ...e,
              status: 'resolved' as const,
              outcome: action.outcome,
              auditTrail: [...(e.auditTrail ?? []), entry],
            }
          : e,
      )
      return {
        ...state,
        events: updatedEvents,
        profiles: updateProfileActivity(state.profiles, actor, `Resolved ${action.id}`),
      }
    }

    case 'SET_FILTER':
      return {
        ...state,
        filter: { ...state.filter, ...action.patch },
      }

    case 'OPEN_SMS':
      return {
        ...state,
        sms: {
          openEventId: action.id,
          sentAt: null,
          delivered: 0,
          failed: 0,
          replies: [],
          allClearSent: false,
        },
      }

    case 'CLOSE_SMS':
      return { ...state, sms: { ...state.sms, openEventId: null } }

    case 'SEND_SMS': {
      const actor = action.actor || state.rangerName
      let nextEvents = state.events
      if (state.sms.openEventId) {
        const entry: AuditTrailEntry = {
          actor,
          action: 'Dispatched community early warning SMS',
          at: now,
        }
        nextEvents = appendAudit(state.events, state.sms.openEventId, entry)
      }
      return {
        ...state,
        events: nextEvents,
        sms: {
          ...state.sms,
          sentAt: now,
          delivered: 5,
          failed: 1,
        },
        profiles: updateProfileActivity(state.profiles, actor, 'Sent Community SMS Warning'),
      }
    }

    case 'SMS_REPLY':
      return {
        ...state,
        sms: {
          ...state.sms,
          replies: [
            ...state.sms.replies,
            { text: action.text, at: now },
          ],
        },
      }

    case 'SEND_ALL_CLEAR': {
      const actor = action.actor || state.rangerName
      let nextEvents = state.events
      if (state.sms.openEventId) {
        const entry: AuditTrailEntry = {
          actor,
          action: 'Sent all-clear notification to community',
          at: now,
        }
        nextEvents = appendAudit(state.events, state.sms.openEventId, entry)
      }
      return {
        ...state,
        events: nextEvents,
        sms: { ...state.sms, allClearSent: true },
        profiles: updateProfileActivity(state.profiles, actor, 'Sent All-Clear notification'),
      }
    }

    case 'ADD_EVENT':
      return {
        ...state,
        events: [action.event, ...state.events],
        selectedId: action.event.event_id,
      }

    case 'RESET_EVENT_STATUS':
      return {
        ...state,
        events: state.events.map((e) =>
          e.event_id === action.id ? { ...e, status: action.status } : e,
        ),
      }

    case 'CLEAR_RANGER_CONTACT':
      return {
        ...state,
        events: state.events.map((e) =>
          e.event_id === action.id ? { ...e, rangerContactedAt: null } : e,
        ),
      }

    case 'RESET_DEMO':
      return { ...initialState(), rangerName: state.rangerName }

    case 'ADD_NOTIFICATION':
      return {
        ...state,
        notifications: [action.notification, ...state.notifications],
      }

    case 'MARK_NOTIFICATIONS_READ':
      return {
        ...state,
        notifications: state.notifications.map((n) => ({ ...n, read: true })),
      }

    case 'MARK_NOTIFICATION_READ':
      return {
        ...state,
        notifications: state.notifications.map((n) =>
          n.id === action.id ? { ...n, read: true } : n,
        ),
      }

    case 'CLEAR_NOTIFICATIONS':
      return {
        ...state,
        notifications: [],
      }

    default:
      return state
  }
}

export function GahmProvider({ children }: { children: ReactNode }) {
  const [state, rawDispatch] = useReducer(reducer, undefined, initialState)
  const stateRef = useRef(state)
  stateRef.current = state
  const channelRef = useRef<BroadcastChannel | null>(null)

  // BroadcastChannel setup for synchronized 2-window demo experience
  useEffect(() => {
    if (typeof BroadcastChannel === 'undefined') return
    const channel = new BroadcastChannel('wildsense-demo-sync')
    channelRef.current = channel

    channel.onmessage = (event: MessageEvent) => {
      const data = event.data
      if (!data || typeof data !== 'object') return

      if (data.type === 'SYNC_ACTION' && data.action) {
        if (!BROADCAST_ACTIONS.has(data.action.type) || typeof data.actor !== 'string') return
        // Attribute the remote action to its acting ranger so the shared audit trail
        // and notification feed show the true author, not this window's identity.
        const incomingAction = {
          ...(data.action as StoreAction),
          actor: data.actor,
        } as StoreAction
        rawDispatch(incomingAction)

        // Generate in-app toast notification for remote action
        if (data.actor && data.actor !== stateRef.current.rangerName) {
          const actionSummary =
            incomingAction.type === 'ACKNOWLEDGE'
              ? `acknowledged ${('id' in incomingAction ? incomingAction.id : '')}`
              : incomingAction.type === 'CONTACT_RANGER'
                ? `contacted patrol for ${('id' in incomingAction ? incomingAction.id : '')}`
                : incomingAction.type === 'MONITOR'
                  ? `monitoring ${('id' in incomingAction ? incomingAction.id : '')}`
                  : incomingAction.type === 'RESOLVE'
                    ? `resolved ${('id' in incomingAction ? incomingAction.id : '')}`
                    : 'updated corridor event'

          rawDispatch({
            type: 'ADD_NOTIFICATION',
            notification: {
              id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
              message: `${data.actor} ${actionSummary}`,
              timestamp: new Date().toISOString(),
              read: false,
              actor: data.actor,
              eventId: 'id' in incomingAction ? (incomingAction.id as string) : undefined,
            },
          })
        }
      }
    }

    return () => {
      channel.close()
      channelRef.current = null
    }
  }, [])

  const dispatch = useCallback(
    (action: StoreAction) => {
      rawDispatch(action)

      // Only send scenario updates. Each window keeps its own selection and identity.
      if (channelRef.current && BROADCAST_ACTIONS.has(action.type)) {
        try {
          channelRef.current.postMessage({
            type: 'SYNC_ACTION',
            action,
            actor: stateRef.current.rangerName,
            timestamp: new Date().toISOString(),
          })
        } catch {
          // BroadcastChannel best effort
        }
      }
    },
    [rawDispatch],
  )

  const kpis = useMemo(() => computeKpis(state.events), [state.events])
  const fullState = useMemo<StoreState>(
    () => ({ ...state, kpis }),
    [state, kpis],
  )
  const value = useMemo<StoreContextValue>(
    () => ({ state: fullState, dispatch }),
    [fullState, dispatch],
  )
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}
