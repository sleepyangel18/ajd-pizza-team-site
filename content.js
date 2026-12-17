/* ============================================================
   AJD PIZZA TEAM HUB — this is the file to edit for everyday changes.
   ------------------------------------------------------------
   To add a newsletter:
     1. Put the PDF (or image) in the files/newsletters folder.
     2. Add a line below with its title, date and file name.
     3. Re-upload the site to Cloudflare.
   Lines that start with  //  are notes and are ignored.
   ============================================================ */

const SITE = {
  businessName: "AJD Pizza Team",
};

/* Newsletters: newest first. */
const NEWSLETTERS = [
  // { title: "December 2026", date: "2026-12-01", file: "files/newsletters/2026-12.pdf" },
  { title: "Example newsletter", date: "2026-12-17", file: "files/newsletters/example.pdf" },
];

/* Dough calculator: patties per tray for each size (same as the Android widget). */
const DOUGH_SIZES = [
  { id: "S", name: "Small",        per: 10 },
  { id: "M", name: "Medium",       per: 8 },
  { id: "B", name: "Buttery Pan",  per: 8 },
  { id: "L", name: "Large",        per: 6 },
];

/* ------------------------------------------------------------
   IMPORTANT DATES — any order; the page sorts them.
   Upcoming dates show first with a countdown; past ones move to the bottom.
   ------------------------------------------------------------ */
const IMPORTANT_DATES = [
  // { date: "2026-12-24", title: "Holiday hours", note: "Close at 4pm" },
  { date: "2026-12-24", title: "Example: Holiday hours", note: "Replace with your real dates" },
  { date: "2027-01-15", title: "Example: Inventory due", note: "" },
];

/* ------------------------------------------------------------
   SCC UPDATES — newest first. "file" is optional (a PDF in files/scc).
   ------------------------------------------------------------ */
const SCC_UPDATES = [
  // { date: "2026-12-10", title: "Delivery day change", text: "Truck moves to Tuesday starting Jan 5.", file: "files/scc/notice.pdf" },
  { date: "2026-12-17", title: "Example update", text: "Replace with your real SCC update." },
];

/* SCC PRICING — "was" is optional; fill it in to show the change. */
const SCC_PRICING = {
  effective: "2026-12-01",
  items: [
    // { item: "Pizza cheese", unit: "case", price: 0.00, was: 0.00 },
    { item: "Example item A", unit: "case", price: 50.00, was: 48.50 },
    { item: "Example item B", unit: "case", price: 30.00 },
  ],
};

/* ------------------------------------------------------------
   RANKINGS — one block per board. Rows in rank order (1st first).
   The page highlights the store picked on the Store Prep Sheet.
   ------------------------------------------------------------ */
const RANKINGS = [
  {
    title: "Example: Weekly sales",
    period: "Week ending Dec 13, 2026",
    measure: "Sales",
    rows: [
      // { store: "1100", value: "$35,000" },
      { store: "1100", value: "Example" },
      { store: "1050", value: "Example" },
      { store: "1025", value: "Example" },
    ],
  },
];
