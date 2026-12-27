// Four AI automation case studies, from the "Four AI automation case studies" PDF.
// They are DESIGNS, not delivered projects: nothing here is a result, and every results table reads
// "Not measured yet" until the system is built and tested. They are kept apart from `projects` in
// lib/catalog.ts on purpose, so they never count towards the "projects done" figure on the site.

export type FlowNode = { title: string; text: string; decides?: boolean };
export type FlowStage = { name: string; nodes: [FlowNode, FlowNode, FlowNode] };

export type DesignStudy = {
  slug: string;
  name: string;
  headline: [string, string]; // the H1, in two lines: the name, then what it does
  ctaTitle: string; // the closing call-to-action line
  photo: { src: string; alt: string; credit: string; page: string; license: string; licenseUrl: string }; // a free-licence photo from Wikimedia Commons, credited on the page
  // AI-generated pictures. Once set, `fix` replaces `photo` everywhere.
  scenes?: { problem: { src: string; alt: string }; fix: { src: string; alt: string } };
  seoTitle: string; // 50-60 characters
  seoDescription: string; // 130-150 characters
  challengeTitle: string;
  solutionTitle: string;
  testSet: string; // the size of the test, from the design document
  who: string; // who it helps, short
  problem: string; // the problem, short (summary table)
  does: string; // what the system does, short (summary table)
  intro: string; // one-sentence summary
  problemIntro: string;
  problems: [string, string][]; // [bold label, text]
  steps: string[];
  example: string;
  flow: {
    title: string;
    stages: [FlowStage, FlowStage, FlowStage];
    forward: [string, string]; // labels on the arrows from stage 1 to 2, and from 2 to 3
    loop: string; // the way back inside stage 2
    base: string; // the bar under all three stages
    note: string;
  };
  hardParts: [string, string][];
  hardNote?: string;
  tech: string[];
  proof: { text: string; extra?: string; rows: [string, string][] }; // rows: [what to measure, how]
};

