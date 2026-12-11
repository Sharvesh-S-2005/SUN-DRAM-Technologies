/**
 * Questions people put to a search engine or an AI assistant, each answered in a few sentences that stand on their
 * own. The first sentence is the answer; the rest is the detail. Only what the product does today, and where a thing
 * has not been done (an outside security review, a published price), the answer says so.
 */
export type Answer = { q: string; a: string };

export const FLINT_ANSWERS: Answer[] = [
  {
    q: "What can I ask FLINT to do?",
    a: "You can ask FLINT for a list, a count, a total, an average or a comparison from your records, and for five kinds of plan: an allocation into rooms or vehicles, an assignment of people to tasks, balanced groups, a machine or test schedule, and a delivery route. You can also ask for a forecast of a figure tracked over time.",
  },
  {
    q: "What files and databases does FLINT work with?",
    a: "FLINT reads Excel (.xlsx) and CSV files that you upload, and approved views of PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, MongoDB and SQLite databases, as well as systems that serve rows as JSON over HTTPS. An uploaded table can hold up to 200,000 rows and 60 columns, in a file of up to 40 MB.",
  },
  {
    q: "Do I need to know SQL or formulas to use FLINT?",
    a: "No. You write the request in plain words, such as “list the work orders that still need drilling”. FLINT shows how it read the request, asks a short question when the words could mean more than one thing, and states under every result which records and conditions it used.",
  },
  {
    q: "Is FLINT a chatbot?",
    a: "No. A language model reads your request and writes a short plan made of fixed steps, but it does not produce the figures. FLINT’s own code carries out the plan on your records, so the same request on the same records gives the same answer, and the model is never sent your rows.",
  },
  {
    q: "Are FLINT’s schedules and routes the best possible?",
    a: "No, and FLINT does not claim that. Schedules, routes, allocations and groups are found by search methods that give a good arrangement quickly, and each result is checked against its rules, for example that no machine runs two operations at once. A better arrangement may exist.",
  },
  {
    q: "In what form do I get the result?",
    a: "Every result appears on screen with a sentence on how it was worked out, and can be downloaded as a PDF report or an Excel workbook. Software teams can ask the same questions through an API and receive the result as JSON.",
  },
  {
    q: "How much does FLINT cost?",
    a: "Creating an account and trying FLINT on your own file is free today. Prices for paid plans have not been published; write to us from the contact page with the size of your team and the records you hold.",
  },
];

export const AI_DB_ANSWERS: Answer[] = [
  {
    q: "How is FLINT AI DB different from a text-to-SQL tool?",
    a: "A text-to-SQL tool has a language model write a query and runs whatever it wrote. In FLINT AI DB the model may only choose from a fixed set of steps, FLINT’s own code carries them out, the database receives read-only statements against the views you approved, and each request is recorded with who asked and how it was handled.",
  },
  {
    q: "Can FLINT AI DB change or delete data in my database?",
    a: "No. FLINT AI DB only reads. It sends single SELECT statements against the tables or views you approve, and we ask your IT team to give it a read-only account, so the limit also holds on your side.",
  },
  {
    q: "Does FLINT AI DB copy my database?",
    a: "No. A connected table stays in your own system and is read when a question is asked. The rows that appear in a report are kept with that report so it can be downloaded again. Files you upload are stored in your organisation’s own space in PostgreSQL.",
  },
  {
    q: "What does the PQC edition of FLINT AI DB add?",
    a: "The PQC edition encrypts every stored row and result with AES-256 before it reaches the database, keeps each customer’s key sealed with X25519 and ML-KEM-768, signs each result with ML-DSA-65, and seals backups the same way. It has not been reviewed by an outside security firm.",
  },
  {
    q: "Who needs the PQC edition, and who does not?",
    a: "The PQC edition is meant for organisations whose records must stay confidential for many years, such as banks and insurers. A school, a college or a workshop is normally served by the standard edition, which already keeps each customer’s space separate and never sends rows to the language model.",
  },
  {
    q: "What does post-quantum cryptography mean here?",
    a: "Post-quantum cryptography is a family of methods designed to stay secure against a future quantum computer. FLINT AI DB uses two standardised by NIST, ML-KEM-768 for protecting keys, used together with the established X25519, and ML-DSA-65 for signatures. It does not make a system unbreakable, and we do not describe it that way.",
  },
  {
    q: "Can my own software use FLINT AI DB?",
    a: "Yes. FLINT AI DB has an API over HTTPS: your software sends a plain-language request with an access key and receives the result as JSON, with the same record of how the request was handled. Ask for an API walkthrough from the contact page.",
  },
];

