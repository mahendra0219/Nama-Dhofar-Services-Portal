// ============================================
// APPLICATION CONFIGURATION
// All dummy data, URLs, service fields, and constants
// ============================================
import LayoutDashboard from "../assets/Coordinator/LayoutDashboard.svg";
import CheckCircle from "../assets/Coordinator/CheckCircle.svg";
import BarChart3 from "../assets/Coordinator/BarChart3.svg";
import CancelledCasesIcon from "../assets/Coordinator/CancelledCasesIcon.svg";
import LayoutDashboardActive from "../assets/Coordinator/LayoutDashboard-active.svg";
import CheckCircleActive from "../assets/Coordinator/CheckCircle-active.svg";
import BarChart3Active from "../assets/Coordinator/BarChart3-active.svg";
import CancelledCasesIconActive from "../assets/Coordinator/CancelledCasesIcon-active.svg";

export const APP_CONFIG = {
  name: "Nama Dhofar Services Portal",
  shortName: "NDSP",
  version: "1.0.0",
  api: {
    baseUrl: "https://api.namadhofar.com",
    gisServiceUrl: "https://gis.namadhofar.com/arcgis/rest/services",
    timeout: 30000,
  },
};

// User Roles
export type UserRole =
  | "surveyor"
  | "coordinator"
  | "une_engineer"
  | "head_of_section";

export interface User {
  id: string;
  name: string;
  role: UserRole;
  team: string;
  zone?: string;
}

// Mock Users
export const MOCK_USERS: Record<string, User> = {
  surveyor: {
    id: "user-0977",
    name: "User 0977",
    role: "surveyor",
    team: "Survey Team 32",
  },
  coordinator: {
    id: "coord-001",
    name: "Coordinator Team 32",
    role: "coordinator",
    team: "Coordinator Team 32",
    zone: "Zone 2",
  },
  une_engineer: {
    id: "une-001",
    name: "UNE Engineer Team 4",
    role: "une_engineer",
    team: "UNE Engineer Team 4",
  },
  head_of_section: {
    id: "hos-001",
    name: "Head of Section",
    role: "head_of_section",
    team: "Management",
  },
};

// Case Status Types
export type CaseStatus =
  | "New Case"
  | "Submitted (Approved)"
  | "Submitted (Pending)"
  | "Submitted (Rejected)"
  | "Unsupported Case"
  | "Canceled"
  | "Assigned";

export type CaseType =
  | "Initial Connection"
  | "New Connection"
  | "Out Of Service"
  | "";

export type ApprovalStatus = "Pending" | "Approved" | "Rejected";

// Status Colors Mapping
export const STATUS_COLORS: Record<CaseStatus, string> = {
  "New Case": "bg-[#00BF46]", // Green
  "Submitted (Approved)": "bg-status-approved",
  "Submitted (Pending)": "bg-status-pending",
  "Submitted (Rejected)": "bg-status-rejected",
  "Unsupported Case": "bg-status-unsupported",
  Canceled: "bg-status-canceled",
  Assigned: "bg-[#0022FF]", // Blue
};

// Case Interface
export interface Case {
  id: string;
  caseId: string;
  customerName: string;
  load: string;
  status: CaseStatus;
  date: string;
  type: CaseType;
  krooki: string;
  zone?: string;
  team?: string;
  approvalStatus?: ApprovalStatus;
  completedInCCB?: boolean;
  sentToCCMB?: boolean;
  ccmbCompleted?: boolean;
  reason?: string;
  cancelledBy?: string;
  department?: string;
}

// Mock Cases Data
const caseStatuses: CaseStatus[] = [
  "New Case",
  "Submitted (Approved)",
  "Submitted (Pending)",
  "Submitted (Rejected)",
  "Unsupported Case",
  "Canceled",
];
const CoordCaseStatuses: CaseStatus[] = ["New Case", "Assigned"];
const caseTypes: CaseType[] = [
  "Initial Connection",
  "New Connection",
  "Out Of Service",
  "",
];

// Zone and Team Options (defined early for use in mock data)
export const ZONES = [
  "All",
  "Zone A",
  "Zone B",
  "Zone C",
  "Zone 1B",
  "Zone 2",
  "Zone 3",
];

export const TEAMS = [
  "Survey Team 32",
  "Survey Team 34",
  "Survey Team 35",
  "Survey Team 38",
  "Survey Team 43",
  "Survey Team 54",
];

