// Sample outputs shown on the site. Every table here is what FLINT's engine produced for small sets of invented
// records (no real student, order or loan). The "Read as" lines were written with the plans, by hand.
// To refresh: rerun the samples through FLINT and paste the new rows; do not edit figures by hand.

export type Sample = {
  id: string;
  sector: string;
  question: string;
  readAs: string;
  needs: { table: string; columns: string[] }[];
  columns: string[];
  rows: string[][];
  more: string | null;
  check: string | null;
  note: string | null;
};

export const SAMPLES = {
  onDuty: {
    id: "onDuty",
    sector: "College",
    question: "Who used the most approved on-duty days this semester?",
    readAs: "Approved on-duty requests only, with the days of each request added up for every student and the students ranked from most days to fewest.",
    needs: [{"table": "On-duty register", "columns": ["Roll no", "Name", "From", "To", "Days", "Reason", "Status"]}],
    columns: ["Rank", "Roll no", "Name", "Days", "Requests"],
    rows: [["1", "23CS104", "Bhavana R", "5", "3"], ["2", "23CS121", "Farida N", "4", "3"], ["3", "23CS101", "Aarav K", "3", "2"], ["4", "23CS112", "Divya M", "3", "3"], ["5", "23CS117", "Eswar P", "2", "1"]],
    more: "2 more students in the full report",
    check: null,
    note: null,
  },
  hackathons: {
    id: "hackathons",
    sector: "College",
    question: "Which students participated in the most distinct hackathons this semester?",
    readAs: "Each hackathon counted once per student however many rounds they entered, with students ranked from most hackathons to fewest.",
    needs: [{"table": "Hackathon entries", "columns": ["Roll no", "Name", "Event", "Round", "Date"]}],
    columns: ["Rank", "Roll no", "Name", "Hackathons", "Entries"],
    rows: [["1", "23CS104", "Bhavana R", "4", "4"], ["2", "23CS126", "Gokul V", "3", "3"], ["3", "23CS101", "Aarav K", "2", "3"], ["4", "23CS112", "Divya M", "2", "2"], ["5", "23CS117", "Eswar P", "1", "1"], ["6", "23CS121", "Farida N", "1", "2"]],
    more: null,
    check: null,
    note: "Aarav K has three entries but two hackathons: two rounds of the same event count once.",
  },
  labGroups: {
    id: "labGroups",
    sector: "College",
    question: "Split these 60 students into lab groups of five, ordered by roll number.",
    readAs: "The 60 students taken in roll number order and put into groups of five.",
    needs: [{"table": "Student list", "columns": ["Roll no", "Name"]}],
    columns: ["Group", "Roll no", "Name"],
    rows: [["Group 01", "24EC001", "Student 01"], ["Group 01", "24EC002", "Student 02"], ["Group 01", "24EC003", "Student 03"], ["Group 01", "24EC004", "Student 04"], ["Group 01", "24EC005", "Student 05"], ["Group 02", "24EC006", "Student 06"], ["Group 02", "24EC007", "Student 07"]],
    more: "53 more students in the full list",
    check: "Checked: 60 students assigned, 12 groups of 5, 0 unassigned.",
    note: null,
  },
  seating: {
    id: "seating",
    sector: "College",
    question: "Seat fourth-year CSE students in E8 using the available hall capacities.",
    readAs: "The fourth-year students of CSE, in roll number order, seated in the halls of block E8 up to each hall's seats.",
    needs: [{"table": "Student list", "columns": ["Roll no", "Name", "Department", "Year"]}, {"table": "Halls", "columns": ["Hall", "Block", "Seats"]}],
    columns: ["Hall", "Seats", "Seated", "Free"],
    rows: [["E8-101", "30", "30", "0"], ["E8-102", "30", "30", "0"], ["E8-201", "24", "18", "6"]],
    more: null,
    check: "Checked: 78 students seated, 0 left over, no hall over its seats.",
    note: "The full report lists every student with a hall and a seat position.",
  },
  schedule: {
    id: "schedule",
    sector: "Manufacturing",
    question: "Schedule these work orders on the available machines.",
    readAs: "Every step of every work order given a start time on its machine, steps of one work order in their order, one job at a time on each machine.",
    needs: [{"table": "Work order steps", "columns": ["Work order", "Step no", "Machine", "Minutes"]}],
    columns: ["Machine", "Work order", "Step", "Start (min)", "End (min)"],
    rows: [["Cutting", "WO-103", "1", "0", "40"], ["Cutting", "WO-101", "1", "40", "70"], ["Cutting", "WO-102", "2", "70", "95"], ["Cutting", "WO-104", "3", "100", "120"], ["Milling", "WO-102", "1", "0", "35"], ["Milling", "WO-104", "1", "35", "85"], ["Milling", "WO-101", "2", "85", "130"], ["Painting", "WO-103", "2", "40", "65"], ["Painting", "WO-104", "2", "85", "100"], ["Painting", "WO-102", "3", "100", "130"], ["Painting", "WO-101", "3", "130", "150"]],
    more: null,
    check: "Checked: every work order in step order, no machine doing two steps at once. All work finishes at minute 150; a shorter schedule may exist, and none can finish before minute 130.",
    note: null,
  },
  vanLoads: {
    id: "vanLoads",
    sector: "Logistics",
    question: "Group tomorrow’s deliveries into van loads within each van’s weight limit.",
    readAs: "Tomorrow is 4 December 2026. Its deliveries are put on as few vans as possible, with no van carrying more than its limit.",
    needs: [{"table": "Deliveries", "columns": ["Delivery", "Area", "Weight (kg)", "Deliver on"]}, {"table": "Vans", "columns": ["Van", "Max kg"]}],
    columns: ["Van", "Delivery", "Area", "Weight (kg)"],
    rows: [["Van A", "D-006", "Ukkadam", "420"], ["Van A", "D-011", "Kuniyamuthur", "340"], ["Van B", "D-004", "Saibaba Colony", "310"], ["Van B", "D-008", "Race Course", "275"], ["Van B", "D-010", "Vadavalli", "205"], ["Van C", "D-001", "Gandhipuram", "180"], ["Van C", "D-002", "RS Puram", "240"], ["Van C", "D-005", "Singanallur", "150"], ["Van D", "D-003", "Peelamedu", "95"], ["Van D", "D-007", "Saravanampatti", "60"], ["Van D", "D-009", "Ganapathy", "130"], ["Van D", "D-012", "Thudiyalur", "85"]],
    more: null,
    check: "Checked: 12 deliveries loaded, 0 left over, no van over its limit. Loads: Van A 760 of 800 kg, Van B 790 of 800 kg, Van C 570 of 600 kg, Van D 370 of 600 kg.",
    note: "This groups by weight only. It does not order the stops or plan the roads.",
  },
  assign: {
    id: "assign",
    sector: "Quick commerce",
    question: "Assign pending orders to stores by distance and available capacity.",
    readAs: "Each pending order given to a store so that the total distance is as small as possible and no store takes more orders than it can.",
    needs: [{"table": "Orders", "columns": ["Order no", "Latitude", "Longitude", "Status"]}, {"table": "Stores", "columns": ["Store", "Latitude", "Longitude", "Orders it can take"]}],
    columns: ["Order", "Store", "Distance (km)"],
    rows: [["Q-009", "Gandhipuram store", "0.8"], ["Q-005", "Gandhipuram store", "1.08"], ["Q-006", "Gandhipuram store", "2.21"], ["Q-004", "Peelamedu store", "0.93"], ["Q-010", "Peelamedu store", "1.01"], ["Q-008", "Peelamedu store", "1.23"]],
    more: "4 more orders in the full report",
    check: "Checked: 10 orders assigned, 0 left over, no store over its capacity. Total 12.64 km.",
    note: "Distances are straight lines between coordinates, not road distances.",
  },
  route: {
    id: "route",
    sector: "Logistics",
    question: "Plan rounds from the depot for these stops within each truck’s capacity.",
    readAs: "All stops visited once, on rounds that start and end at the depot, with no truck carrying more than its limit.",
    needs: [{"table": "Stops", "columns": ["Stop", "Latitude", "Longitude", "Load (kg)"]}, {"table": "Trucks", "columns": ["Vehicle", "Max kg", "Depot latitude", "Depot longitude"]}],
    columns: ["Vehicle", "Stop no", "Stop", "Load (kg)", "Km from previous"],
    rows: [["Truck 1", "1", "RS Puram", "200", "4.37"], ["Truck 1", "2", "Vadavalli", "170", "5.65"], ["Truck 1", "3", "Saibaba Colony", "180", "4.69"], ["Truck 2", "1", "Singanallur", "220", "4.65"], ["Truck 2", "2", "Peelamedu", "150", "3.56"], ["Truck 2", "3", "Saravanampatti", "160", "6.11"], ["Truck 3", "1", "Ganapathy", "140", "3.88"], ["Truck 3", "2", "Gandhipuram", "120", "2.52"], ["Truck 3", "3", "Ukkadam", "90", "3.43"], ["Truck 3", "4", "Race Course", "110", "2.41"]],
    more: null,
    check: "Checked: 10 stops, each visited once, no truck over its limit. Loads: Truck 1 550 of 600 kg, Truck 2 530 of 600 kg, Truck 3 460 of 600 kg.",
    note: "Distances are straight lines between coordinates (56.28 km in all). Road distances, traffic and time windows are not planned yet.",
  },
  loans: {
    id: "loans",
    sector: "Reporting",
    question: "Total active loan amount for each branch.",
    readAs: "Active loans only, with the amounts added up for each branch, largest first.",
    needs: [{"table": "Loans", "columns": ["Loan no", "Branch", "Amount", "Status"]}],
    columns: ["Branch", "Active amount (₹)", "Loans"],
    rows: [["Tiruppur", "1,950,000", "12"], ["Coimbatore Main", "1,925,000", "13"], ["Pollachi", "1,550,000", "10"], ["Mettupalayam", "950,000", "7"]],
    more: null,
    check: null,
    note: null,
  },
  forecast: {
    id: "forecast",
    sector: "Forecasting",
    question: "Estimate weekly orders for the next four weeks.",
    readAs: "The weekly order counts so far, carried forward four weeks.",
    needs: [{"table": "Weekly orders", "columns": ["Week starting", "Orders"]}],
    columns: ["Week starting", "Estimated orders"],
    rows: [["2026-11-30", "1176"], ["2026-12-07", "1180"], ["2026-12-14", "1184"], ["2026-12-21", "1188"]],
    more: null,
    check: "From 52 weeks of history. When the last weeks were held back, the same method was off by 2%.",
    note: "A forecast is an estimate from past figures, not a promise.",
  },
} satisfies Record<string, Sample>;

