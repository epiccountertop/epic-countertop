import { stones } from "./catalog";
export const services = [
  ...stones.map((s) => ({
    slug: s.name.toLowerCase() + "-countertops",
    title: s.name + " Countertops",
    text: s.detail,
    q: s.faq,
    a: s.answer,
    material: s.name,
    project: undefined as string | undefined,
  })),
  {
    slug: "kitchen-countertops",
    title: "Kitchen Countertops",
    text: "Start with how you cook, where you prep, and who gathers at the island. We measure the cabinets and plan sink cutouts, visible edges, and seams around the way you use the room.",
    q: "When should the kitchen be measured?",
    a: "Once cabinets are installed, secured, and in their final positions. Have sink and appliance specifications ready to review.",
    material: undefined,
    project: "Kitchen countertops",
  },
  {
    slug: "bathroom-countertops",
    title: "Bathroom Countertops",
    text: "A vanity layout begins with sink placement, faucet reach, and usable space between fixtures. Share the cabinet width and whether you want a single or double bowl.",
    q: "Can you template a double vanity?",
    a: "Yes. Choose the sinks and faucets before the template so their centerlines and clearances can be reviewed.",
    material: undefined,
    project: "Bathroom countertops",
  },
  {
    slug: "outdoor-kitchens",
    title: "Outdoor Kitchen Countertops & BBQ Islands",
    text: "Get a custom countertop for your grill island, patio bar or outdoor kitchen. We measure, fabricate and install stone surfaces across Florida.",
    q: "Can I use any indoor material outdoors?",
    a: "Suitability depends on the particular slab and its manufacturer’s outdoor rating. We review the exposure and material together.",
    material: undefined,
    project: "Outdoor kitchen",
  },
];