export const designStudies: DesignStudy[] = [
  {
    slug: "autonomous-incident-investigator",
    scenes: {
      problem: { src: "/images/case-studies/autonomous-incident-investigator-problem.webp", alt: "A tired engineer at night with a hand on their forehead, in front of monitors full of red graphs" },
      fix: { src: "/images/case-studies/autonomous-incident-investigator-fix.webp", alt: "The same engineer smiling at one monitor with a single highlighted item, the other screens dark" },
    },
    photo: { src: "/images/case-studies/autonomous-incident-investigator.webp", alt: "Rows of server racks lit in blue in a data centre", credit: "BalticServers.com", page: "https://commons.wikimedia.org/wiki/File:BalticServers_data_center.jpg", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/" },
    headline: ["Autonomous Incident Investigator:", "finding why an app broke, with proof"],
    ctaTitle: "Need an incident investigator like this?",
    seoTitle: "AI Incident Investigator: Find the Cause, With Proof",
    seoDescription: "A design for an AI agent that finds the likely cause of an outage and shows the proof, so engineers go straight to the fix. Plan a system like it.",
    challengeTitle: "The place that looks broken is rarely where it began",
    solutionTitle: "A detective that has to show its proof",
    testSet: "40 known failures",
    name: "Autonomous Incident Investigator",
    who: "Engineers",
    problem: "Finding why an app broke takes hours",
    does: "Finds the likely cause, with proof",
    intro: "When an app breaks, this system finds the most likely cause and shows the proof, so engineers can go straight to fixing it.",
    problemIntro: "An online app is usually made of many small services. When one fails, others start showing errors too, so the place that looks broken is often not where the trouble began.",
    problems: [
      ["Slow search", "engineers move between logs, traces, recent code changes and server status."],
      ["Hidden cause", "one slow database can make five healthy services look broken."],
      ["Depends on experts", "a senior engineer may know where to look, but may not be awake at 2 am."],
      ["Customers wait", "every minute of searching is a minute the app is not working."],
    ],
    steps: [
      "An alert reports that something is wrong, such as failed payments.",
      "The agent lists the possible causes, using the service map and recent changes.",
      "It tests each cause against real data and drops the ones that do not fit.",
      "A second AI tries to prove the answer wrong.",
      "The engineer gets a short report with the cause, the proof and a suggested fix.",
      "Nothing changes in production until the engineer approves.",
    ],
    example: "Payments start failing at 2:10 am. The agent sees a release at 2:00 am, finds one database query that became slow after it, and checks that the payment provider is healthy. It suggests undoing the release.",
    flow: {
      title: "The agent must prove a cause before an engineer sees it",
      stages: [
        { name: "1. Collect", nodes: [
          { title: "Your services", text: "Send logs, traces and metrics" },
          { title: "Trasys pipeline", text: "Redpanda carries the data, ClickHouse stores it" },
          { title: "Alert detector", text: "Spots sudden errors or slow requests" },
        ] },
        { name: "2. Investigate", nodes: [
          { title: "List possible causes", text: "Uses the service map and recent changes" },
          { title: "Test each cause", text: "Read-only MCP tools: traces, logs, Git, Kubernetes" },
          { title: "Check the evidence", text: "A second AI tries to prove the answer wrong" },
        ] },
        { name: "3. Act", nodes: [
          { title: "Incident report", text: "Cause, proof and confidence in simple words" },
          { title: "Engineer decides", text: "Approves, edits or rejects the suggested fix", decides: true },
          { title: "Fix or rollback", text: "Opened as a pull request, tested before release" },
        ] },
      ],
      forward: ["an alert starts the investigation", "strong proof"],
      loop: "weak proof: try the next cause",
      base: "Under every step: saved progress, a cost limit and a full activity log",
      note: "Weak proof sends the agent back to test another cause. If it reaches its cost limit without proof, it says “not sure” and hands over what it has ruled out.",
    },
    hardParts: [
      ["Telling the cause from its side effects", "Follows the service map and checks which service failed first"],
      ["Millions of log lines will not fit in an AI model", "ClickHouse groups and counts them first; the AI reads only the summary and samples"],
      ["The AI may sound sure and be wrong", "Every claim must link to a log, trace or code change"],
      ["Logs may contain text that tries to trick the AI", "Log text is treated as data, and the tools can only read"],
      ["A crash in the middle of an investigation", "Each step is saved, so it continues from the last one"],
    ],
    tech: ["Node.js", "TypeScript", "Trasys", "Redpanda", "ClickHouse", "PostgreSQL", "MCP tools", "LLM", "Docker", "Kubernetes"],
    proof: {
      text: "Build a small demo shop with several services. Break it in 40 known ways, such as a slow query, a memory leak or a bad release. The true cause is known each time, so every answer can be marked right or wrong.",
      rows: [
        ["Correct cause found", "Right answers out of 40"],
        ["Time to find the cause", "Compare an engineer with the system"],
        ["Wrong but confident answers", "Count them separately"],
        ["Cost per investigation", "Total AI cost divided by 40"],
      ],
    },
  },
  {
    slug: "call-to-crm-agent",
    scenes: {
      problem: { src: "/images/case-studies/call-to-crm-agent-problem.webp", alt: "A tired salesperson typing call notes into a laptop, with sticky notes and a notebook across the desk" },
      fix: { src: "/images/case-studies/call-to-crm-agent-fix.webp", alt: "The same salesperson at a tidy desk, smiling and approving an update on a phone" },
    },
    photo: { src: "/images/case-studies/call-to-crm-agent.webp", alt: "People at desks with headsets and screens in a large call centre", credit: "Singhira", page: "https://commons.wikimedia.org/wiki/File:Call_Centre.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
    headline: ["Call-to-CRM Agent:", "a sales call turned into a Salesforce update"],
    ctaTitle: "Need a call-to-CRM agent like this?",
    seoTitle: "Call-to-CRM AI Agent: Salesforce Updates From Calls",
    seoDescription: "A design for an AI agent that turns a sales call into a Salesforce update and follow-up email that the salesperson approves. Plan a system like it.",
    challengeTitle: "Salesforce is only useful when it is up to date",
    solutionTitle: "The salesperson only checks and approves",
    testSet: "50 practice calls",
    name: "Call-to-CRM Agent",
    who: "Sales teams",
    problem: "Call notes are typed by hand or forgotten",
    does: "Prepares the Salesforce update and follow-up",
    intro: "After a sales call, this system prepares the Salesforce update and the follow-up email, so the salesperson only checks and approves.",
    problemIntro: "Salesforce is where the company keeps its customer records. It is useful only when people keep it up to date.",
    problems: [
      ["Repeated typing", "after each call, the salesperson writes notes, changes the deal and sets a reminder."],
      ["Lost details", "notes written in the evening miss what the customer said in the morning."],
      ["Missed follow-ups", "a promise made on a call is forgotten if nobody records it."],
      ["Wrong forecasts", "managers plan sales using old or empty fields."],
    ],
    steps: [
      "The written version of the call arrives when the call ends.",
      "The AI finds the budget, decision maker, objections and next step.",
      "It finds the matching customer and deal in Salesforce.",
      "It checks that every fact has a supporting quote from the call.",
      "The salesperson sees the changes in Slack and approves, edits or rejects each one.",
      "The system saves the approved changes and sends the approved email.",
    ],
    example: "A customer says, “Our budget is ₹5 lakh, call me on Friday.” The card shows a budget of ₹5,00,000, a Friday reminder and a draft email, with that sentence beside them.",
    flow: {
      title: "Nothing reaches Salesforce until the salesperson approves",
      stages: [
        { name: "1. Receive", nodes: [
          { title: "Call transcript", text: "The written version arrives after the call ends" },
          { title: "Job queue", text: "Redis keeps one job per call, even if it is sent twice" },
          { title: "Clean the text", text: "Labels the speakers, hides private numbers" },
        ] },
        { name: "2. Understand", nodes: [
          { title: "Find the facts", text: "Budget, decision maker, objections, next step" },
          { title: "Match the record", text: "Finds the right customer and deal in Salesforce" },
          { title: "Check every fact", text: "Each one needs a quote from the call" },
        ] },
        { name: "3. Approve", nodes: [
          { title: "Approval card in Slack", text: "Shows the old value, new value and the quote" },
          { title: "Salesperson decides", text: "Approves, edits or rejects each change", decides: true },
          { title: "Save and follow up", text: "Salesforce MCP saves it, then the approved email is sent" },
        ] },
      ],
      forward: ["clean transcript", "checked facts"],
      loop: "no quote found: read once more",
      base: "Under every step: safe retries, a change history and undo for saved fields",
      note: "A fact without a quote is read once more. If there is still no quote, the field is left empty and marked for the salesperson.",
    },
    hardParts: [
      ["“Maybe ₹5 lakh next year” is not a confirmed budget", "Saves the value with a label: confirmed, possible or rejected"],
      ["Two customers have similar names", "Asks the salesperson to choose; it never guesses"],
      ["The same call arrives twice", "One call ID creates only one set of changes"],
      ["Someone edited the deal in the meantime", "Checks the current value again before saving"],
      ["Calls contain private information", "Hides sensitive numbers, limits access and deletes old transcripts"],
    ],
    hardNote: "The company must also tell customers about call recording and get consent where the law requires it.",
    tech: ["Node.js", "TypeScript", "LLM with a fixed output format", "Salesforce Hosted MCP", "Slack", "Redis", "PostgreSQL"],
    proof: {
      text: "Write 50 practice call transcripts, including unclear and confusing ones. Record the correct answers by hand before running the system.",
      rows: [
        ["Admin time per call", "Time the work by hand, then with the system"],
        ["Correct fields", "Compare with the 50 answer sheets"],
        ["Invented facts", "Count facts that were never said"],
        ["Approved without edits", "Accepted changes divided by all changes"],
      ],
    },
  },
  {
    slug: "self-healing-driver-onboarding",
    scenes: {
      problem: { src: "/images/case-studies/self-healing-driver-onboarding-problem.webp", alt: "A frustrated operations worker among stacks of paperwork while a driver waits by a car outside" },
      fix: { src: "/images/case-studies/self-healing-driver-onboarding-fix.webp", alt: "A smiling driver in a car holding up a phone that shows a green tick" },
    },
    photo: { src: "/images/case-studies/self-healing-driver-onboarding.webp", alt: "A smartphone in a holder on a car dashboard", credit: "Shixart1985", page: "https://commons.wikimedia.org/wiki/File:Smartphone_mounted_on_car_dashboard_during_a_drive_in_a_modern_vehicle_with_a_focus_on_navigation_use.jpg", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/" },
    headline: ["Self-Healing Driver Onboarding:", "document checks that repair themselves"],
    ctaTitle: "Need driver onboarding like this?",
    seoTitle: "Self-Healing Driver Onboarding: AI Document Checks",
    seoDescription: "A design for an AI system that checks driver documents on many websites and repairs its own steps when a site changes. Plan a system like it.",
    challengeTitle: "Every document is checked on a different website",
    solutionTitle: "A bot that repairs its own steps",
    testSet: "100 website changes",
    name: "Self-Healing Driver Onboarding",
    who: "Ride app operations",
    problem: "Driver documents are checked on many websites",
    does: "Runs the checks and repairs itself when a site changes",
    intro: "This system checks a new driver’s documents for a ride-hailing app, and repairs its own steps when a website changes.",
    problemIntro: "Before a driver takes the first ride, the company checks the driving licence, car registration, insurance, permit and police verification. Each check may be on a different website.",
    problems: [
      ["Copy-paste work", "staff type the same name and numbers again and again."],
      ["Drivers wait", "a driver who cannot start earning may join another app."],
      ["Normal bots break", "a bot looks for a “Search” button. If the button becomes “Check Policy”, it stops."],
      ["Silent mistakes", "a bot may read the wrong box and still report success."],
      ["Expired papers", "a document that was valid on day one can expire later without anyone noticing."],
    ],
    steps: [
      "The driver uploads photos of the documents.",
      "The AI reads the names, numbers and expiry dates.",
      "The website worker enters the details and collects each result.",
      "After every step, the system checks that it is on the right page.",
      "If the website has changed, the repair agent finds the new button or box, tests the new steps and saves them as a new version.",
      "Fixed rules compare all the results, and a staff member makes the final decision.",
    ],
    example: "Ravi’s licence and registration are fine, but his insurance ends in 3 days. The app asks him for the new policy. The insurance website has also renamed its button, so the system repairs that step and other drivers are not delayed.",
    flow: {
      title: "The system repairs itself, but a person approves the driver",
      stages: [
        { name: "1. Read", nodes: [
          { title: "Driver app", text: "The driver uploads photos of the documents" },
          { title: "Document reader", text: "AI reads names, numbers and expiry dates" },
          { title: "Workflow engine", text: "Temporal remembers each step and resumes after a crash" },
        ] },
        { name: "2. Check", nodes: [
          { title: "Repair agent", text: "Finds what moved and tests the new steps safely" },
          { title: "Website worker", text: "Playwright opens the site and enters the details" },
          { title: "Page check", text: "Is this the page and result we expected?" },
        ] },
        { name: "3. Decide", nodes: [
          { title: "Compare the results", text: "Fixed rules check names, dates and status" },
          { title: "Staff member decides", text: "Sees each problem with a reason and a screenshot", decides: true },
          { title: "Driver can start", text: "Documents are rechecked and expiry warnings are sent" },
        ] },
      ],
      forward: ["one check per document", "the page is as expected"],
      loop: "the website has changed",
      base: "Under every step: screenshots, time stamps and protection from double submission",
      note: "The AI is used only to read documents and repair steps. Daily checks run as a normal script, which is cheaper and gives the same result each time. If a repair fails its test, a staff member does that check by hand.",
    },
    hardParts: [
      ["A repair may click the wrong button", "Tests the new steps with known answers before using them"],
      ["The system stops halfway through a form", "Checks whether the form was already sent before trying again"],
      ["A blurred photo gives a wrong number", "Asks the driver for a new photo when it is unsure"],
      ["Names are spelled differently", "Sends close matches to a person"],
      ["A web page contains text meant to trick the AI", "The repair agent can use only approved sites and actions"],
      ["Driver documents are private", "Encrypts files, limits access and deletes them on schedule"],
    ],
    tech: ["Node.js", "TypeScript", "Temporal", "Playwright", "LLM that can read images", "PostgreSQL", "Encrypted file storage", "Docker"],
    proof: {
      text: "Build a ride app with a made-up name, 5 practice websites and 200 fake drivers. Then make 100 website changes, such as moved buttons, new names and extra steps. Run a normal bot on the same tests.",
      extra: "Do not test on real government websites, which may have CAPTCHAs and rules against bots. A real company should use official or licensed verification services where they exist.",
      rows: [
        ["Time to check one driver", "Compare by hand with the system"],
        ["Website changes repaired", "Correct repairs out of 100"],
        ["Wrong approvals", "Count bad documents passed; the target is zero"],
        ["Double submissions", "Stop the system mid-form and count; the target is zero"],
      ],
    },
  },
  {
    slug: "invoice-and-gst-reconciliation-engine",
    scenes: {
      problem: { src: "/images/case-studies/invoice-and-gst-reconciliation-engine-problem.webp", alt: "A stressed accountant comparing printed invoices beside piles of paper and a calculator" },
      fix: { src: "/images/case-studies/invoice-and-gst-reconciliation-engine-fix.webp", alt: "The same accountant at a clear desk, smiling at a laptop" },
    },
    photo: { src: "/images/case-studies/invoice-and-gst-reconciliation-engine.webp", alt: "Delivery trucks at a warehouse loading bay at night", credit: "PattayaPatrol", page: "https://commons.wikimedia.org/wiki/File:DFC_5396_Night_shift_at_the_loading_bay_delivery_trucks_parked_inside_a_dimly_lit_warehouse_in_Pattaya.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
    headline: ["Invoice and GST Reconciliation Engine:", "only the problem bills to review"],
    ctaTitle: "Need bill matching like this?",
    seoTitle: "AI Invoice and GST Reconciliation: A Design Case Study",
    seoDescription: "A design for a system that matches supplier bills with orders, deliveries and GST records, so accountants review only the problems. Plan one with us.",
    challengeTitle: "Four records, four formats, one bill to approve",
    solutionTitle: "Rules match first, and AI explains what is left",
    testSet: "5,000 fake bills",
    name: "Invoice and GST Reconciliation Engine",
    who: "Accountants",
    problem: "Bills are compared line by line",
    does: "Matches the bills and shows only the problems",
    intro: "This system compares supplier bills with orders, deliveries and GST records, so the accountant checks only the bills with a problem.",
    problemIntro: "Before paying a bill, the accountant needs four answers: what was ordered, what arrived, what was billed, and whether the supplier reported the bill for GST. GSTR-2B is the GST statement that lists purchases reported by suppliers.",
    problems: [
      ["Slow checking", "the four records are in different files and formats."],
      ["Different names", "“Office Chair Black” on the order may be “CHR-BLK-01” on the bill."],
      ["Part deliveries", "one order may arrive in three deliveries and be billed twice."],
      ["Costly mistakes", "a company may pay twice, pay for missing goods or face trouble claiming GST credit."],
    ],
    steps: [
      "The system collects the orders, delivery receipts, bills and GSTR-2B file.",
      "It reads the PDFs and scans, then puts everything in one format.",
      "It checks the GST number, the tax calculation and possible duplicates.",
      "A match solver compares all the lines together and picks the best overall fit.",
      "AI looks only at the lines that did not match and explains the likely reason.",
      "The accountant approves the bill, holds it or asks the supplier.",
    ],
    example: "The order is for 100 chairs at ₹2,000 each. Only 90 arrive, but the bill is for 100. The system holds the extra ₹20,000 before GST and drafts a message to the supplier.",
    flow: {
      title: "Rules match the bills first, and AI handles only what is left",
      stages: [
        { name: "1. Read", nodes: [
          { title: "Four sources", text: "Orders, delivery receipts, bills and GSTR-2B" },
          { title: "Read and tidy", text: "Turns PDFs and scans into one common format" },
          { title: "Basic checks", text: "GST number, tax maths and duplicate bills" },
        ] },
        { name: "2. Match", nodes: [
          { title: "Make a shortlist", text: "Finds the likely matches for each bill line" },
          { title: "Match solver", text: "Picks the best overall fit, with part deliveries" },
          { title: "Explain the gaps", text: "AI looks only at lines that did not match" },
        ] },
        { name: "3. Decide", nodes: [
          { title: "Review list", text: "Problem bills come first, largest amount on top" },
          { title: "Accountant decides", text: "Approves, holds or asks the supplier", decides: true },
          { title: "Record the decision", text: "Saves the entry or drafts the supplier message" },
        ] },
      ],
      forward: ["clean records", "matched bills and open problems"],
      loop: "same item, different name: match again",
      base: "Under every step: original files, rule versions and a full change history",
      note: "Money calculations use fixed rules, never AI. When the AI finds that two names mean the same item, the solver runs again and checks the quantity and price.",
    },
    hardParts: [
      ["One bill covers many deliveries", "The solver can split and join lines; it does not force one-to-one matches"],
      ["A scan is read wrongly", "Totals must add up, or the bill goes to a person"],
      ["Small rounding differences", "The company sets an allowed limit, and every use is recorded"],
      ["The supplier reports the bill late", "Marks it as waiting and checks it again next month"],
      ["A credit note changes an old bill", "Links the two and calculates the new balance"],
      ["An auditor asks why a bill was approved", "Shows the original file, the rule used and the person who approved"],
    ],
    hardNote: "A chartered accountant should confirm the GST rules before real use.",
    tech: ["Node.js", "TypeScript", "PostgreSQL with pgvector", "OCR for scans", "Google OR-Tools (small Python service)", "LLM", "Redis"],
    proof: {
      text: "Create 5,000 fake bills with known errors, such as duplicates, missing goods, wrong tax and different item names. The correct answer for every bill is known before the test.",
      rows: [
        ["Correct matches", "Compare with the known answers"],
        ["Wrong money approved", "Add up the ₹ value of bad bills passed"],
        ["Bills needing no investigation", "Clean matches divided by 5,000"],
        ["Time to check 100 bills", "Compare by hand with the system"],
      ],
    },
  },
];

export const findDesignStudy = (slug: string) => designStudies.find((d) => d.slug === slug);