export const MOCK_CASES: Case[] = Array.from({ length: 129 }, (_, i) => ({
  id: String(i + 1),
  caseId: String(388377 - i).padStart(8, "0"),
  customerName: `Customer${(8377 - (i % 50)).toString().slice(-4)}`,
  load: `.${(i % 9) + 1}5.1`,
  status: caseStatuses[i % caseStatuses.length],
  date: `${String(((i % 28) + 1).toString().padStart(2, "0"))}/02/2025`,
  type: caseTypes[i % caseTypes.length],
  krooki: `7-74-${7376363 + i}-${i % 10}`,
}));

// Coordinator Cases with Zone and Team
export const MOCK_COORDINATOR_CASES: Case[] = Array.from(
  { length: 129 },
  (_, i) => ({
    id: String(i + 1),
    caseId: String(388377 - i).padStart(8, "0"),
    customerName: `Customer${(8377 - (i % 50)).toString().slice(-4)}`,
    load: `.${(i % 9) + 1}5.1`,
    status: CoordCaseStatuses[i % CoordCaseStatuses.length],
    date: `${String(((i % 28) + 1).toString().padStart(2, "0"))}/02/2025`,
    type: caseTypes[i % caseTypes.length],
    krooki: `7-74-${7376363 + i}-${i % 10}`,
    zone: ZONES[i % ZONES.length],
    team: TEAMS[i % TEAMS.length],
  }),
);

// Drawing Approvals Data
export const MOCK_DRAWING_APPROVALS: Case[] = Array.from(
  { length: 129 },
  (_, i) => ({
    id: String(i + 1),
    caseId: String(388377 - i).padStart(8, "0"),
    customerName: `Customer${(8377 - (i % 50)).toString().slice(-4)}`,
    load: `.${(i % 9) + 1}5.1`,
    status: caseStatuses[i % caseStatuses.length],
    date: `${String(((i % 28) + 1).toString().padStart(2, "0"))}/02/2025`,
    type: caseTypes[i % caseTypes.length],
    krooki: `7-74-${7376363 + i}-${i % 10}`,
    approvalStatus: ["Pending", "Approved", "Rejected"][
      i % 3
    ] as ApprovalStatus,
  }),
);

// Approved Cases for Coordinator
export const MOCK_APPROVED_CASES: (Case & {
  sentToCCMB: boolean;
  ccmbCompleted: boolean;
})[] = Array.from({ length: 129 }, (_, i) => ({
  id: String(i + 1),
  caseId: String(388377 - i).padStart(8, "0"),
  customerName: `Customer${(8377 - (i % 50)).toString().slice(-4)}`,
  load: `.${(i % 9) + 1}5.1`,
  status: "Submitted (Approved)" as CaseStatus,
  date: `${String(((i % 28) + 1).toString().padStart(2, "0"))}/02/2025`,
  type: caseTypes[i % caseTypes.length],
  krooki: `7-74-${7376363 + i}-${i % 10}`,
  completedInCCB: i % 2 === 0,
  sentToCCMB: i % 3 !== 0,
  ccmbCompleted: i % 4 === 0,
}));

// Canceled Cases for Coordinator
const cancelledByNames = [
  "Dima Ababneh",
  "Aseel AbuQadoom",
  "Hamed Imad",
  "Murad Asad",
  "Mohammad Saed",
  "Rasha Shraih",
  "Ahmed Hassan",
  "Fatima Al-Rashdi",
];

const departmentNames = ["Survey Team", "UNE Engineer", "Coordinator"];

const cancellationReasons = [
  "I Use Lorem Ipsum But Realised It Confuses Stakeholders When Sharing My Designs.",
  "Customer requested cancellation due to project changes.",
  "Unfeasible location - network coverage not available.",
  "Project delayed - will reschedule in future.",
  "Customer no longer interested in the project.",
  "Technical constraints prevent implementation.",
  "Budget constraints - project cancelled.",
  "Alternative solution already implemented.",
];

export const MOCK_CANCELED_CASES: Case[] = Array.from(
  { length: 8 },
  (_, i) => ({
    id: String(i + 1),
    caseId: String(388377 - i).padStart(8, "0"),
    customerName: `Customer${(8377 - (i % 50)).toString().slice(-4)}`,
    load: `.${(i % 9) + 1}5.1`,
    status: "Canceled" as CaseStatus,
    date: `${String(((i % 28) + 1).toString().padStart(2, "0"))}/02/2025`,
    type: caseTypes[i % caseTypes.length],
    krooki: `7-74-${7376363 + i}-${i % 10}`,
    reason: cancellationReasons[i],
    cancelledBy: cancelledByNames[i],
    department: departmentNames[i % departmentNames.length],
  }),
);

