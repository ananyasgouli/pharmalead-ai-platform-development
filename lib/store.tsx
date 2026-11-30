'use client'

import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { STAGE_TO_STATUS } from './constants'
import { uid } from './format'
import { buildSampleData, estimateValue } from './mock-data'
import { scoreLead } from './scoring'
import type {
  ActivityEntry,
  AppNotification,
  Employee,
  EmployeeRole,
  FollowUpType,
  Hospital,
  HospitalType,
  InquiryStatus,
  Lead,
  LeadSource,
  Opportunity,
  OpportunityStage,
  ProductInterest,
  SalesRep,
} from './types'

/**
 * Demo data store. Everything lives in browser memory for this session only —
 * nothing is persisted. See supabase/schema.sql for the production data model.
 */

interface State {
  hospitals: Hospital[]
  reps: SalesRep[]
  employees: Employee[]
  leads: Lead[]
  opportunities: Opportunity[]
  notifications: AppNotification[]
  hospitalSessionId: string | null
  employeeSessionId: string | null
  referenceCounter: number
}

type Result<T = undefined> = { ok: true; data?: T } | { ok: false; error: string }

export interface InquiryInput {
  productInterest: ProductInterest
  department: string
  requirements: string
  expectedQuantity?: number
  additionalInfo?: string
}

export interface ManualLeadInput extends InquiryInput {
  hospitalName: string
  contactPerson: string
  email: string
  phone: string
  city: string
  state: string
  hospitalType: HospitalType
  source: LeadSource
}

interface Store extends State {
  currentHospital: Hospital | null
  currentEmployee: Employee | null
  registerHospital: (data: Omit<Hospital, 'id' | 'createdAt' | 'isSample'>) => Result
  loginHospital: (email: string, password: string) => Result
  logoutHospital: () => void
  submitInquiry: (data: InquiryInput) => Lead | null
  loginEmployee: (email: string, password: string) => Result<Employee>
  logoutEmployee: () => void
  addLead: (data: ManualLeadInput) => Lead
  updateLead: (id: string, patch: Partial<Lead>, message?: string) => void
  setLeadStatus: (id: string, status: InquiryStatus) => void
  qualifyLead: (id: string) => void
  assignLead: (leadId: string, repId: string) => void
  setOpportunityStage: (oppId: string, stage: OpportunityStage) => void
  scheduleFollowUp: (oppId: string, data: { date: string; type: FollowUpType; notes: string }) => void
  completeFollowUp: (oppId: string, followUpId: string) => void
  addEmployee: (data: { name: string; email: string; password: string; role: EmployeeRole; repId?: string }) => Result
  toggleEmployeeActive: (id: string) => void
  markNotificationRead: (id: string) => void
  markAllNotificationsRead: () => void
}

const StoreContext = createContext<Store | null>(null)

