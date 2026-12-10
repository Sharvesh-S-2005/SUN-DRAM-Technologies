/** Questions people ask before a demo, answered only with what the product does today. Shown on the home page and given to search engines as FAQ facts. */
export const STEPS = [
  {
    title: "Bring your records",
    body: "Upload an Excel or CSV file, or let FLINT read approved views of a database you already run: PostgreSQL, MySQL, MariaDB, SQL Server, Oracle or MongoDB. Work orders, student lists, delivery orders and fee accounts are typical records.",
  },
  {
    title: "Ask in plain words",
    body: "Type what you need: a list, a total, a comparison, or a plan such as a machine schedule, a seating allocation, a delivery round or a loading manifest. A language model turns the request into a short plan of fixed steps.",
  },
  {
    title: "Check the result and use it",
    body: "FLINT's own code carries out the plan on your records and states, in words, how the answer was worked out. You read that, then download the report as PDF or Excel.",
  },
];

export const FAQ = [
  {
    q: "What is FLINT?",
    a: "FLINT is reporting and planning software from SUN-DRAM Technologies. You describe the work in plain language, and FLINT turns operational records such as work orders, student lists and delivery orders into reports, allocations, machine schedules and delivery rounds that your team can check.",
  },
  {
    q: "How do I know a result is right?",
    a: "The language model only plans; FLINT's own code does the counting and scheduling, so the same request on the same records gives the same answer. Every report states how it was worked out. Plans such as a machine schedule are checked against their rules, for example that no machine runs two operations at once. They are good, checked plans, not claimed to be the best possible.",
  },
  {
    q: "Does the language model see my records?",
    a: "No. It is sent your request, the names of your tables and columns, and a few shared labels such as department names. It is never sent the rows, and columns that hold personal details never have their values sent.",
  },
  {
    q: "What is FLINT AI DB?",
    a: "FLINT AI DB is the data layer under FLINT, built on PostgreSQL: a private data space for each organisation, connections to existing databases, an API for your own software, and a record of every request. It comes in a standard edition and a PQC edition, in which stored rows and results are encrypted and results are signed with post-quantum methods.",
  },
  {
    q: "Which industries is FLINT used for?",
    a: "The site shows worked examples on sample data for colleges (lab allocation and faculty reports), manufacturing (machine schedules from work orders), logistics (delivery rounds within vehicle capacity), IT planning (release tests on shared environments) and e-commerce (dispatch manifests in fewer vans).",
  },
  {
    q: "How do I try FLINT?",
    a: "Create an account at flint.sundram.tech, upload a file and ask your first question, or request a demo from the contact page and we will walk through it on your own kind of records.",
  },
];
