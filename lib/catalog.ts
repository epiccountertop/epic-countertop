export const projects = [
  {
    label: "Kitchen",
    value: "Kitchen countertops",
    image: "kitchen",
    alt: "A white waterfall island with warm wood cabinets",
  },
  {
    label: "Bathroom",
    value: "Bathroom countertops",
    image: "bathroom",
    alt: "A stone double vanity with inset sinks",
  },
  {
    label: "Outdoor Kitchen",
    value: "Outdoor kitchen",
    image: "outdoor",
    alt: "A covered patio with a stone island and a built-in grill",
  },
  {
    label: "Other Project",
    value: "Other project",
    image: "other",
    alt: "A dark wood home bar with a bookmatched stone backsplash",
  },
];
export const stones = [
  {
    name: "Quartz",
    summary: "Consistent patterns and everyday ease.",
    detail:
      "Engineered quartz offers a nonporous work surface. Compare the pattern repeat across a full slab before choosing a vein direction for an island.",
    faq: "Can I use quartz behind my range?",
    answer:
      "Bring the appliance model to the estimate. The design needs to respect its clearances and the quartz manufacturer’s installation instructions.",
  },
  {
    name: "Granite",
    summary: "Natural mineral patterns with rich depth.",
    detail:
      "Granite varies from slab to slab. Lay out adjoining pieces together to see how the minerals, movement, and color meet at each seam.",
    faq: "Should I choose the actual slab?",
    answer:
      "Yes. View the full slab in person when possible, and identify any sections you would like to feature or avoid before fabrication.",
  },
  {
    name: "Marble",
    summary: "Soft veining and a patina that develops with use.",
    detail:
      "Marble offers natural movement and a luminous surface. Acidic spills can etch the finish, so consider how a polished or honed surface will age in your space.",
    faq: "What does honed marble look like?",
    answer:
      "A honed surface has a soft, low-sheen finish. Compare it with a polished sample under the lighting in your kitchen or bath.",
  },
  {
    name: "Quartzite",
    summary: "Natural stone with flowing veins and tonal variation.",
    detail:
      "Quartzite is a natural stone. Inspect the individual slab and its fabrication requirements, particularly where a vein will turn down a waterfall end.",
    faq: "How do we plan a waterfall edge?",
    answer:
      "We review the island dimensions, slab layout, and vein direction together before cutting the top and its vertical return.",
  },
];
export const questions = [
  {
    title: "What would you like to upgrade?",
    options: projects.map((p) => p.value),
  },
  {
    title: "Which material do you prefer?",
    options: [...stones.map((s) => s.name), "Not sure yet"],
  },
  {
    title: "How large is your project?",
    options: [
      "Under 30 sq. ft.",
      "30–50 sq. ft.",
      "Over 50 sq. ft.",
      "Not sure yet",
    ],
  },
  {
    title: "When would you like to start?",
    options: [
      "As soon as possible",
      "Within 30 days",
      "Within 3 months",
      "Just exploring",
    ],
  },
];
export const statuses = [
  "New Lead",
  "Contacted",
  "Estimate Scheduled",
  "Estimate Sent",
  "Negotiating",
  "Closed Won",
  "Closed Lost",
];
export const money = (n: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(n);