function initialState(): State {
  return { ...buildSampleData(), hospitalSessionId: null, employeeSessionId: null, referenceCounter: 126 }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<State>(initialState)

  const currentHospital = state.hospitals.find((h) => h.id === state.hospitalSessionId) ?? null
  const currentEmployee = state.employees.find((e) => e.id === state.employeeSessionId) ?? null
  const actorName = currentEmployee?.name ?? 'System'

  const activity = (message: string, actor = actorName): ActivityEntry => ({
    id: uid('act'),
    at: new Date().toISOString(),
    actor,
    message,
  })

  const notify = (n: Omit<AppNotification, 'id' | 'createdAt' | 'read'>): AppNotification => ({
    ...n,
    id: uid('n'),
    createdAt: new Date().toISOString(),
    read: false,
  })

  const registerHospital: Store['registerHospital'] = (data) => {
    const email = data.email.trim().toLowerCase()
    if (state.hospitals.some((h) => h.email.toLowerCase() === email)) {
      return { ok: false, error: 'An account with this email already exists.' }
    }
    const hospital: Hospital = { ...data, email, id: uid('hosp'), createdAt: new Date().toISOString(), isSample: false }
    setState((s) => ({ ...s, hospitals: [...s.hospitals, hospital] }))
    return { ok: true }
  }

  const loginHospital: Store['loginHospital'] = (email, password) => {
    const h = state.hospitals.find((x) => x.email.toLowerCase() === email.trim().toLowerCase())
    if (!h || h.password !== password) return { ok: false, error: 'Invalid email or password.' }
    setState((s) => ({ ...s, hospitalSessionId: h.id }))
    return { ok: true }
  }

  const submitInquiry: Store['submitInquiry'] = (data) => {
    const h = currentHospital
    if (!h) return null
    const now = new Date().toISOString()
    const reference = `PLA-2026-${String(state.referenceCounter).padStart(4, '0')}`
    const lead: Lead = {
      id: uid('lead'),
      reference,
      hospitalId: h.id,
      hospitalName: h.name,
      contactPerson: h.contactPerson,
      email: h.email,
      phone: h.phone,
      city: h.city,
      state: h.state,
      hospitalType: h.type,
      department: data.department,
      productInterest: data.productInterest,
      requirements: data.requirements,
      expectedQuantity: data.expectedQuantity,
      additionalInfo: data.additionalInfo,
      source: 'Hospital Portal',
      status: 'Submitted',
      qualified: false,
      assignedRepId: null,
      engagement: 1,
      createdAt: now,
      updatedAt: now,
      activity: [activity('Inquiry submitted via Hospital Portal', h.contactPerson)],
      isSample: false,
    }
    const score = scoreLead(lead)
    const extra: AppNotification[] = [
      notify({ type: 'New Inquiry', title: `New inquiry from ${h.name}`, message: `${data.productInterest} · ${h.city} · ${reference}`, leadId: lead.id }),
    ]
    if (score.priority === 'High') {
      extra.push(
        notify({ type: 'High Priority', title: 'High-priority lead awaiting assignment', message: `${h.name} scored ${score.total}/100 with prototype scoring.`, leadId: lead.id }),
      )
    }
    setState((s) => ({
      ...s,
      leads: [lead, ...s.leads],
      notifications: [...extra, ...s.notifications],
      referenceCounter: s.referenceCounter + 1,
    }))
    return lead
  }

  const loginEmployee: Store['loginEmployee'] = (email, password) => {
    const e = state.employees.find((x) => x.email.toLowerCase() === email.trim().toLowerCase())
    if (!e || e.password !== password) return { ok: false, error: 'Invalid email or password.' }
    if (!e.active) return { ok: false, error: 'This account has been deactivated. Contact your administrator.' }
    setState((s) => ({ ...s, employeeSessionId: e.id }))
    return { ok: true, data: e }
  }

  const addLead: Store['addLead'] = (data) => {
    const now = new Date().toISOString()
    const reference = `PLA-2026-${String(state.referenceCounter).padStart(4, '0')}`
    const lead: Lead = {
      ...data,
      id: uid('lead'),
      reference,
      hospitalId: null,
      status: 'Submitted',
      qualified: false,
      assignedRepId: null,
      engagement: 1,
      createdAt: now,
      updatedAt: now,
      activity: [activity(`Lead created manually (${data.source})`)],
      isSample: false,
    }
    setState((s) => ({ ...s, leads: [lead, ...s.leads], referenceCounter: s.referenceCounter + 1 }))
    return lead
  }

  const updateLead: Store['updateLead'] = (id, patch, message) => {
    setState((s) => ({
      ...s,
      leads: s.leads.map((l) =>
        l.id === id
          ? { ...l, ...patch, updatedAt: new Date().toISOString(), activity: message ? [activity(message), ...l.activity] : l.activity }
          : l,
      ),
    }))
  }

  const setLeadStatus: Store['setLeadStatus'] = (id, status) => updateLead(id, { status }, `Status updated to ${status}`)

  const qualifyLead: Store['qualifyLead'] = (id) => {
    const lead = state.leads.find((l) => l.id === id)
    if (!lead) return
    const score = scoreLead(lead)
    setState((s) => ({
      ...s,
      leads: s.leads.map((l) =>
        l.id === id
          ? {
              ...l,
              qualified: true,
              status: l.status === 'Submitted' ? 'Under Review' : l.status,
              updatedAt: new Date().toISOString(),
              activity: [activity(`Qualified with prototype score ${score.total}/100 (${score.priority} priority)`), ...l.activity],
            }
          : l,
      ),
      opportunities: s.opportunities.map((o) => (o.leadId === id && o.stage === 'New' ? { ...o, stage: 'Qualified' } : o)),
    }))
  }

  const assignLead: Store['assignLead'] = (leadId, repId) => {
    const lead = state.leads.find((l) => l.id === leadId)
    const rep = state.reps.find((r) => r.id === repId)
    if (!lead || !rep) return
    const now = new Date().toISOString()
    const existing = state.opportunities.find((o) => o.leadId === leadId)
    const reassigned = lead.assignedRepId && lead.assignedRepId !== repId
    setState((s) => ({
      ...s,
      leads: s.leads.map((l) =>
        l.id === leadId
          ? {
              ...l,
              assignedRepId: repId,
              status: l.status === 'Submitted' ? 'Under Review' : l.status,
              updatedAt: now,
              activity: [activity(reassigned ? `Reassigned to ${rep.name}` : `Assigned to ${rep.name}`), ...l.activity],
            }
          : l,
      ),
      opportunities: existing
        ? s.opportunities.map((o) => (o.leadId === leadId ? { ...o, repId, updatedAt: now } : o))
        : [
            {
              id: uid('opp'),
              leadId,
              repId,
              stage: lead.qualified ? 'Qualified' : 'New',
              estimatedValue: estimateValue(lead.productInterest, lead.expectedQuantity),
              lastContact: null,
              nextFollowUp: null,
              followUps: [],
              createdAt: now,
              updatedAt: now,
            },
            ...s.opportunities,
          ],
      notifications: [
        notify({ type: 'Lead Assignment', title: `Lead assigned to ${rep.name}`, message: `${lead.hospitalName} · ${lead.productInterest}`, leadId, repId }),
        ...s.notifications,
      ],
    }))
  }

  const setOpportunityStage: Store['setOpportunityStage'] = (oppId, stage) => {
    const opp = state.opportunities.find((o) => o.id === oppId)
    if (!opp) return
    const now = new Date().toISOString()
    const touchesContact = !['New', 'Qualified'].includes(stage)
    setState((s) => ({
      ...s,
      opportunities: s.opportunities.map((o) =>
        o.id === oppId
          ? {
              ...o,
              stage,
              updatedAt: now,
              lastContact: touchesContact ? now : o.lastContact,
              nextFollowUp: stage === 'Converted' || stage === 'Lost' ? null : o.nextFollowUp,
            }
          : o,
      ),
      leads: s.leads.map((l) =>
        l.id === opp.leadId
          ? {
              ...l,
              status: STAGE_TO_STATUS[stage],
              qualified: stage === 'New' ? l.qualified : true,
              engagement: touchesContact ? l.engagement + 1 : l.engagement,
              updatedAt: now,
              activity: [activity(`Opportunity stage updated to ${stage}`), ...l.activity],
            }
          : l,
      ),
    }))
  }

  const scheduleFollowUp: Store['scheduleFollowUp'] = (oppId, data) => {
    const opp = state.opportunities.find((o) => o.id === oppId)
    if (!opp) return
    const date = new Date(`${data.date}T10:00:00+05:30`).toISOString()
    setState((s) => ({
      ...s,
      opportunities: s.opportunities.map((o) =>
        o.id === oppId
          ? {
              ...o,
              nextFollowUp: date,
              updatedAt: new Date().toISOString(),
              followUps: [{ id: uid('fu'), date, type: data.type, notes: data.notes, completed: false, createdBy: actorName }, ...o.followUps],
            }
          : o,
      ),
      leads: s.leads.map((l) =>
        l.id === opp.leadId ? { ...l, activity: [activity(`${data.type} follow-up scheduled for ${data.date}`), ...l.activity] } : l,
      ),
    }))
  }

  const completeFollowUp: Store['completeFollowUp'] = (oppId, followUpId) => {
    const opp = state.opportunities.find((o) => o.id === oppId)
    if (!opp) return
    const fu = opp.followUps.find((f) => f.id === followUpId)
    const now = new Date().toISOString()
    setState((s) => ({
      ...s,
      opportunities: s.opportunities.map((o) => {
        if (o.id !== oppId) return o
        const followUps = o.followUps.map((f) => (f.id === followUpId ? { ...f, completed: true } : f))
        const pending = followUps.filter((f) => !f.completed).sort((a, b) => a.date.localeCompare(b.date))
        return { ...o, followUps, lastContact: now, nextFollowUp: pending[0]?.date ?? null, updatedAt: now }
      }),
      leads: s.leads.map((l) =>
        l.id === opp.leadId
          ? { ...l, engagement: l.engagement + 1, activity: [activity(`${fu?.type ?? 'Follow-up'} completed`), ...l.activity] }
          : l,
      ),
    }))
  }

  const addEmployee: Store['addEmployee'] = (data) => {
    const email = data.email.trim().toLowerCase()
    if (state.employees.some((e) => e.email === email)) return { ok: false, error: 'An employee with this email already exists.' }
    setState((s) => ({
      ...s,
      employees: [...s.employees, { ...data, email, id: uid('emp'), active: true, createdAt: new Date().toISOString() }],
    }))
    return { ok: true }
  }

  const toggleEmployeeActive: Store['toggleEmployeeActive'] = (id) =>
    setState((s) => ({ ...s, employees: s.employees.map((e) => (e.id === id ? { ...e, active: !e.active } : e)) }))

  const markNotificationRead = useCallback(
    (id: string) => setState((s) => ({ ...s, notifications: s.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)) })),
    [],
  )

  const markAllNotificationsRead = useCallback(
    () => setState((s) => ({ ...s, notifications: s.notifications.map((n) => ({ ...n, read: true })) })),
    [],
  )

  const value: Store = {
    ...state,
    currentHospital,
    currentEmployee,
    registerHospital,
    loginHospital,
    logoutHospital: () => setState((s) => ({ ...s, hospitalSessionId: null })),
    submitInquiry,
    loginEmployee,
    logoutEmployee: () => setState((s) => ({ ...s, employeeSessionId: null })),
    addLead,
    updateLead,
    setLeadStatus,
    qualifyLead,
    assignLead,
    setOpportunityStage,
    scheduleFollowUp,
    completeFollowUp,
    addEmployee,
    toggleEmployeeActive,
    markNotificationRead,
    markAllNotificationsRead,
  }

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used inside StoreProvider')
  return ctx
}

export function useScoredLeads(leads: Lead[]) {
  return useMemo(() => leads.map((l) => ({ lead: l, score: scoreLead(l) })), [leads])
}
