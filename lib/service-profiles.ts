type Profile = {
  title: string;
  description: string;
  intro: string;
  image: string;
  alt: string;
  imageWidth?: number;
  imageHeight?: number;
  benefits: string[];
  details: { title: string; text: string }[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const serviceProfiles: Record<string, Profile> = {
  "kitchen-countertops": {
    title: "Custom Kitchen Countertops in Florida",
    description: "Upgrade your Florida kitchen with custom quartz, granite, marble or quartzite countertops. Explore island layouts, finishes and installation. Request a free estimate.",
    intro: "Make your kitchen work beautifully for everyday life. From a simple countertop replacement to a new island and backsplash, plan a stone surface that fits your cabinets, cooking habits and style.",
    image: "hero-classic-kitchen", alt: "White kitchen with light stone countertops, stainless steel appliances and an island",
    benefits: ["Kitchen islands & peninsulas", "Sink and appliance cutouts", "Countertop replacements"],
    details: [
      { title: "Design for everyday living", text: "Think about where you prepare food, set down hot cookware and gather with family. A well-planned island balances workspace, seating, walkway clearance and support." },
      { title: "Choose the right surface", text: "Quartz is a practical choice for a consistent look, while granite and quartzite offer natural variation. Marble develops a patina with everyday use. Compare full slabs, not just small samples." },
      { title: "Plan the replacement", text: "Keeping existing cabinets? We review their condition, cabinet level, sink type and backsplash before confirming the scope. New cabinets should be securely installed before final measurement." },
    ],
    faq: [
      { q: "Can I replace my countertops without replacing my cabinets?", a: "Often, yes. The existing cabinets must be suitable to support the new top. Share photos of the current counters and cabinet layout so we can review your project." },
      { q: "What affects the cost of a kitchen countertop?", a: "Material selection, square footage, slab layout, edges, cutouts, removal and installation conditions all affect the estimate." },
      { q: "Can I include a waterfall island or full-height backsplash?", a: "Yes, discuss the desired design during your estimate. Vertical panels and backsplashes require additional measurements and slab planning." },
    ],
    related: ["quartz-countertops", "granite-countertops", "quartzite-countertops", "marble-countertops"],
  },
  "bathroom-countertops": {
    title: "Custom Bathroom Vanity Countertops in Florida",
    description: "Plan custom bathroom vanity countertops for single or double sinks. Compare quartz, granite, marble and quartzite. Get a free estimate in Florida.",
    intro: "Create a bathroom that feels welcoming and easy to use. We help plan custom stone vanity tops for primary bathrooms, powder rooms and double-sink layouts.",
    image: "visual3-bathroom-alt", alt: "Light stone double vanity with warm wooden cabinets and brass faucets",
    benefits: ["Single & double vanities", "Sink and faucet planning", "Custom edges & backsplashes"],
    details: [
      { title: "Make room for your routine", text: "Plan sink positions, usable landing space, drawer access and faucet reach. For double vanities, compare the desired centers against the cabinet layout before templating." },
      { title: "Balance appearance and care", text: "Quartz offers consistent patterns; granite and quartzite bring natural character. Consider a marble vanity only if you are comfortable with the possibility of etching and patina." },
      { title: "Coordinate cabinets and plumbing", text: "Provide the vanity dimensions and sink and faucet specifications. Confirm who will handle plumbing disconnection and reconnection when you review the quote." },
    ],
    faq: [
      { q: "Can you work with an existing bathroom vanity?", a: "We can review its support, depth, level and condition before confirming whether it is suitable for a new top." },
      { q: "Which vanity top material is easy to maintain?", a: "Quartz is nonporous and generally straightforward to clean. Compare the manufacturer's care instructions with natural stone options before deciding." },
      { q: "What should I send for a bathroom estimate?", a: "Send the project ZIP code, approximate vanity width and depth, sink count and photos of the existing cabinets or plans." },
    ],
    related: ["quartz-countertops", "granite-countertops", "marble-countertops", "quartzite-countertops"],
  },
  "outdoor-kitchens": {
    title: "Outdoor Kitchen Countertops & BBQ Islands in Florida",
    description: "Plan custom stone countertops for Florida outdoor kitchens, grill islands, lanai bars and patios. Review material suitability and get a free estimate.",
    intro: "Bring your kitchen outdoors with a custom countertop for the grill, poolside bar or covered lanai. We help plan the surface around your appliances, entertaining area and exposure to the Florida weather.",
    image: "visual3-outdoor-alt", alt: "Outdoor stone countertop and built-in grill on a covered Florida-style patio",
    benefits: ["Grill & BBQ islands", "Patio and lanai bars", "Outdoor material planning"],
    details: [
      { title: "Plan your grill island", text: "Sketch the grill, sink and refrigerator on the same plan. Mark where you want to prepare food, set down a tray and serve guests. For bar seating, include the overhang and support." },
      { title: "Covered lanai or open patio?", text: "Tell us which surfaces receive direct sun, rain or pool splash. Granite and other suitable natural stones are worth comparing; confirm the specific product's outdoor rating and installation requirements." },
      { title: "Coordinate your appliances", text: "Have the model numbers and installation instructions for built-in grills and sinks ready for review. Share photos of the base, dimensions and intended seating layout." },
    ],
    faq: [
      { q: "Is regular indoor quartz suitable outdoors?", a: "Do not assume it is. Use only products that the manufacturer approves for the intended outdoor exposure, and review installation requirements before selection." },
      { q: "Can a countertop include a grill and sink cutout?", a: "Yes, when the selected material and base design are suitable. Provide each appliance model and its cutout and clearance specifications." },
      { q: "What information helps with an outdoor estimate?", a: "Include the project ZIP, approximate surface dimensions, pictures of the base, sun and rain exposure and the appliance specifications if available." },
    ],
    related: ["granite-countertops", "quartzite-countertops", "kitchen-countertops"],
  },
  "quartz-countertops": {
    title: "Custom Quartz Countertops in Florida",
    description: "Explore engineered quartz countertops for Florida kitchens and bathrooms. Compare colors, patterns, edges and installation. Request a free estimate.",
    intro: "Choose a quartz countertop with a pattern and finish that complement your home. Engineered quartz offers a nonporous surface and an extensive range of consistent colors and veined designs.",
    image: "visual3-kitchen", alt: "Bright kitchen with a white veined stone island and wood cabinetry",
    benefits: ["Consistent colors & patterns", "Kitchen and bathroom layouts", "Custom fabrication"],
    details: [
      { title: "Compare the entire slab", text: "Veining and pattern scale can look different on an island than on a small sample. Review the full slab and plan the direction of the pattern around seams and cutouts." },
      { title: "Plan for daily use", text: "Follow the manufacturer’s care guidance, use trivets for hot cookware and cutting boards for prep. Ask about finish options and the product's limitations before selection." },
      { title: "Design the edge and layout", text: "Discuss a simple eased edge, a thicker-looking edge or waterfall detail during the estimate. Slab size, layout, cabinet support and cutouts affect the design and price." },
    ],
    faq: [
      { q: "What is the difference between quartz and quartzite?", a: "Quartz countertops are engineered surfaces; quartzite is a naturally occurring stone. They differ in appearance, fabrication and care requirements." },
      { q: "Does engineered quartz need sealing?", a: "Typically it does not. Follow the manufacturer’s instructions for the selected product and finish." },
      { q: "Can quartz be used in an outdoor kitchen?", a: "Only choose a product specifically approved by its manufacturer for the intended outdoor exposure. Many indoor quartz products are not intended for direct sunlight." },
    ],
    related: ["kitchen-countertops", "bathroom-countertops", "granite-countertops", "quartzite-countertops"],
  },
  "granite-countertops": {
    title: "Custom Granite Countertops in Florida",
    description: "Explore natural granite countertops for kitchens, bathrooms and suitable outdoor projects. Compare slab patterns, edges and installation. Get a free estimate.",
    intro: "Bring natural texture and character into your home with granite. Each slab has its own mineral pattern and color variation, so selecting the actual stone is an important part of the design.",
    image: "visual3-dark-stone", alt: "Polished dark stone countertop with white cabinetry and stainless steel appliances",
    benefits: ["Natural mineral patterns", "Kitchen, bath & suitable outdoor projects", "Custom slab layout"],
    details: [
      { title: "Choose a slab you love", text: "Compare lighter movement, dramatic dark tones and speckled or flowing patterns. Identify the sections you want to feature on the island or backsplash before fabrication." },
      { title: "Coordinate seams and edges", text: "Natural variation affects how adjoining pieces meet. We review the visible edges, cutouts and seam locations based on slab dimensions, support and access." },
      { title: "Understand care and exposure", text: "Sealing needs vary with the stone and finish. Follow the specific care instructions, use a cutting board and avoid unnecessary thermal shock. For outdoor use, confirm suitability for the installation." },
    ],
    faq: [
      { q: "Does every granite countertop need sealing?", a: "It depends on the particular stone, finish and sealer. Ask about the selected slab's care requirements." },
      { q: "Can granite work in a BBQ island?", a: "Many granite products can be suitable outdoors, but review the specific stone, base, exposure and appliance clearances before choosing." },
      { q: "What determines granite countertop price?", a: "Slab selection, usable slab yield, dimensions, edge details, cutouts, seams and installation access can affect cost." },
    ],
    related: ["kitchen-countertops", "outdoor-kitchens", "bathroom-countertops", "quartz-countertops"],
  },
  "marble-countertops": {
    title: "Custom Marble Countertops in Florida",
    description: "Explore marble countertops and vanity tops with natural veining. Understand finish, etching and slab planning before you request a Florida countertop estimate.",
    intro: "Marble brings expressive veining, a luminous appearance and timeless character to a kitchen, vanity or statement surface. Choose it with an understanding of how natural marble changes with use.",
    image: "marble", alt: "Light marble pattern with natural veining", imageWidth: 540, imageHeight: 360,
    benefits: ["Distinct natural veining", "Polished or honed finishes", "Custom vanity and island layouts"],
    details: [
      { title: "Consider how marble ages", text: "Acidic spills can etch marble, and scratches or patina may develop over time. If you prefer a surface that stays more uniform, compare marble-look quartz or natural quartzite." },
      { title: "Select the finish", text: "Honed finishes have a lower sheen; polished finishes reflect more light. Compare the selected sample with your cabinetry and the room's lighting." },
      { title: "Plan the vein direction", text: "Review the actual slab and layout before cutting. The placement of seams, basin cutouts, edge profiles and backsplash sections can change the way the veins read." },
    ],
    faq: [
      { q: "Will sealing protect marble from acid etching?", a: "Sealing may help manage absorption, but it does not prevent acid etching. Follow the stone supplier’s cleaning and care recommendations." },
      { q: "Is marble suitable for a bathroom vanity?", a: "It can be a beautiful vanity option if you are comfortable with its maintenance and the effects of acidic or abrasive products." },
      { q: "Can I choose a honed finish?", a: "Discuss finish availability for the actual slab and compare samples before fabrication." },
    ],
    related: ["bathroom-countertops", "kitchen-countertops", "quartzite-countertops", "quartz-countertops"],
  },
  "quartzite-countertops": {
    title: "Custom Quartzite Countertops in Florida",
    description: "Explore natural quartzite countertops for kitchens, islands and vanities. Compare slab movement, waterfall edges and care. Request a free Florida estimate.",
    intro: "Natural quartzite combines expressive stone movement with a distinctive appearance. Review the individual slab, finish and fabrication requirements to create a surface that complements your home.",
    image: "visual3-warm-stone", alt: "Cream-toned stone kitchen island with subtle golden veins and natural light",
    benefits: ["Natural stone character", "Vein and waterfall planning", "Custom fabrication and installation"],
    details: [
      { title: "Inspect the specific slab", text: "Natural slabs vary in color, veining and physical characteristics. Ask the supplier to confirm the material and discuss any sealing or fabrication requirements for your selection." },
      { title: "Design for the visible surfaces", text: "For an island or waterfall end, decide which views matter most. A slab layout helps plan the direction of movement, practical seams and the amount of stone required." },
      { title: "Compare natural and engineered options", text: "Compare quartzite with granite, marble and engineered quartz using samples, product information and the actual project dimensions. Consider care, appearance and price together." },
    ],
    faq: [
      { q: "Is quartzite the same as quartz?", a: "No. Quartzite is a natural metamorphic stone; engineered quartz is a manufactured surface. Confirm the specific material before purchasing." },
      { q: "Does quartzite need to be sealed?", a: "It depends on the individual stone and finish. Discuss the supplier’s recommendations and follow the selected product's care instructions." },
      { q: "What affects the cost of a quartzite island?", a: "Slab choice, usable slab area, waterfall returns, cutouts, edge details and fabrication and installation requirements all affect the estimate." },
    ],
    related: ["kitchen-countertops", "granite-countertops", "quartz-countertops", "marble-countertops"],
  },
};
