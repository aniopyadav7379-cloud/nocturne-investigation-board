// Realistic mock datasets for the Investigation Board. No backend / external APIs.

export type CaseStatus = "not-started" | "in-progress" | "completed";
export type CasePriority = "low" | "medium" | "high" | "critical";

export interface CaseItem {
  id: string;
  code: string;
  title: string;
  description: string;
  status: CaseStatus;
  priority: CasePriority;
  lead: string;
  evidenceCount: number;
  updatedAt: string;
  tags: string[];
}

export const cases: CaseItem[] = [
  { id: "c-0715", code: "#2024-0715", title: "Harborview Fraud Ring", description: "Shell-company wire fraud spanning three ports of entry.", status: "in-progress", priority: "critical", lead: "A. Kessler", evidenceCount: 34, updatedAt: "2h ago", tags: ["financial", "wire-fraud"] },
  { id: "c-0622", code: "#2024-0622", title: "Silverline Data Breach", description: "Unauthorized exfiltration of client records from Silverline Corp.", status: "in-progress", priority: "high", lead: "R. Nassar", evidenceCount: 21, updatedAt: "5h ago", tags: ["cyber", "corporate"] },
  { id: "c-0591", code: "#2024-0591", title: "Dockside Smuggling", description: "Container manifest discrepancies at Pier 14.", status: "not-started", priority: "medium", lead: "T. Ibarra", evidenceCount: 6, updatedAt: "1d ago", tags: ["logistics"] },
  { id: "c-0488", code: "#2024-0488", title: "Meridian Art Forgery", description: "Provenance falsification linked to three auction houses.", status: "completed", priority: "low", lead: "S. Whitfield", evidenceCount: 47, updatedAt: "2d ago", tags: ["fraud", "art"] },
  { id: "c-0450", code: "#2024-0450", title: "Vantage Insurance Claims", description: "Pattern of staged-collision claims across five clinics.", status: "in-progress", priority: "medium", lead: "A. Kessler", evidenceCount: 18, updatedAt: "3d ago", tags: ["insurance"] },
  { id: "c-0399", code: "#2024-0399", title: "Northgate Embezzlement", description: "Missing municipal funds traced to a vendor kickback scheme.", status: "not-started", priority: "high", lead: "M. Okafor", evidenceCount: 9, updatedAt: "4d ago", tags: ["financial", "government"] },
  { id: "c-0312", code: "#2024-0312", title: "Blackwood Arson Series", description: "Four warehouse fires with a shared accelerant signature.", status: "completed", priority: "critical", lead: "T. Ibarra", evidenceCount: 52, updatedAt: "6d ago", tags: ["arson"] },
  { id: "c-0247", code: "#2024-0247", title: "Cobalt Trading Kickbacks", description: "Procurement officer receiving undisclosed vendor payments.", status: "in-progress", priority: "low", lead: "R. Nassar", evidenceCount: 12, updatedAt: "1w ago", tags: ["corruption"] },
];

export type EvidenceType = "person" | "location" | "document" | "image" | "note" | "video";

export interface EvidenceNode {
  id: string;
  type: EvidenceType;
  title: string;
  subtitle: string;
  x: number;
  y: number;
  caseId: string;
  meta?: string;
}

export const evidenceNodes: EvidenceNode[] = [
  { id: "e-1", type: "person", title: "Daniel Reyes", subtitle: "Suspected ringleader", x: 140, y: 140, caseId: "c-0715", meta: "Last seen: Harborview Marina" },
  { id: "e-2", type: "person", title: "Elena Marsh", subtitle: "Shell company registrant", x: 460, y: 90, caseId: "c-0715", meta: "3 shell entities" },
  { id: "e-3", type: "document", title: "Wire Transfer Log", subtitle: "Bank statement, Q3", x: 300, y: 300, caseId: "c-0715", meta: "$1.2M flagged" },
  { id: "e-4", type: "location", title: "Pier 14 Warehouse", subtitle: "Suspected drop point", x: 660, y: 280, caseId: "c-0715", meta: "Visited 6 times" },
  { id: "e-5", type: "image", title: "Surveillance Still", subtitle: "Loading dock, 11:42PM", x: 560, y: 460, caseId: "c-0715", meta: "Cam 4B" },
  { id: "e-6", type: "note", title: "Informant Tip", subtitle: "Anonymous source #22", x: 200, y: 470, caseId: "c-0715", meta: "Credibility: medium" },
  { id: "e-7", type: "video", title: "Dock Interview", subtitle: "Foreman testimony", x: 820, y: 140, caseId: "c-0715", meta: "14:02 runtime" },
  { id: "e-8", type: "person", title: "Marcus Webb", subtitle: "Logistics coordinator", x: 900, y: 380, caseId: "c-0715", meta: "Prior conviction" },
];

