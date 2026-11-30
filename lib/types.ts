export type HospitalType =
  | 'Multispecialty Hospital'
  | 'General Hospital'
  | 'Specialty Hospital'
  | 'Clinic'
  | 'Diagnostic Laboratory'
  | 'Pharmacy'

export type ProductInterest =
  | 'Oncology Diagnostics'
  | 'Cardiology Therapeutics'
  | 'Diabetes Care'
  | 'Critical Care & Antibiotics'
  | 'Vaccines & Immunology'
  | 'Respiratory Care'
  | 'Neurology'
  | 'General Medicines'

export type InquiryStatus = 'Submitted' | 'Under Review' | 'Contacted' | 'In Progress' | 'Closed'

export type Priority = 'High' | 'Medium' | 'Low'

export type OpportunityStage =
  | 'New'
  | 'Qualified'
  | 'Contacted'
  | 'Demo Scheduled'
  | 'Negotiation'
  | 'Converted'
  | 'Lost'

export type EmployeeRole = 'Administrator' | 'Sales Manager' | 'Sales Representative'

export type LeadSource =
  | 'Hospital Portal'
  | 'Manual Entry'
  | 'Medical Conference'
  | 'Referral'
  | 'Website'

export type Availability = 'Available' | 'Busy' | 'On Leave'

export type FollowUpType = 'Call' | 'Email' | 'Meeting' | 'Product Demo'

export interface Hospital {
  id: string
  name: string
  contactPerson: string
  email: string
  phone: string
  city: string
  state: string
  type: HospitalType
  department: string
  /** Demo-only. Real passwords are handled by Supabase Auth and never stored client-side. */
  password: string
  createdAt: string
  isSample: boolean
}

export interface ActivityEntry {
  id: string
  at: string
  actor: string
  message: string
}

export interface Lead {
  id: string
  reference: string
  hospitalId: string | null
  hospitalName: string
  contactPerson: string
  email: string
  phone: string
  city: string
  state: string
  hospitalType: HospitalType
  department: string
  productInterest: ProductInterest
  requirements: string
  expectedQuantity?: number
  additionalInfo?: string
  source: LeadSource
  status: InquiryStatus
  qualified: boolean
  assignedRepId: string | null
  engagement: number
  createdAt: string
  updatedAt: string
  activity: ActivityEntry[]
  isSample: boolean
}

export interface SalesRep {
  id: string
  name: string
  email: string
  phone: string
  city: string
  state: string
  territory: string[]
  products: ProductInterest[]
  segments: HospitalType[]
  capacity: number
  availability: Availability
}

export interface Employee {
  id: string
  name: string
  email: string
  /** Demo-only credential. */
  password: string
  role: EmployeeRole
  repId?: string
  active: boolean
  createdAt: string
}

export interface FollowUp {
  id: string
  date: string
  type: FollowUpType
  notes: string
  completed: boolean
  createdBy: string
}

export interface Opportunity {
  id: string
  leadId: string
  repId: string
  stage: OpportunityStage
  estimatedValue: number
  lastContact: string | null
  nextFollowUp: string | null
  followUps: FollowUp[]
  createdAt: string
  updatedAt: string
}

export type NotificationType =
  | 'New Inquiry'
  | 'Lead Assignment'
  | 'Follow-up Reminder'
  | 'High Priority'
  | 'Stalled Opportunity'

export interface AppNotification {
  id: string
  type: NotificationType
  title: string
  message: string
  createdAt: string
  read: boolean
  leadId?: string
  /** If set, only this rep (and managers/admins) see the notification. */
  repId?: string
}