/** A few lines of the on-duty register behind the sample report: note the two-day entries and the one still pending. */
export const ON_DUTY_ENTRIES = {
  columns: ["Roll no", "Name", "From", "To", "Days", "Status"],
  rows: [["23CS104", "Bhavana R", "2026-07-14", "2026-07-15", "2", "Approved"], ["23CS104", "Bhavana R", "2026-09-05", "2026-09-05", "1", "Approved"], ["23CS104", "Bhavana R", "2026-10-09", "2026-10-10", "2", "Approved"], ["23CS112", "Divya M", "2026-07-29", "2026-07-29", "1", "Approved"], ["23CS112", "Divya M", "2026-08-22", "2026-08-22", "1", "Approved"], ["23CS112", "Divya M", "2026-09-12", "2026-09-12", "1", "Approved"], ["23CS112", "Divya M", "2026-11-02", "2026-11-02", "1", "Pending"], ["23CS121", "Farida N", "2026-09-05", "2026-09-05", "1", "Approved"], ["23CS121", "Farida N", "2026-09-26", "2026-09-27", "2", "Approved"]],
};

/** A tutor's own tally of distinct hackathons, for the comparison on the About page. */
export const HAND_TALLY = {
  columns: ["Name", "Hackathons"],
  rows: [["Bhavana R", "4"], ["Gokul V", "3"], ["Aarav K", "2"], ["Divya M", "2"], ["Eswar P", "1"], ["Farida N", "1"]],
};

export function demoHref(topic: string): string {
  return `/contact?topic=${encodeURIComponent(topic)}`;
}