// Report Statistics
export const REPORT_STATS = {
  totalCases: 129,
  inProgressCases: 56,
  submittedCases: 18,
  unsupportedCases: 13,
  readyToStartCases: 3,
  canceledCases: 8,
  casesByStatus: {
    inProgress: 56,
    canceled: 8,
    unsupportedCase: 13,
    submitted: 18,
    newConnection: 12,
    initialConnection: 22,
  },
  casesByApprovalStatus: {
    pending: 56,
    approved: 45,
    rejected: 28,
  },
  casesByMonth: [
    { month: "Jan", count: 200 },
    { month: "Feb", count: 170 },
    { month: "Mar", count: 170 },
    { month: "Apr", count: 165 },
    { month: "May", count: 145 },
    { month: "Jun", count: 145 },
    { month: "Jul", count: 160 },
    { month: "Aug", count: 160 },
  ],
  casesByZone: {
    "Zone 2": 20,
    "Zone A": 25,
    "Zone 3": 18,
    "Zone 1B": 22,
    "Zone B": 24,
    "Zone C": 20,
  },
  casesByTeam: {
    "Survey Team 38": 35,
    "Survey Team 34": 42,
    "Survey Team 35": 28,
    "Survey Team 32": 24,
  },
  casesByLoad: {
    "Less Than 1 MW": 45,
    "1 - 2.5 MW": 52,
    "More Than 2.5 MW": 32,
  },
};

// Recent Activity Data
export const RECENT_ACTIVITY = [
  {
    caseId: "00388377",
    load: ".25.1",
    status: "Unsupported Case",
    lastUpdated: "3/4/2026",
  },
  {
    caseId: "00388377",
    load: ".25.1",
    status: "Ready To Start",
    lastUpdated: "3/4/2026",
  },
  {
    caseId: "00388377",
    load: ".25.1",
    status: "Rejected",
    lastUpdated: "3/4/2026",
  },
  {
    caseId: "00388377",
    load: ".25.1",
    status: "Submitted",
    lastUpdated: "3/4/2026",
  },
  {
    caseId: "00388377",
    load: ".25.1",
    status: "In Progress",
    lastUpdated: "3/4/2026",
  },
];

// Workflow Steps Configuration
export const WORKFLOW_STEPS = [
  {
    id: 1,
    name: "Insert Location",
    description: "Set the location on the map",
  },
  { id: 2, name: "Check Load", description: "Verify load requirements" },
  {
    id: 3,
    name: "Check Distance",
    description: "Check network buffer distance",
  },
  {
    id: 4,
    name: "Network Availability",
    description: "Search for available network",
  },
  {
    id: 5,
    name: "Feasibility Analysis",
    description: "Analyze network feasibility",
  },
  { id: 6, name: "Initial Connection", description: "Find electricity source" },
];

// Coordinator Workflow Steps
export const COORDINATOR_WORKFLOW_STEPS = [
  { id: 1, name: "Insert Location", description: "Confirm or change location" },
  { id: 2, name: "Assigned Team", description: "Assign zone and team" },
];

// Filter Options
export const STATUS_FILTERS = [
  "All Cases",
  "New Case",
  "Submitted",
  "Unsupported Case",
  "Canceled",
];

export const TYPE_FILTERS = [
  "All",
  "Initial Connection",
  "New Connection",
  "Out Of Service",
];

export const APPROVAL_FILTERS = [
  "All Cases",
  "Pending",
  "Rejected",
  "Approved",
];

// Map Configuration
export const MAP_CONFIG = {
  basemapUrl:
    "https://services.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer",
  center: [54.0924, 17.0151], // Dhofar region coordinates
  zoom: 5,
  defaultLocation: {
    lat: 17.0151,
    lng: 54.0924,
  },
};

// Navigation Items
export const SURVEYOR_NAV_ITEMS = [
  {
    id: "dashboard",
    label: "Cases Dashboard",
    icon: "LayoutDashboard",
    iconActive: "LayoutDashboard",
    path: "/dashboard",
  },
  {
    id: "approvals",
    label: "Drawing Approvals",
    icon: "FileCheck",
    iconActive: "FileCheck",
    path: "/approvals",
  },
  {
    id: "report",
    label: "Cases Report",
    icon: "BarChart3",
    iconActive: "BarChart3",
    path: "/report",
  },
];

