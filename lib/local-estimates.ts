// Additional estimate guidance for existing local pages. Publication eligibility
// stays with the area catalog and release manifest.
import { priorityEstimateCopy } from "./local-priority";
type EstimateCopy = { title: string; description: string; tip: string; question?: string; answer?: string };

const byLocation: Record<string, EstimateCopy> = {
  "maitland/countertop-replacement": {
    title: "Countertop Replacement in Maitland, FL | Free Estimate",
    description: "Replacing countertops in Maitland? Compare removal, disposal, sink cutouts and installation in one estimate. See what to check if you want to keep the tile.",
    tip: "For a like-for-like quote, list the sink, tile and cabinets you want to keep. Ask for removal and disposal as separate items so you can compare the cost of keeping the backsplash with replacing it.",
  },
  "maitland/quartz-countertops": {
    title: "Maitland, FL Quartz Countertops | Design & Installation",
    description: "Get a free estimate for custom quartz countertops in Maitland. Compare slab patterns, edge profiles and sink options for your kitchen, island or pantry.",
    tip: "Pricing a kitchen and pantry together? Sketch the two runs on one page. If the counters meet at a doorway, mark which edges face the dining room so the fabricator can plan the pattern across that opening.",
  },
  "maitland/bbq-island-countertops": {
    title: "BBQ Island Countertops in Maitland, FL | Custom Cutouts",
    description: "Plan a stone BBQ island in Maitland around your grill model, outdoor appliances and serving space. Request a free countertop fabrication and installation estimate.",
    tip: "Use the grill manufacturer’s cutout drawing when requesting a quote. Mark the side where you set down a platter and the location of any serving window. Those details help size the usable stone on each side of the grill.",
  },
  "windermere/kitchen-countertops": {
    title: "Kitchen Countertops in Windermere, FL | Free Estimate",
    description: "Compare quartz and natural stone for your Windermere kitchen. Get a free estimate for countertop fabrication, island edges, sink cutouts and installation.",
    tip: "Ask for two island estimates, one with a finished edge and one with a waterfall end. Include the island height and indicate which end faces the room so the quote accounts for the vertical piece and matching work.",
  },
  "tampa/quartzite-countertops": {
    title: "Quartzite Countertops in Tampa, FL | Slab Selection & Fit",
    description: "Plan natural quartzite countertops in Tampa. Compare slab layouts, seam placement and delivery access for your kitchen or condo. Request a free estimate.",
    tip: "For a condo project, compare your largest island piece with the elevator opening and every turn from the loading area. Share the building’s delivery rules before approving the slab layout.",
  },
  "maitland/poolside-countertops": {
    title: "Poolside Bar Countertops in Maitland, FL | Free Estimate",
    description: "Get a custom estimate for a Maitland pool bar or serving ledge. Plan stone exposed to splash, finished edges, seating space and the pass-through window.",
    tip: "Draw the counter from the pool side. Mark the window track, the depth of the outside ledge and the edges guests will see. A split ledge can require additional edge finishing compared with a single piece.",
  },
  "winter-park/kitchen-countertops": {
    title: "Kitchen Countertops in Winter Park, FL | Custom Stone",
    description: "Explore stone kitchen countertops in Winter Park. Explore island and backsplash layouts, then request a free estimate for fabrication and installation.",
    tip: "If the same slab will run up the wall, price the backsplash separately. A photo with the outlets, hood and upper cabinets visible helps identify openings and narrow pieces before you choose a pattern.",
  },
  "windermere/bathroom-countertops": {
    title: "Bathroom Vanity Countertops in Windermere, FL",
    description: "Request a free estimate for a single or double vanity in Windermere. Compare stone finishes, sink openings, faucet holes and backsplash options.",
    tip: "Measure the cabinet and mark the drawer banks on a front-view sketch. On a double vanity, that sketch helps check whether the sink centers can line up with the mirrors while leaving room for both bowls.",
  },
  "celebration/kitchen-countertops": {
    title: "Kitchen Countertops in Celebration, FL | Free Estimate",
    description: "Updating a kitchen in Celebration? Compare quartz and natural stone against existing cabinets and get a free estimate for fabrication and installation.",
    tip: "Keep a cabinet door or paint sample next to each stone choice in morning and evening light. For an estimate that preserves the cabinets, mark which panels and trim will stay in place.",
  },
  "windermere/countertop-replacement": {
    title: "Countertop Replacement in Windermere, FL | Free Quote",
    description: "Updating your Windermere countertops and keeping the cabinets? Review island trim, sink reuse and removal costs before requesting a free estimate.",
    tip: "Photograph both ends of the island and the underside of the old top. Ask which trim pieces may need to come off during removal and whether refinishing them is included in the quote.",
  },
  "west-palm-beach/countertop-replacement": {
    title: "Countertop Replacement in West Palm Beach, FL",
    description: "Compare replacing your existing counters with converting a raised bar to one level. Request a free countertop estimate for your West Palm Beach home.",
    tip: "For a raised bar conversion, record the height and depth of both tiers. Separate the stone quote from any wall, outlet or finish work needed to create a single level.",
  },
  "daytona-beach/countertop-replacement": {
    title: "Daytona Beach Countertop Replacement | Free Estimate",
    description: "Plan countertop removal and installation in Daytona Beach, FL. Review cabinet access, sink cutouts and delivery arrangements for a free replacement quote.",
    tip: "Make a short list of access restrictions before scheduling removal. If a building requires elevator reservations, check whether removal and installation need separate appointments.",
  },
  "lakeland/countertop-replacement": {
    title: "Countertop Replacement in Lakeland, FL | Free Estimate",
    description: "Upgrading laminate to stone in Lakeland? Compare edge thickness, sink openings and backsplash changes. Get a free estimate for your countertop replacement.",
    tip: "Measure from the floor to the existing work surface and photograph the front edge from below. A built-up laminate lip can disguise the actual thickness and affect where a new top meets the tile.",
  },
  "west-palm-beach/quartzite-countertops": {
    title: "Quartzite Countertops in West Palm Beach, FL",
    description: "Choose natural quartzite for a West Palm Beach kitchen island or full-height backsplash. Review slab layout and fabrication options with a free estimate.",
    tip: "If you want a vein to continue behind the range, mark the center of the hood on the wall drawing. Ask to see the wall panel and countertop pieces together on a photo of the selected slab.",
  },
  "maitland/outdoor-kitchen-countertops": {
    title: "Outdoor Kitchen Countertops in Maitland, FL",
    description: "Plan outdoor stone countertops for a Maitland lanai or patio. Compare prep space, serving windows and appliance cutouts. Request a free installation estimate.",
    tip: "Include a side view of the serving window with your dimensions. Mark the sill and the two finished counter heights so the quote can distinguish a narrow window shelf from a full outdoor worktop.",
  },
  "windermere/countertop-installation": {
    title: "Countertop Installation in Windermere, FL | Free Quote",
    description: "Plan your Windermere countertop installation from digital measurement to final fit. Review cabinet readiness, seam locations and sink details for a free quote.",
    tip: "Before the measurement visit, confirm which cabinets and end panels are in their final position. If you selected patterned slabs, identify who will approve the cutting layout before fabrication begins.",
  },
  "groveland/poolside-countertops": {
    title: "Custom Poolside Countertops in Groveland, FL",
    description: "Plan a stone serving ledge or pool bar in Groveland. Compare seating height, exposed edges and splash exposure for a free countertop estimate.",
    tip: "Measure from the finished deck to the underside of the proposed bar at both ends. A change in deck height can make two identical stools feel very different along the same counter.",
  },
  "groveland/countertop-replacement": {
    title: "Countertop Replacement in Groveland, FL | Free Estimate",
    description: "Replace kitchen counters in Groveland while planning around existing drawers, appliances and sinks. Request a free stone fabrication and installation quote.",
    tip: "Open the highest drawer and any pullout bin before photographing the cabinet front. Mark the clearance beneath the old edge so you can compare a thicker profile with a standard one.",
  },
  "groveland/quartz-countertops": {
    title: "Quartz Countertops in Groveland, FL | Free Quote",
    description: "Price a custom quartz island, breakfast bar or kitchen counter in Groveland. Compare seating layouts, slab patterns and edge options with a free estimate.",
    tip: "Sketch the dining end with chairs pulled out. If it sits below the main island, list its dimensions separately and ask how the transition will be finished and supported.",
  },
  "casselberry/quartz-countertops": {
    title: "Quartz Countertops in Casselberry, FL | Custom Fit",
    description: "Compare quartz kitchen counters and peninsula layouts in Casselberry. Request a free quote for measurement, custom fabrication and installation.",
    tip: "Outline the proposed peninsula on the floor with removable tape. Open the dishwasher and nearby drawers, then compare the space left for walking with the room you have around a movable table.",
  },
  "oviedo/quartz-countertops": {
    title: "Quartz Countertops in Oviedo, FL | Free Estimate",
    description: "Get a free Oviedo quartz countertop estimate for your kitchen, island or coffee station. Plan counter depth, wall finishes and appliance clearance.",
    tip: "For an appliance station, measure your tallest machine with its lid fully open. Include the planned backsplash thickness when checking how far forward the machine needs to sit.",
  },
  "ocala/countertop-replacement": {
    title: "Countertop Replacement in Ocala, FL | Free Estimate",
    description: "Keeping your cooktop during an Ocala countertop replacement? Review cutouts, cabinet dimensions and removal options with a free project estimate.",
    tip: "Locate the model number on the cooktop and keep its installation drawing with your cabinet measurements. The visible rim can be wider than the opening the fabricator needs to cut.",
  },
  "davenport/kitchen-countertops": {
    title: "Kitchen Countertops in Davenport, FL | Free Quote",
    description: "Request a kitchen countertop estimate in Davenport from cabinet plans or rough measurements. Review island dimensions, sink selection and final installation.",
    tip: "If you are managing the project remotely, date each drawing and name a local contact for the template visit. Flag any cabinet changes made since the first quote.",
  },
  "ocala/quartz-countertops": {
    title: "Quartz Countertops in Ocala, FL | Custom Kitchen Islands",
    description: "Compare quartz kitchen islands with and without a prep sink. Get a free Ocala countertop estimate covering layout, edge finishing and installation.",
    tip: "Place a paper outline of the prep sink on the island plan. Check the longest uninterrupted surface left for baking or serving, then compare both layouts with the extra cutout priced separately.",
  },
  "windermere/quartz-countertops": {
    title: "Quartz Countertops in Windermere, FL | Free Quote",
    description: "Plan quartz counters for your Windermere kitchen or island. Compare colors, seam placement and edge profiles with a free fabrication and installation quote.",
    tip: "Mark the dining room entrance on the cabinet plan. For a strongly patterned quartz slab, compare where the pattern repeats on the island with what you will see along the perimeter.",
  },
  "tavares/granite-countertops": {
    title: "Granite Countertops in Tavares, FL | Free Estimate",
    description: "Compare granite slabs and breakfast bar options for your Tavares kitchen. Get a free estimate for custom cutouts, polished edges and installation.",
    tip: "Show the position of each stool and any brackets below the breakfast ledge. Ask the fabricator to review the support layout with the edge profile before you finalize the slab.",
  },
  "groveland/outdoor-kitchen-countertops": {
    title: "Outdoor Kitchen Countertops in Groveland, FL",
    description: "Plan a custom outdoor countertop for your Groveland patio. Review base heights, appliance openings and stone exposure with a free project estimate.",
    tip: "Photograph the full base from the side where the grade changes. Give separate heights for the left and right ends so the quote can account for exposed panels of different sizes.",
  },
  "winter-park/countertop-replacement": {
    title: "Countertop Replacement in Winter Park, FL | Free Quote",
    description: "Replacing counters while keeping your backsplash in Winter Park? Plan for wall gaps, sink changes and removal with a free countertop estimate.",
    tip: "Photograph the joint where the backsplash meets the old surface, especially at inside corners. Ask how the estimate would change if removal reveals a gap that needs a short stone splash.",
  },
  "longwood/countertop-replacement": {
    title: "Countertop Replacement in Longwood, FL | Free Quote",
    description: "Plan a deeper island or replacement countertops in Longwood. Review existing supports, seating space and finished edges before requesting a free quote.",
    tip: "Measure the current overhang from the cabinet face and note the extra depth you want. Include a photo from below so the installer can review whether the existing supports are suitable.",
  },
  "davenport/quartz-countertops": {
    title: "Quartz Countertops in Davenport, FL | Free Estimate",
    description: "Coordinate quartz countertops across a Davenport kitchen and bathrooms. Compare slab quantities, color matching and cutouts in a free estimate.",
    tip: "For multiple rooms, label each vanity and kitchen run on the drawing. Ask which pieces can share a slab and whether all visible surfaces can be selected from the same production lot.",
  },
  "lake-mary/poolside-countertops": {
    title: "Poolside Bar Countertops in Lake Mary, FL",
    description: "Plan a Lake Mary pool bar around coolers, serving space and seating. Request a free estimate for custom stone countertops and outdoor cutouts.",
    tip: "Mark where the cooler opens and how you will carry ice to it. Leave a landing area close to the cooler so a full tray can be set down without reaching across seated guests.",
  },
  "winter-garden/kitchen-countertops": {
    title: "Kitchen Countertops in Winter Garden, FL | Free Estimate",
    description: "Get a free quote for kitchen countertops in Winter Garden. Compare quartz and natural stone, waterfall ends, sink cutouts and usable prep space.",
    tip: "Sketch your island from above and from the seating side. If you want waterfall ends, mark both vertical drops and count how many stools will still fit between the finished panels.",
  },
};

export function estimateCopy(city: string, service: string): EstimateCopy | undefined {
  return priorityEstimateCopy(city, service) ?? byLocation[city + "/" + service];
}