export interface EvidenceLink {
  id: string;
  from: string;
  to: string;
  label?: string;
}

export const evidenceLinks: EvidenceLink[] = [
  { id: "l-1", from: "e-1", to: "e-2", label: "controls" },
  { id: "l-2", from: "e-2", to: "e-3", label: "signatory" },
  { id: "l-3", from: "e-1", to: "e-4", label: "visited" },
  { id: "l-4", from: "e-4", to: "e-5", label: "captured at" },
  { id: "l-5", from: "e-4", to: "e-8", label: "employs" },
  { id: "l-6", from: "e-6", to: "e-1", label: "names" },
  { id: "l-7", from: "e-8", to: "e-7", label: "interviewed" },
  { id: "l-8", from: "e-3", to: "e-1", label: "traces to" },
];

export interface TimelineEvent {
  id: string;
  date: string;
  title: string;
  description: string;
  status: "done" | "current" | "upcoming";
}

export const timelineEvents: TimelineEvent[] = [
  { id: "t-1", date: "Jan 10", title: "Case Opened", description: "Initial complaint filed by Harborview compliance officer.", status: "done" },
  { id: "t-2", date: "Jan 15", title: "Evidence Collected", description: "Bank records, dock logs, and surveillance footage secured.", status: "done" },
  { id: "t-3", date: "Jan 20", title: "Interviews Conducted", description: "Six witnesses interviewed, two flagged for follow-up.", status: "done" },
  { id: "t-4", date: "Jan 28", title: "Report Generated", description: "Preliminary findings compiled for review board.", status: "current" },
  { id: "t-5", date: "Feb 05", title: "Case Review", description: "Scheduled review with district attorney's office.", status: "upcoming" },
  { id: "t-6", date: "Feb 14", title: "Warrant Filing", description: "Pending outcome of case review.", status: "upcoming" },
];

export interface ActivityItem {
  id: string;
  icon: "evidence" | "interview" | "link" | "report";
  text: string;
  time: string;
}

export const recentActivity: ActivityItem[] = [
  { id: "a-1", icon: "evidence", text: "New evidence added to Harborview Fraud Ring", time: "2h ago" },
  { id: "a-2", icon: "interview", text: "Interview scheduled with M. Webb", time: "5h ago" },
  { id: "a-3", icon: "link", text: "Case linked to Silverline Data Breach", time: "1d ago" },
  { id: "a-4", icon: "report", text: "Report updated for Vantage Insurance Claims", time: "2d ago" },
  { id: "a-5", icon: "evidence", text: "Surveillance still uploaded to Pier 14 case", time: "3d ago" },
];

export const caseStatusBreakdown = [
  { name: "Open", value: 12, color: "#3b82f6" },
  { name: "In Progress", value: 7, color: "#f59e0b" },
  { name: "Closed", value: 5, color: "#10b981" },
];

export const evidenceTypeBreakdown = [
  { name: "Documents", value: 42 },
  { name: "People", value: 28 },
  { name: "Locations", value: 18 },
  { name: "Other", value: 12 },
];

export const weeklyIntake = [
  { day: "Mon", items: 12 },
  { day: "Tue", items: 19 },
  { day: "Wed", items: 14 },
  { day: "Thu", items: 27 },
  { day: "Fri", items: 22 },
  { day: "Sat", items: 9 },
  { day: "Sun", items: 6 },
];

export const progressBreakdown = [
  { name: "Completed", value: 68, color: "#10b981" },
  { name: "In Progress", value: 22, color: "#f59e0b" },
  { name: "Not Started", value: 10, color: "#64748b" },
];

export const stats = {
  cases: 24,
  evidenceItems: 156,
  connections: 89,
  openTasks: 18,
};
