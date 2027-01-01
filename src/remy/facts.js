// The only place Remy's prices, policies and links live. Change them here and nowhere else.
export const PRICES = {
  essential: 1300,
  advanced: 1200,
  advancedFull: 1400,
  ultimate: 2200,
  two: [650, 650],
  three: [500, 500, 400],
  cvOnly: 500,
  coverLetterOnly: 200,
  linkedinOnly: 500,
};

const sum = (xs) => xs.reduce((a, b) => a + b, 0);
export const money = (n) => `$${n.toLocaleString("en-AU")}`;

export const PACKAGES = [
  {
    id: "advanced",
    name: "Advanced",
    tag: "Most popular",
    fit: "3–4 CV versions, LinkedIn and support until you land a job",
    price: money(PRICES.advanced),
    plans: [
      { label: "Pay once", price: money(PRICES.advanced), detail: "One payment, and the lowest total." },
      { label: "2 payments", price: money(sum(PRICES.two)), detail: `${PRICES.two.map(money).join(", then ")}.` },
      { label: "3 payments", price: money(sum(PRICES.three)), detail: `${PRICES.three.map(money).join(", then ")}.` },
    ],
  },
  { id: "essential", name: "Essential", fit: "One CV and cover letter for one specific job", price: money(PRICES.essential) },
  { id: "ultimate", name: "Ultimate", fit: "Everything in Advanced, and we apply for jobs for you for 2 months", price: money(PRICES.ultimate) },
];

const SITE = "https://dreamshift.net";
export const LINKS = {
  form: `${SITE}/free-consultation/`,
  whatsapp: "https://wa.me/61489981622",
  privacy: `${SITE}/terms-and-policies/`,
  visa: `${SITE}/australian-visa-pathways/`,
};

export const INDUSTRIES = {
  it: ["IT", "it"],
  construction: ["Construction and civil", "construction"],
  accounting_finance: ["Accounting and finance", "accounting-finance"],
  engineering: ["Engineering", "engineering"],
  logistics: ["Logistics and supply chain", "logistics"],
  sales_marketing: ["Sales and marketing", "sales-marketing"],
  hr_admin: ["HR and admin", "hr-admin"],
  science_tech: ["Science and tech", "science-tech"],
};

export function resources(industry) {
  const out = [];
  const match = INDUSTRIES[industry];
  if (match) out.push({ title: `${match[0]} upskilling plan`, text: "What to learn when you have no local experience", url: `${SITE}/resources/${match[1]}/` });
  out.push({ title: "Aussie Job Toolkit", text: "Recruiters, event platforms and learning resources", url: `${SITE}/aussie-toolkit/` });
  out.push({ title: "Networking and volunteering", text: "Events where you can meet people in your field", url: `${SITE}/networking-volunteering-events/` });
  return out;
}

// Dollar amounts Remy may say. Anything else is stopped before a visitor sees it.
export const ALLOWED_AMOUNTS = new Set([
  PRICES.essential, PRICES.advanced, PRICES.advancedFull, PRICES.ultimate, sum(PRICES.two), ...PRICES.two, ...PRICES.three,
  PRICES.cvOnly, PRICES.coverLetterOnly, PRICES.linkedinOnly,
  PRICES.advancedFull - PRICES.advanced, PRICES.advancedFull - sum(PRICES.two), 50, 100,
]);

export const PLACEHOLDERS = {
  ESSENTIAL: money(PRICES.essential), ADVANCED: money(PRICES.advanced), ADVANCED_FULL: money(PRICES.advancedFull),
  ULTIMATE: money(PRICES.ultimate), TWO: PRICES.two.map(money).join(" + "), TWO_TOTAL: money(sum(PRICES.two)),
  THREE: PRICES.three.map(money).join(" + "), CV_ONLY: money(PRICES.cvOnly), COVER_ONLY: money(PRICES.coverLetterOnly),
  LINKEDIN_ONLY: money(PRICES.linkedinOnly),
};