export const COORDINATOR_NAV_ITEMS = [
  {
    id: "dashboard",
    label: "Cases Dashboard",
    icon: LayoutDashboard,
    iconActive: LayoutDashboardActive,
    path: "/coordinator/dashboard",
  },
  {
    id: "approved",
    label: "Approved Cases",
    icon: CheckCircle,
    iconActive: CheckCircleActive,
    path: "/coordinator/approved",
  },
  {
    id: "canceled",
    label: "Canceled Cases",
    icon: CancelledCasesIcon,
    iconActive: CancelledCasesIconActive,
    path: "/coordinator/canceled",
  },
  {
    id: "report",
    label: "Approved Cases Report",
    icon: BarChart3,
    iconActive: BarChart3Active,
    path: "/coordinator/report",
  },
];

export const UNE_ENGINEER_NAV_ITEMS = [
  {
    id: "dashboard",
    label: "Cases Dashboard",
    icon: "LayoutDashboard",
    iconActive: "LayoutDashboard",
    path: "/une/dashboard",
  },
  {
    id: "boq-approvals",
    label: "BOQ Approvals",
    icon: "FileCheck",
    iconActive: "FileCheck",
    path: "/une/boq-approvals",
  },
  {
    id: "report",
    label: "Cases Report",
    icon: "BarChart3",
    iconActive: "BarChart3",
    path: "/une/report",
  },
];

// UNE Engineer Workflow Steps
export const UNE_ENGINEER_WORKFLOW_STEPS = [
  { id: 1, name: "View Diagram", description: "Review the case diagram" },
  { id: 2, name: "Generate BOQ", description: "Generate Bill of Quantities" },
  {
    id: 3,
    name: "Share",
    description: "Share with Head of Section for approval",
  },
];

// BOQ Table Data
export const MOCK_BOQ_DATA = [
  {
    type: "LV Works",
    items: [
      {
        qty: "32",
        unit: "Mtr",
        material:
          "Supply & Laying of LV 4Cx240 sq.mm XLPE/SWA/PVC/Copper UG cable including excavation, sand bedding, caution tape & back filling.",
        laborRate: "",
        materialRate: "",
        labor: "",
        materialCost: "",
      },
      {
        qty: "32",
        unit: "Mtr",
        material:
          "Supply & Laying of LV 4Cx240 sq.mm XLPE/SWA/PVC/Copper UG cable including excavation, sand bedding, caution tape & back filling.",
        laborRate: "",
        materialRate: "",
        labor: "",
        materialCost: "",
      },
      {
        qty: "32",
        unit: "Mtr",
        material:
          "Supply & Laying of LV 4Cx240 sq.mm XLPE/SWA/PVC/Copper UG cable including excavation, sand bedding, caution tape & back filling.",
        laborRate: "",
        materialRate: "",
        labor: "",
        materialCost: "",
      },
    ],
  },
  {
    type: "11 KV Works",
    items: [
      {
        qty: "0.300",
        unit: "km",
        material:
          "Supply & Laying of LV 4Cx240 sq.mm XLPE/SWA/PVC/Copper UG cable including excavation, sand bedding, caution tape & back filling.",
        laborRate: "",
        materialRate: "",
        labor: "",
        materialCost: "",
      },
      {
        qty: "0.300",
        unit: "km",
        material:
          "Supply & Laying of LV 4Cx240 sq.mm XLPE/SWA/PVC/Copper UG cable including excavation, sand bedding, caution tape & back filling.",
        laborRate: "",
        materialRate: "",
        labor: "",
        materialCost: "",
      },
      {
        qty: "0.300",
        unit: "km",
        material:
          "Supply & Laying of LV 4Cx240 sq.mm XLPE/SWA/PVC/Copper UG cable including excavation, sand bedding, caution tape & back filling.",
        laborRate: "",
        materialRate: "",
        labor: "",
        materialCost: "",
      },
    ],
  },
  {
    type: "General Works",
    items: [],
  },
];

// Diagram Summary Data
export const DIAGRAM_SUMMARY = [
  { label: "LV 4Cx240sq.mmUGC", value: "6M" },
  { label: "LV - OHL 4x120 sq.mm + 1x70sq.mmXLPE.ALU.COND.", value: "2M" },
  { label: "11KV OHL 150 sq.mm Wolf Cond", value: "6M" },
  { label: "Wadi Protection", value: "4" },
  { label: "OLU", value: "2" },
  { label: "Duct", value: "4M" },
];

// Pagination
export const ITEMS_PER_PAGE = 8;
