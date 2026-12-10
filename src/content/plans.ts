// Sample plans shown on the site. Every figure here is what FLINT's engine produced for small sets of invented
// records, run with hand-written plans. The "read as" lines were written with those plans, by hand.
// To refresh: rerun the samples through FLINT and paste the new figures; do not edit them by hand.

export type Block = { job: string; lane: string; label: string; start: number; end: number };

export const PUMP_SCHEDULE = {
  instruction:
    "Schedule all six work orders using their operation sequences, machine assignments and run times. Keep each machine on one operation at a time and finish the final order as early as possible.",
  readAs: "Every operation of the six work orders given a start time on its machine, each order's operations in sequence, one operation at a time on each machine, aiming to finish the last order as early as possible.",
  inputColumns: ["Work order", "Part", "Step no", "Operation", "Machine", "Minutes"],
  inputRows: [["CS-201", "Casing", "1", "Milling", "Mill", "60"], ["CS-201", "Casing", "2", "Drilling", "Drill", "30"], ["CS-202", "Casing", "1", "Milling", "Mill", "45"], ["CS-202", "Casing", "2", "Drilling", "Drill", "35"], ["CS-203", "Casing", "1", "Milling", "Mill", "50"], ["CS-203", "Casing", "2", "Turning", "Lathe", "25"], ["CS-203", "Casing", "3", "Drilling", "Drill", "20"], ["SH-101", "Shaft", "1", "Turning", "Lathe", "40"], ["SH-101", "Shaft", "2", "Drilling", "Drill", "20"], ["SH-102", "Shaft", "1", "Turning", "Lathe", "55"], ["SH-102", "Shaft", "2", "Drilling", "Drill", "25"], ["SH-103", "Shaft", "1", "Turning", "Lathe", "35"], ["SH-103", "Shaft", "2", "Milling", "Mill", "30"], ["SH-103", "Shaft", "3", "Drilling", "Drill", "15"]],
  machines: ["Lathe", "Mill", "Drill"],
  orders: ["SH-101", "SH-102", "SH-103", "CS-201", "CS-202", "CS-203"],
  blocks: [{"job": "SH-102", "lane": "Drill", "label": "Drilling", "start": 55, "end": 80}, {"job": "CS-203", "lane": "Drill", "label": "Drilling", "start": 80, "end": 100}, {"job": "CS-202", "lane": "Drill", "label": "Drilling", "start": 100, "end": 135}, {"job": "SH-101", "lane": "Drill", "label": "Drilling", "start": 135, "end": 155}, {"job": "CS-201", "lane": "Drill", "label": "Drilling", "start": 155, "end": 185}, {"job": "SH-103", "lane": "Drill", "label": "Drilling", "start": 185, "end": 200}, {"job": "SH-102", "lane": "Lathe", "label": "Turning", "start": 0, "end": 55}, {"job": "CS-203", "lane": "Lathe", "label": "Turning", "start": 55, "end": 80}, {"job": "SH-101", "lane": "Lathe", "label": "Turning", "start": 80, "end": 120}, {"job": "SH-103", "lane": "Lathe", "label": "Turning", "start": 120, "end": 155}, {"job": "CS-203", "lane": "Mill", "label": "Milling", "start": 0, "end": 50}, {"job": "CS-202", "lane": "Mill", "label": "Milling", "start": 50, "end": 95}, {"job": "CS-201", "lane": "Mill", "label": "Milling", "start": 95, "end": 155}, {"job": "SH-103", "lane": "Mill", "label": "Milling", "start": 155, "end": 185}] as Block[],
  byOrder: { columns: ["Work order", "Step", "Operation", "Machine", "Start (min)", "End (min)"], rows: [["CS-201", "1", "Milling", "Mill", "95", "155"], ["CS-201", "2", "Drilling", "Drill", "155", "185"], ["CS-202", "1", "Milling", "Mill", "50", "95"], ["CS-202", "2", "Drilling", "Drill", "100", "135"], ["CS-203", "1", "Milling", "Mill", "0", "50"], ["CS-203", "2", "Turning", "Lathe", "55", "80"], ["CS-203", "3", "Drilling", "Drill", "80", "100"], ["SH-101", "1", "Turning", "Lathe", "80", "120"], ["SH-101", "2", "Drilling", "Drill", "135", "155"], ["SH-102", "1", "Turning", "Lathe", "0", "55"], ["SH-102", "2", "Drilling", "Drill", "55", "80"], ["SH-103", "1", "Turning", "Lathe", "120", "155"], ["SH-103", "2", "Milling", "Mill", "155", "185"], ["SH-103", "3", "Drilling", "Drill", "185", "200"]] },
  finish: 200,
  cannotFinishBefore: 185,
  checks: ["No machine runs two operations at once", "Every work order keeps its operation sequence"],
};

