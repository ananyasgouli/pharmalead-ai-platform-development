import type {
  EmployeeRole,
  FollowUpType,
  HospitalType,
  InquiryStatus,
  LeadSource,
  OpportunityStage,
  Priority,
  ProductInterest,
} from './types'

export const HOSPITAL_TYPES: HospitalType[] = [
  'Multispecialty Hospital',
  'General Hospital',
  'Specialty Hospital',
  'Clinic',
  'Diagnostic Laboratory',
  'Pharmacy',
]

export const PRODUCTS: ProductInterest[] = [
  'Oncology Diagnostics',
  'Cardiology Therapeutics',
  'Diabetes Care',
  'Critical Care & Antibiotics',
  'Vaccines & Immunology',
  'Respiratory Care',
  'Neurology',
  'General Medicines',
]

export const DEPARTMENTS = [
  'Oncology',
  'Cardiology',
  'Endocrinology',
  'Critical Care / ICU',
  'Pulmonology',
  'Neurology',
  'Paediatrics',
  'Pathology / Laboratory',
  'General Medicine',
  'Pharmacy',
  'Procurement',
]

export const INQUIRY_STATUSES: InquiryStatus[] = [
  'Submitted',
  'Under Review',
  'Contacted',
  'In Progress',
  'Closed',
]

export const PRIORITIES: Priority[] = ['High', 'Medium', 'Low']

export const STAGES: OpportunityStage[] = [
  'New',
  'Qualified',
  'Contacted',
  'Demo Scheduled',
  'Negotiation',
  'Converted',
  'Lost',
]

export const LEAD_SOURCES: LeadSource[] = [
  'Hospital Portal',
  'Manual Entry',
  'Medical Conference',
  'Referral',
  'Website',
]

export const ROLES: EmployeeRole[] = ['Administrator', 'Sales Manager', 'Sales Representative']

export const FOLLOW_UP_TYPES: FollowUpType[] = ['Call', 'Email', 'Meeting', 'Product Demo']

export const CITY_STATE: Record<string, string> = {
  Bengaluru: 'Karnataka',
  Mysuru: 'Karnataka',
  Shivamogga: 'Karnataka',
  Mangaluru: 'Karnataka',
  Hubballi: 'Karnataka',
  Hyderabad: 'Telangana',
  Vijayawada: 'Andhra Pradesh',
  Chennai: 'Tamil Nadu',
  Coimbatore: 'Tamil Nadu',
  Kochi: 'Kerala',
  Thiruvananthapuram: 'Kerala',
  Mumbai: 'Maharashtra',
  Pune: 'Maharashtra',
}

export const CITIES = Object.keys(CITY_STATE)

export const STATES = Array.from(new Set(Object.values(CITY_STATE))).sort()

export const TIER_1_CITIES = ['Bengaluru', 'Hyderabad', 'Chennai', 'Mumbai', 'Pune']

export const STAGE_TO_STATUS: Record<OpportunityStage, InquiryStatus> = {
  New: 'Under Review',
  Qualified: 'Under Review',
  Contacted: 'Contacted',
  'Demo Scheduled': 'In Progress',
  Negotiation: 'In Progress',
  Converted: 'Closed',
  Lost: 'Closed',
}