export const INDUSTRY_ANSWERS: Record<string, Answer[]> = {
  Colleges: [
    {
      q: "How can a college allocate students to labs automatically?",
      a: "Upload the student list and the lab capacities, then ask FLINT to allocate the cohort in roll-number order without exceeding any room. FLINT returns a student-to-lab register and an occupancy summary, and checks that every student has one seat and no lab is over its limit.",
    },
    {
      q: "What can faculty ask FLINT from student records?",
      a: "Faculty can ask recurring questions in plain words: who attended the most distinct hackathons, who used the most approved on-duty days, how many students each department has, or which students are above a CGPA. Each answer comes with a sentence on how it was counted and downloads as PDF or Excel.",
    },
    {
      q: "Does FLINT replace a college ERP?",
      a: "No. FLINT works beside the systems a college already has. It reads exported Excel or CSV files, or approved views of the college database, and produces the reports and allocations that staff otherwise build by hand.",
    },
  ],
  Manufacturing: [
    {
      q: "How does FLINT schedule work orders on shared machines?",
      a: "Give FLINT the work orders with each operation’s machine, sequence and run time, and ask for a schedule. It returns the order of jobs on each machine with start and finish times and the batch completion time, and checks that each work order keeps its sequence and no machine runs two operations at once.",
    },
    {
      q: "Is a FLINT machine schedule the shortest possible?",
      a: "Not necessarily. Job-shop scheduling is a hard problem, and FLINT uses search methods that find a good schedule quickly. The schedule is checked against its rules and its completion time is stated; it is not claimed to be the minimum.",
    },
    {
      q: "What records does a workshop need to start?",
      a: "A spreadsheet of open work orders is enough: an order number, the operations still to run, the machine for each and its run time. FLINT can also read these from an existing database through a read-only account.",
    },
  ],
  Logistics: [
    {
      q: "How does FLINT plan delivery rounds within vehicle capacity?",
      a: "Give FLINT the delivery points with their coordinates and shipment weights, and the capacity of each van. It groups stops into rounds that stay within capacity and orders the stops in each round, then reports the load and estimated distance for every round.",
    },
    {
      q: "Does FLINT use road distances?",
      a: "Not yet. The current route planner measures straight-line distance between points, so its distances are estimates and a dispatcher should review the order of stops against real roads.",
    },
  ],
  "IT planning": [
    {
      q: "Can FLINT schedule release tests on shared environments?",
      a: "This is a proposed pilot, not a finished result. Release tests that run in a fixed order on environments handling one run at a time have the same shape as machine scheduling, which FLINT already does. We are looking for a team to try it on real release plans.",
    },
  ],
  "E-commerce": [
    {
      q: "How does FLINT fit a dispatch manifest into fewer vans?",
      a: "Give FLINT the packed orders with their weights and the capacity of each van, and ask for a loading plan. It keeps each order in one piece, packs the vans so that fewer of them are needed, and lists the orders, assigned weight and remaining capacity for every van.",
    },
    {
      q: "Will FLINT always find the fewest vans?",
      a: "No. FLINT finds a good loading plan and checks that no van is over its limit, but it does not claim the number of vans is the lowest possible.",
    },
  ],
};

export const COMPANY_ANSWERS: Answer[] = [
  {
    q: "Who founded SUN-DRAM Technologies?",
    a: "SUN-DRAM Technologies was founded by Sharvesh Senthilkumar and is based in Coimbatore, Tamil Nadu, India.",
  },
  {
    q: "What does SUN-DRAM Technologies make?",
    a: "SUN-DRAM Technologies makes FLINT, a workspace that turns plain-language requests into reports, allocations, schedules and routes from an organisation’s own records, and FLINT AI DB, the PostgreSQL-based data layer under it, offered in a standard edition and a PQC edition.",
  },
  {
    q: "Is SUN-DRAM Technologies a registered company?",
    a: "SUN-DRAM Technologies is registered with the Ministry of Micro, Small and Medium Enterprises, Government of India, and has received startup funding from the Government of Tamil Nadu. Registration details are shared on request.",
  },
  {
    q: "Has FLINT been used by customers yet?",
    a: "FLINT has so far been evaluated on sample operational data and public benchmarks. Work with pilot teams, who compare FLINT’s results with their own records, is the next step, and we are looking for such teams.",
  },
  {
    q: "How do I contact SUN-DRAM Technologies?",
    a: "Use the form on the contact page, or call +91 63697 66990. Tell us what records you start with and what report or plan you need, and we will shape a demo around that task.",
  },
];