export const DRILLING_REPORT = {
  question: "Which work orders still need drilling?",
  readAs: "Work orders with a drilling operation whose status is pending.",
  columns: ["Work order", "Part", "Step", "Minutes", "Status"],
  rows: [["CS-201", "Casing", "2", "30", "pending"], ["CS-202", "Casing", "2", "35", "pending"], ["CS-203", "Casing", "3", "20", "pending"], ["SH-101", "Shaft", "2", "20", "pending"], ["SH-102", "Shaft", "2", "25", "pending"], ["SH-103", "Shaft", "3", "15", "pending"]],
};

export const LAB_ALLOCATION = {
  instruction: "Fill Labs A to D in order. Allocate all 126 students by roll number and show the free seats in each lab.",
  readAs: "The 126 students in roll number order, placed in Lab A, then B, C and D, each up to its seats.",
  labs: [{"lab": "Lab A", "seats": 24, "used": 24, "free": 0}, {"lab": "Lab B", "seats": 30, "used": 30, "free": 0}, {"lab": "Lab C", "seats": 36, "used": 36, "free": 0}, {"lab": "Lab D", "seats": 40, "used": 36, "free": 4}],
  register: { columns: ["Roll no", "Name", "Lab", "Seat"], rows: [["25ME001", "Student 001", "Lab A", "1"], ["25ME002", "Student 002", "Lab A", "2"], ["25ME003", "Student 003", "Lab A", "3"], ["25ME024", "Student 024", "Lab A", "24"], ["25ME025", "Student 025", "Lab B", "1"], ["25ME026", "Student 026", "Lab B", "2"]], more: "120 more students in the full register" },
  check: "Checked: 126 students placed, 0 left over, no lab over its seats.",
};

export const DELIVERY_ROUNDS = {
  instruction: "Plan rounds from this depot for tomorrow’s deliveries. Respect each van’s weight limit and return every van to the depot.",
  readAs: "Tomorrow is 5 December 2026. Its deliveries are visited once each on rounds that start and end at the depot, with no van over its weight limit.",
  depot: { lat: 11.005, lon: 76.99 },
  stops: [{"van": "Van 1", "n": 1, "stop": "RS Puram", "lat": 11.006, "lon": 76.95, "kg": 200, "km": 4.37}, {"van": "Van 1", "n": 2, "stop": "Vadavalli", "lat": 11.025, "lon": 76.902, "kg": 170, "km": 5.65}, {"van": "Van 1", "n": 3, "stop": "Saibaba Colony", "lat": 11.025, "lon": 76.945, "kg": 180, "km": 4.69}, {"van": "Van 2", "n": 1, "stop": "Singanallur", "lat": 10.998, "lon": 77.032, "kg": 220, "km": 4.65}, {"van": "Van 2", "n": 2, "stop": "Peelamedu", "lat": 11.0296, "lon": 77.0266, "kg": 150, "km": 3.56}, {"van": "Van 2", "n": 3, "stop": "Saravanampatti", "lat": 11.079, "lon": 77.002, "kg": 160, "km": 6.11}, {"van": "Van 3", "n": 1, "stop": "Ganapathy", "lat": 11.039, "lon": 76.982, "kg": 140, "km": 3.88}, {"van": "Van 3", "n": 2, "stop": "Gandhipuram", "lat": 11.0183, "lon": 76.9725, "kg": 120, "km": 2.52}, {"van": "Van 3", "n": 3, "stop": "Ukkadam", "lat": 10.99, "lon": 76.96, "kg": 90, "km": 3.43}, {"van": "Van 3", "n": 4, "stop": "Race Course", "lat": 11.001, "lon": 76.979, "kg": 110, "km": 2.41}],
  rounds: [{"van": "Van 1", "stops": 3, "load": 550, "limit": 600, "km": 20.1, "kmBack": 5.39}, {"van": "Van 2", "stops": 3, "load": 530, "limit": 600, "km": 22.66, "kmBack": 8.33}, {"van": "Van 3", "stops": 4, "load": 460, "limit": 600, "km": 13.52, "kmBack": 1.28}],
  totalKm: 56.28,
  check: "Checked: 10 stops, each visited once, no van over its weight limit.",
};

