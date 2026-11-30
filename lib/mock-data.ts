import { CITY_STATE, STAGE_TO_STATUS } from './constants'
import type {
  AppNotification,
  Employee,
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

/* All records below are fictional demonstration data. */

export const SAMPLE_HOSPITALS: Hospital[] = [
  {
    id: 'hosp-abc',
    name: 'ABC Multispecialty Hospital',
    contactPerson: 'Dr. Meera Krishnan',
    email: 'procurement@abcmultispecialty.demo',
    phone: '+91 98450 12345',
    city: 'Bengaluru',
    state: 'Karnataka',
    type: 'Multispecialty Hospital',
    department: 'Oncology',
    password: 'Hospital@123',
    createdAt: '2026-06-02T09:00:00+05:30',
    isSample: true,
  },
  {
    id: 'hosp-citycare',
    name: 'CityCare Hospital',
    contactPerson: 'Mr. Ravi Hegde',
    email: 'purchase@citycare.demo',
    phone: '+91 94480 23456',
    city: 'Shivamogga',
    state: 'Karnataka',
    type: 'General Hospital',
    department: 'General Medicine',
    password: 'Hospital@123',
    createdAt: '2026-07-11T11:00:00+05:30',
    isSample: true,
  },
  {
    id: 'hosp-mysuru',
    name: 'Mysuru Diagnostic Centre',
    contactPerson: 'Dr. Shalini Rao',
    email: 'lab@mysurudiagnostic.demo',
    phone: '+91 99001 34567',
    city: 'Mysuru',
    state: 'Karnataka',
    type: 'Diagnostic Laboratory',
    department: 'Pathology / Laboratory',
    password: 'Hospital@123',
    createdAt: '2026-07-20T10:00:00+05:30',
    isSample: true,
  },
  {
    id: 'hosp-sunrise',
    name: 'Sunrise Hospital',
    contactPerson: 'Dr. Kiran Reddy',
    email: 'admin@sunrisehospital.demo',
    phone: '+91 98490 45678',
    city: 'Hyderabad',
    state: 'Telangana',
    type: 'Multispecialty Hospital',
    department: 'Cardiology',
    password: 'Hospital@123',
    createdAt: '2026-08-04T10:30:00+05:30',
    isSample: true,
  },
  {
    id: 'hosp-apollo',
    name: 'Apollo Sample Hospital',
    contactPerson: 'Ms. Divya Subramanian',
    email: 'sourcing@apollosample.demo',
    phone: '+91 98840 56789',
    city: 'Chennai',
    state: 'Tamil Nadu',
    type: 'Multispecialty Hospital',
    department: 'Critical Care / ICU',
    password: 'Hospital@123',
    createdAt: '2026-06-18T12:00:00+05:30',
    isSample: true,
  },
]

export const SAMPLE_REPS: SalesRep[] = [
  {
    id: 'rep-priya',
    name: 'Priya Raghavan',
    email: 'priya@pharmalead.demo',
    phone: '+91 98860 11001',
    city: 'Bengaluru',
    state: 'Karnataka',
    territory: ['Bengaluru', 'Mysuru'],
    products: ['Oncology Diagnostics', 'Neurology'],
    segments: ['Multispecialty Hospital', 'Specialty Hospital', 'Diagnostic Laboratory'],
    capacity: 10,
    availability: 'Available',
  },
  {
    id: 'rep-arjun',
    name: 'Arjun Menon',
    email: 'arjun@pharmalead.demo',
    phone: '+91 98860 11002',
    city: 'Bengaluru',
    state: 'Karnataka',
    territory: ['Bengaluru', 'Mangaluru'],
    products: ['Cardiology Therapeutics', 'Critical Care & Antibiotics'],
    segments: ['Multispecialty Hospital', 'General Hospital'],
    capacity: 10,
    availability: 'Available',
  },
  {
    id: 'rep-kavya',
    name: 'Kavya Shetty',
    email: 'kavya@pharmalead.demo',
    phone: '+91 98860 11003',
    city: 'Shivamogga',
    state: 'Karnataka',
    territory: ['Shivamogga', 'Hubballi', 'Mangaluru'],
    products: ['General Medicines', 'Diabetes Care'],
    segments: ['General Hospital', 'Clinic', 'Pharmacy'],
    capacity: 8,
    availability: 'Available',
  },
  {
    id: 'rep-sameer',
    name: 'Sameer Kulkarni',
    email: 'sameer@pharmalead.demo',
    phone: '+91 98860 11004',
    city: 'Mysuru',
    state: 'Karnataka',
    territory: ['Mysuru', 'Bengaluru'],
    products: ['Oncology Diagnostics', 'General Medicines'],
    segments: ['Diagnostic Laboratory', 'Clinic'],
    capacity: 6,
    availability: 'Busy',
  },
  {
    id: 'rep-rahul',
    name: 'Rahul Varma',
    email: 'rahul@pharmalead.demo',
    phone: '+91 98860 11005',
    city: 'Hyderabad',
    state: 'Telangana',
    territory: ['Hyderabad', 'Vijayawada'],
    products: ['Oncology Diagnostics', 'Cardiology Therapeutics', 'Neurology'],
    segments: ['Multispecialty Hospital', 'Specialty Hospital'],
    capacity: 10,
    availability: 'Available',
  },
  {
    id: 'rep-lakshmi',
    name: 'Lakshmi Narayanan',
    email: 'lakshmi@pharmalead.demo',
    phone: '+91 98860 11006',
    city: 'Chennai',
    state: 'Tamil Nadu',
    territory: ['Chennai', 'Coimbatore'],
    products: ['Critical Care & Antibiotics', 'Vaccines & Immunology', 'Respiratory Care', 'Diabetes Care'],
    segments: ['Multispecialty Hospital', 'General Hospital', 'Clinic'],
    capacity: 10,
    availability: 'Available',
  },
  {
    id: 'rep-deepa',
    name: 'Deepa Iyer',
    email: 'deepa@pharmalead.demo',
    phone: '+91 98860 11007',
    city: 'Kochi',
    state: 'Kerala',
    territory: ['Kochi', 'Thiruvananthapuram'],
    products: ['Vaccines & Immunology', 'Respiratory Care'],
    segments: ['Specialty Hospital', 'Clinic', 'General Hospital'],
    capacity: 8,
    availability: 'On Leave',
  },
  {
    id: 'rep-nikhil',
    name: 'Nikhil Joshi',
    email: 'nikhil@pharmalead.demo',
    phone: '+91 98860 11008',
    city: 'Pune',
    state: 'Maharashtra',
    territory: ['Pune', 'Mumbai'],
    products: ['General Medicines', 'Vaccines & Immunology', 'Diabetes Care'],
    segments: ['Pharmacy', 'Clinic', 'Specialty Hospital'],
    capacity: 10,
    availability: 'Available',
  },
]

export const SAMPLE_EMPLOYEES: Employee[] = [
  {
    id: 'emp-admin',
    name: 'Ananya Rao',
    email: 'admin@pharmalead.demo',
    password: 'Admin@123',
    role: 'Administrator',
    active: true,
    createdAt: '2026-05-01T09:00:00+05:30',
  },
  {
    id: 'emp-manager',
    name: 'Vikram Desai',
    email: 'manager@pharmalead.demo',
    password: 'Manager@123',
    role: 'Sales Manager',
    active: true,
    createdAt: '2026-05-01T09:00:00+05:30',
  },
  ...SAMPLE_REPS.map<Employee>((r) => ({
    id: `emp-${r.id}`,
    name: r.name,
    email: r.email,
    password: 'Rep@123',
    role: 'Sales Representative',
    repId: r.id,
    active: true,
    createdAt: '2026-05-05T09:00:00+05:30',
  })),
]

const REQUIREMENTS: Record<ProductInterest, string[]> = {
  'Oncology Diagnostics': [
    'Our oncology department is expanding with a new unit and needs tumour marker panels and immunohistochemistry reagents. Budget approved for FY26; we plan to float a tender and want an annual contract with quarterly supply.',
    'Looking for oncology diagnostic kits for our pathology lab, roughly 200 tests per month.',
  ],
  'Cardiology Therapeutics': [
    'Cath lab expansion requires antiplatelets, anticoagulants and heart-failure therapies. We intend to procure through a rate contract and need pricing urgently.',
    'Interested in cardiology therapeutics for OPD patients.',
  ],
  'Diabetes Care': [
    'Need insulin analogues and oral anti-diabetics for our diabetes clinic. Monthly requirement is stable and we want a bulk supply arrangement.',
    'Require diabetes care products for the general ward.',
  ],
  'Critical Care & Antibiotics': [
    'ICU requires broad-spectrum antibiotics, sedatives and vasopressors. Purchase order ready for the first batch, immediate delivery preferred, followed by an annual contract.',
    'Antibiotics for ICU and general wards.',
  ],
  'Vaccines & Immunology': [
    'Paediatric immunisation programme needs routine and optional vaccines with cold-chain support. Quarterly supply preferred.',
    'Vaccines for our clinic.',
  ],
  'Respiratory Care': [
    'Pulmonology unit needs inhalers, nebulisation solutions and COPD maintenance therapy ahead of the winter season.',
    'Respiratory products.',
  ],
  Neurology: [
    'Neuro centre requires anti-epileptics and migraine therapies; we want to discuss a rate contract for the next year.',
    'Neurology medicines information.',
  ],
  'General Medicines': [
    'Distributor seeking bulk general medicines (analgesics, antacids, antihistamines) for 40 retail outlets across the district.',
    'General medicines price list required.',
  ],
}

type LeadSeed = [
  id: string,
  hospitalId: string | null,
  name: string,
  contact: string,
  city: string,
  type: HospitalType,
  dept: string,
  product: ProductInterest,
  reqVariant: 0 | 1,
  qty: number | undefined,
  engagement: number,
  source: LeadSource,
  createdAt: string,
  repId: string | null,
  stage: OpportunityStage | null,
  qualified: boolean,
  statusOverride?: InquiryStatus,
]

const LEAD_SEEDS: LeadSeed[] = [
  ['lead-0101', 'hosp-abc', 'ABC Multispecialty Hospital', 'Dr. Meera Krishnan', 'Bengaluru', 'Multispecialty Hospital', 'Oncology', 'Oncology Diagnostics', 0, 600, 2, 'Hospital Portal', '2026-11-28T10:15:00+05:30', null, null, false],
  ['lead-0102', 'hosp-citycare', 'CityCare Hospital', 'Mr. Ravi Hegde', 'Shivamogga', 'General Hospital', 'General Medicine', 'Diabetes Care', 0, 300, 3, 'Hospital Portal', '2026-10-21T12:00:00+05:30', 'rep-kavya', 'Contacted', true],
  ['lead-0103', 'hosp-citycare', 'CityCare Hospital', 'Mr. Ravi Hegde', 'Shivamogga', 'General Hospital', 'General Medicine', 'Diabetes Care', 1, undefined, 0, 'Hospital Portal', '2026-11-26T16:40:00+05:30', null, null, false],
  ['lead-0104', 'hosp-mysuru', 'Mysuru Diagnostic Centre', 'Dr. Shalini Rao', 'Mysuru', 'Diagnostic Laboratory', 'Pathology / Laboratory', 'Oncology Diagnostics', 0, 450, 4, 'Hospital Portal', '2026-09-14T09:30:00+05:30', 'rep-priya', 'Demo Scheduled', true],
  ['lead-0105', 'hosp-sunrise', 'Sunrise Hospital', 'Dr. Kiran Reddy', 'Hyderabad', 'Multispecialty Hospital', 'Cardiology', 'Cardiology Therapeutics', 0, 1200, 4, 'Hospital Portal', '2026-08-20T11:00:00+05:30', 'rep-rahul', 'Negotiation', true],
  ['lead-0106', 'hosp-apollo', 'Apollo Sample Hospital', 'Ms. Divya Subramanian', 'Chennai', 'Multispecialty Hospital', 'Critical Care / ICU', 'Critical Care & Antibiotics', 0, 2000, 5, 'Hospital Portal', '2026-06-25T10:00:00+05:30', 'rep-lakshmi', 'Converted', true],
  ['lead-0107', null, 'Kaveri Heart Institute', 'Dr. Suresh Gowda', 'Bengaluru', 'Specialty Hospital', 'Cardiology', 'Cardiology Therapeutics', 0, 800, 3, 'Medical Conference', '2026-07-08T10:00:00+05:30', 'rep-arjun', 'Converted', true],
  ['lead-0108', null, 'Green Valley Clinic', 'Dr. Anita Pai', 'Mangaluru', 'Clinic', 'General Medicine', 'General Medicines', 1, 50, 1, 'Website', '2026-07-19T15:00:00+05:30', 'rep-kavya', 'Lost', true],
  ['lead-0109', null, 'Lotus Women & Children Hospital', 'Dr. Neha Kulkarni', 'Pune', 'Specialty Hospital', 'Paediatrics', 'Vaccines & Immunology', 0, 900, 3, 'Referral', '2026-08-02T10:00:00+05:30', 'rep-nikhil', 'Demo Scheduled', true],
  ['lead-0110', null, 'Nirmala Pharmacy', 'Mr. Prakash Patil', 'Hubballi', 'Pharmacy', 'Pharmacy', 'General Medicines', 0, 1500, 2, 'Manual Entry', '2026-08-16T12:30:00+05:30', 'rep-kavya', 'Negotiation', true],
  ['lead-0111', null, 'Coastal Care Hospital', 'Dr. Thomas Mathew', 'Kochi', 'General Hospital', 'Pulmonology', 'Respiratory Care', 0, 400, 2, 'Medical Conference', '2026-09-03T11:00:00+05:30', 'rep-deepa', 'Contacted', true],
  ['lead-0112', null, 'Deccan Diagnostics', 'Ms. Farah Khan', 'Hyderabad', 'Diagnostic Laboratory', 'Pathology / Laboratory', 'Oncology Diagnostics', 1, 200, 2, 'Website', '2026-09-10T14:00:00+05:30', 'rep-rahul', 'Qualified', true],
  ['lead-0113', null, 'Sri Sai General Hospital', 'Dr. Venkat Rao', 'Vijayawada', 'General Hospital', 'Critical Care / ICU', 'Critical Care & Antibiotics', 1, 250, 1, 'Referral', '2026-09-22T10:00:00+05:30', 'rep-rahul', 'Lost', true],
  ['lead-0114', null, 'Kongu Multispecialty Hospital', 'Dr. Senthil Kumar', 'Coimbatore', 'Multispecialty Hospital', 'Critical Care / ICU', 'Critical Care & Antibiotics', 0, 1100, 4, 'Medical Conference', '2026-10-01T09:00:00+05:30', 'rep-lakshmi', 'Converted', true],
  ['lead-0115', null, 'Lifeline Diagnostics', 'Mr. Arun Prasad', 'Chennai', 'Diagnostic Laboratory', 'Pathology / Laboratory', 'Oncology Diagnostics', 1, undefined, 1, 'Website', '2026-10-09T16:00:00+05:30', null, null, true, 'Under Review'],
  ['lead-0116', null, 'Mahalaxmi Healthcare Distributors', 'Mr. Rohit Shah', 'Mumbai', 'Pharmacy', 'Procurement', 'General Medicines', 0, 5000, 3, 'Referral', '2026-10-14T11:00:00+05:30', 'rep-nikhil', 'Contacted', true],
  ['lead-0117', null, 'Shanti Neuro Care Centre', 'Dr. Ramesh Iyengar', 'Bengaluru', 'Specialty Hospital', 'Neurology', 'Neurology', 0, 350, 2, 'Medical Conference', '2026-10-18T10:30:00+05:30', 'rep-priya', 'Qualified', true],
  ['lead-0118', null, 'Vasavi Clinic', 'Dr. Lakshmi Devi', 'Mysuru', 'Clinic', 'General Medicine', 'Diabetes Care', 1, 60, 1, 'Website', '2026-10-27T13:00:00+05:30', 'rep-sameer', 'New', false],
  ['lead-0119', null, 'Tungabhadra Hospital', 'Dr. Mahesh Bhat', 'Shivamogga', 'General Hospital', 'Critical Care / ICU', 'Critical Care & Antibiotics', 0, 500, 2, 'Manual Entry', '2026-11-03T10:00:00+05:30', 'rep-kavya', 'Qualified', true],
  ['lead-0120', null, 'Krishna Multispecialty Hospital', 'Dr. Swathi Reddy', 'Hyderabad', 'Multispecialty Hospital', 'Oncology', 'Oncology Diagnostics', 0, 700, 3, 'Referral', '2026-11-07T09:00:00+05:30', 'rep-rahul', 'Contacted', true],
  ['lead-0121', null, 'Royal Chest & Respiratory Clinic', 'Dr. Imran Ali', 'Chennai', 'Clinic', 'Pulmonology', 'Respiratory Care', 0, 150, 2, 'Website', '2026-11-12T15:30:00+05:30', 'rep-lakshmi', 'Demo Scheduled', true],
  ['lead-0122', null, 'Sahyadri Children’s Clinic', 'Dr. Pooja Deshmukh', 'Pune', 'Clinic', 'Paediatrics', 'Vaccines & Immunology', 1, 120, 1, 'Website', '2026-11-18T12:00:00+05:30', null, null, false],
  ['lead-0123', null, 'Medipoint Diagnostics', 'Mr. Karthik Nayak', 'Mangaluru', 'Diagnostic Laboratory', 'Pathology / Laboratory', 'Oncology Diagnostics', 0, 300, 1, 'Medical Conference', '2026-11-21T10:00:00+05:30', null, null, false],
  ['lead-0124', null, 'Ananthapuri Medical Centre', 'Dr. Gopika Nair', 'Thiruvananthapuram', 'Multispecialty Hospital', 'Cardiology', 'Cardiology Therapeutics', 0, 900, 2, 'Referral', '2026-11-24T11:30:00+05:30', null, null, false],
  ['lead-0125', null, 'Arogya Pharmacy', 'Mr. Sanjay Hiremath', 'Bengaluru', 'Pharmacy', 'Pharmacy', 'Diabetes Care', 1, undefined, 0, 'Website', '2026-11-27T17:00:00+05:30', null, null, false],
]

const REP_NAMES = Object.fromEntries(SAMPLE_REPS.map((r) => [r.id, r.name]))

function emailFor(name: string) {
  const slug = name.toLowerCase().replace(/[^a-z]+/g, '').slice(0, 18)
  return `contact@${slug}.demo`
}

function phoneFor(i: number) {
  const n = String(70000 + i * 137).padStart(5, '0')
  return `+91 98${String(i).padStart(3, '0')} ${n}`
}

function addDays(iso: string, days: number) {
  const d = new Date(iso)
  d.setDate(d.getDate() + days)
  return d.toISOString()
}

const STAGE_VALUE_FACTOR: Record<ProductInterest, number> = {
  'Oncology Diagnostics': 1450,
  'Cardiology Therapeutics': 1250,
  'Critical Care & Antibiotics': 980,
  'Diabetes Care': 640,
  'Vaccines & Immunology': 720,
  'Respiratory Care': 560,
  Neurology: 1100,
  'General Medicines': 210,
}

export function estimateValue(product: ProductInterest, qty?: number) {
  return Math.round(((qty ?? 150) * STAGE_VALUE_FACTOR[product]) / 1000) * 1000
}

export function buildSampleData() {
  const leads: Lead[] = []
  const opportunities: Opportunity[] = []

  LEAD_SEEDS.forEach((s, i) => {
    const [id, hospitalId, name, contact, city, type, dept, product, variant, qty, engagement, source, createdAt, repId, stage, qualified, statusOverride] = s
    const hospital = SAMPLE_HOSPITALS.find((h) => h.id === hospitalId)
    const status: InquiryStatus = statusOverride ?? (stage ? STAGE_TO_STATUS[stage] : 'Submitted')
    const activity = [
      {
        id: `${id}-a1`,
        at: createdAt,
        actor: source === 'Hospital Portal' ? contact : 'Vikram Desai',
        message: source === 'Hospital Portal' ? 'Inquiry submitted via Hospital Portal' : `Lead created from ${source}`,
      },
    ]
    if (qualified) {
      activity.push({ id: `${id}-a2`, at: addDays(createdAt, 1), actor: 'Vikram Desai', message: 'Lead qualified with prototype scoring' })
    }
    if (repId) {
      activity.push({ id: `${id}-a3`, at: addDays(createdAt, 1), actor: 'Vikram Desai', message: `Assigned to ${REP_NAMES[repId]}` })
    }
    if (stage && !['New', 'Qualified'].includes(stage)) {
      activity.push({ id: `${id}-a4`, at: addDays(createdAt, 6), actor: repId ? REP_NAMES[repId] : 'System', message: `Opportunity stage updated to ${stage}` })
    }

    leads.push({
      id,
      reference: `PLA-2026-${id.slice(-4)}`,
      hospitalId,
      hospitalName: name,
      contactPerson: contact,
      email: hospital?.email ?? emailFor(name),
      phone: hospital?.phone ?? phoneFor(i + 11),
      city,
      state: CITY_STATE[city],
      hospitalType: type,
      department: dept,
      productInterest: product,
      requirements: REQUIREMENTS[product][variant],
      expectedQuantity: qty,
      additionalInfo: variant === 0 ? 'Please share product literature and indicative pricing.' : undefined,
      source,
      status,
      qualified,
      assignedRepId: repId,
      engagement,
      createdAt,
      updatedAt: activity[activity.length - 1].at,
      activity: activity.reverse(),
      isSample: true,
    })

    if (repId && stage) {
      const closed = stage === 'Converted' || stage === 'Lost'
      const lastContact = closed ? addDays(createdAt, 30) : stage === 'New' || stage === 'Qualified' ? null : addDays(createdAt, 6)
      const stalledOrOverdue = i % 3 === 0
      const nextFollowUp = closed ? null : stalledOrOverdue ? '2026-11-25T10:00:00+05:30' : addDays('2026-12-01T10:00:00+05:30', i % 9)
      opportunities.push({
        id: `opp-${id.slice(-4)}`,
        leadId: id,
        repId,
        stage,
        estimatedValue: estimateValue(product, qty),
        lastContact,
        nextFollowUp,
        followUps: nextFollowUp
          ? [
              {
                id: `fu-${id.slice(-4)}`,
                date: nextFollowUp,
                type: stage === 'Demo Scheduled' ? 'Product Demo' : stage === 'Negotiation' ? 'Meeting' : 'Call',
                notes:
                  stage === 'Negotiation'
                    ? 'Review revised commercial proposal with procurement head.'
                    : stage === 'Demo Scheduled'
                      ? 'On-site product demonstration with department head.'
                      : 'Introductory call to understand volumes and timelines.',
                completed: false,
                createdBy: REP_NAMES[repId],
              },
            ]
          : [],
        createdAt: addDays(createdAt, 1),
        updatedAt: lastContact ?? addDays(createdAt, 1),
      })
    }
  })

  const notifications: AppNotification[] = [
    {
      id: 'n-1',
      type: 'New Inquiry',
      title: 'New inquiry from ABC Multispecialty Hospital',
      message: 'Oncology Diagnostics · Bengaluru · PLA-2026-0101',
      createdAt: '2026-11-28T10:16:00+05:30',
      read: false,
      leadId: 'lead-0101',
    },
    {
      id: 'n-2',
      type: 'High Priority',
      title: 'High-priority lead awaiting assignment',
      message: 'ABC Multispecialty Hospital scored 92/100 with prototype scoring.',
      createdAt: '2026-11-28T10:17:00+05:30',
      read: false,
      leadId: 'lead-0101',
    },
    {
      id: 'n-3',
      type: 'New Inquiry',
      title: 'Possible duplicate inquiry from CityCare Hospital',
      message: 'Diabetes Care · Shivamogga · PLA-2026-0103 matches an existing open lead.',
      createdAt: '2026-11-26T16:41:00+05:30',
      read: false,
      leadId: 'lead-0103',
    },
    {
      id: 'n-4',
      type: 'Follow-up Reminder',
      title: 'Follow-up overdue: Sunrise Hospital',
      message: 'Negotiation meeting was due on 25 Nov 2026.',
      createdAt: '2026-11-26T09:00:00+05:30',
      read: false,
      leadId: 'lead-0105',
      repId: 'rep-rahul',
    },
    {
      id: 'n-5',
      type: 'Lead Assignment',
      title: 'Lead assigned to Kavya Shetty',
      message: 'Tungabhadra Hospital · Critical Care & Antibiotics',
      createdAt: '2026-11-04T10:00:00+05:30',
      read: true,
      leadId: 'lead-0119',
      repId: 'rep-kavya',
    },
    {
      id: 'n-6',
      type: 'Stalled Opportunity',
      title: 'Stalled opportunity: Coastal Care Hospital',
      message: 'No contact recorded for over 30 days. Representative is on leave — consider reassignment.',
      createdAt: '2026-11-20T09:00:00+05:30',
      read: false,
      leadId: 'lead-0111',
      repId: 'rep-deepa',
    },
    {
      id: 'n-7',
      type: 'Follow-up Reminder',
      title: 'Product demo coming up: Royal Chest & Respiratory Clinic',
      message: 'Scheduled with Lakshmi Narayanan.',
      createdAt: '2026-11-29T09:00:00+05:30',
      read: true,
      leadId: 'lead-0121',
      repId: 'rep-lakshmi',
    },
  ]

  return {
    hospitals: SAMPLE_HOSPITALS,
    reps: SAMPLE_REPS,
    employees: SAMPLE_EMPLOYEES,
    leads,
    opportunities,
    notifications,
  }
}