/** At a glance: one fact a line, for a reader (or an assistant) who wants the short version. */
export const QUICK_FACTS: [string, string][] = [
  ["Company", "SUN-DRAM Technologies, Coimbatore, Tamil Nadu, India"],
  ["Founder", "Sharvesh Senthilkumar"],
  ["Products", "FLINT (reporting and planning workspace) and FLINT AI DB (data and query layer)"],
  ["What FLINT produces", "Lists, totals and comparisons; allocations, assignments, groups, schedules and routes; forecasts"],
  ["How it works", "A language model plans, FLINT’s own code computes, and a person checks the result"],
  ["Files", "Excel (.xlsx) and CSV, up to 200,000 rows, 60 columns and 40 MB a table"],
  ["Databases", "PostgreSQL, MySQL, MariaDB, SQL Server, Oracle, MongoDB, SQLite, and rows as JSON over HTTPS; read-only"],
  ["What the language model sees", "Your request, table and column names and a few shared labels; never the rows"],
  ["Downloads", "PDF and Excel; JSON through the API"],
  ["Editions of FLINT AI DB", "Standard, and PQC (AES-256, X25519 with ML-KEM-768, ML-DSA-65); not yet reviewed by an outside security firm"],
  ["Industries shown", "Colleges, manufacturing, logistics, IT planning (proposed pilot) and e-commerce"],
  ["Try it", "flint.sundram.tech"],
];

/** Words this site uses, each in one or two plain sentences. */
export const GLOSSARY: { term: string; meaning: string }[] = [
  { term: "FLINT", meaning: "Reporting and planning software from SUN-DRAM Technologies. You ask in plain words; it answers from your own records and says how the answer was worked out." },
  { term: "FLINT AI DB", meaning: "The data layer under FLINT, built on PostgreSQL: a private space for each organisation, read-only connections to existing databases, an API, and a record of every request." },
  { term: "Space", meaning: "One organisation’s private area in FLINT. Its files, connections, people and reports are separate from every other organisation’s." },
  { term: "Instruction", meaning: "A request written in plain words, such as “schedule the remaining operations” or “how many students are in each department”." },
  { term: "Plan of steps", meaning: "What the language model writes from an instruction: a short list drawn from a fixed set of steps such as filter, summarise, join, allocate, schedule and route. FLINT’s code carries it out." },
  { term: "Read as", meaning: "The sentence under each result that states how FLINT understood the instruction and which records and conditions it used." },
  { term: "Allocation", meaning: "Placing items into containers with limits, such as students into labs or orders into vans, without exceeding any limit." },
  { term: "Machine schedule", meaning: "The order of operations on each machine with start and finish times, keeping each work order’s own sequence. Also called job-shop scheduling." },
  { term: "Delivery round", meaning: "The stops one vehicle makes in one trip, in order, within its capacity. Also called a vehicle route." },
  { term: "Heuristic", meaning: "A search method that finds a good answer quickly without proving it is the best one. FLINT’s planners are heuristics and their results are checked against the rules." },
  { term: "Read-only connection", meaning: "A database account that can read approved tables or views and cannot change anything." },
  { term: "PQC edition", meaning: "The edition of FLINT AI DB in which stored rows and results are encrypted and results are signed, using post-quantum methods alongside established ones." },
  { term: "ML-KEM-768", meaning: "A post-quantum method for protecting encryption keys, standardised by NIST as FIPS 203. FLINT AI DB uses it together with X25519." },
  { term: "ML-DSA-65", meaning: "A post-quantum digital signature method, standardised by NIST as FIPS 204. FLINT AI DB uses it to sign results in the PQC edition." },
];

export function faqFacts(items: Answer[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
  };
}