export const TEST_SCHEDULE = {
  instruction:
    "Schedule these tests on their assigned environments. Preserve each release’s test order, prevent overlapping bookings and finish the test run as early as possible.",
  environments: ["Staging", "Performance"],
  releases: ["R-4.2", "R-4.3", "R-5.0"],
  blocks: [{"job": "R-5.0", "lane": "Performance", "label": "Load test", "start": 160, "end": 310}, {"job": "R-4.2", "lane": "Performance", "label": "Load test", "start": 310, "end": 430}, {"job": "R-4.3", "lane": "Performance", "label": "Load test", "start": 430, "end": 520}, {"job": "R-5.0", "lane": "Staging", "label": "Smoke", "start": 0, "end": 40}, {"job": "R-5.0", "lane": "Staging", "label": "Regression", "start": 40, "end": 160}, {"job": "R-4.2", "lane": "Staging", "label": "Smoke", "start": 160, "end": 190}, {"job": "R-4.2", "lane": "Staging", "label": "Regression", "start": 190, "end": 280}, {"job": "R-4.3", "lane": "Staging", "label": "Smoke", "start": 280, "end": 305}, {"job": "R-4.3", "lane": "Staging", "label": "Regression", "start": 305, "end": 380}] as Block[],
  finish: 520,
  cannotFinishBefore: 380,
};

export const DISPATCH_MANIFEST = {
  instruction: "Assign these orders to as few equal-capacity vans as possible. Keep each order together and stay within each van’s weight limit.",
  readAs: "Each order placed whole on one van, using as few vans as possible, with no van over its weight limit.",
  vans: [{"van": "Van 1", "limit": 500, "used": 500, "free": 0, "orders": [{"id": "O-5001", "kg": 260}, {"id": "O-5003", "kg": 240}]}, {"van": "Van 2", "limit": 500, "used": 480, "free": 20, "orders": [{"id": "O-5002", "kg": 250}, {"id": "O-5004", "kg": 230}]}, {"van": "Van 3", "limit": 500, "used": 500, "free": 0, "orders": [{"id": "O-5005", "kg": 200}, {"id": "O-5006", "kg": 160}, {"id": "O-5007", "kg": 140}]}],
  vansAvailable: 4,
  check: "Checked: 7 orders placed, 0 left over, no van over its weight limit.",
};

export const INDUSTRIES = [
  { slug: "colleges", name: "Colleges", line: "Allocate a cohort across labs and report on student activity." },
  { slug: "manufacturing", name: "Manufacturing", line: "Sequence work orders across shared machines." },
  { slug: "logistics", name: "Logistics", line: "Plan delivery rounds within each vehicle’s capacity." },
  { slug: "it-planning", name: "IT planning", line: "Explore how to schedule dependent tests across shared environments." },
  { slug: "e-commerce", name: "E-commerce", line: "Fit a dispatch manifest into fewer vans." },
] as const;

export const INTERESTS = ["A FLINT demo", "Connecting my database", "Embedding the API", "The PQC edition", "An ERP design preview"] as const;

/** A link into the enquiry form with the interest, industry and an editable first line already chosen. */
export function contactHref(options: { interest?: (typeof INTERESTS)[number]; industry?: string; topic?: string } = {}): string {
  const query = new URLSearchParams();
  if (options.interest) query.set("interest", options.interest);
  if (options.industry) query.set("industry", options.industry);
  if (options.topic) query.set("topic", options.topic);
  const text = query.toString();
  return text ? `/contact?${text}` : "/contact";
}
