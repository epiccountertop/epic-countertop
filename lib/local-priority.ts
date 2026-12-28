// Priority SEO copy — first 30 existing commercial URLs. No change to release eligibility.
export type PriorityCopy = { title: string; description: string; tip: string; question: string; answer: string };
const priorityCopy: Record<string, PriorityCopy> = {
  "orlando/countertops": {
    "title": "Custom Countertops in Orlando, FL | Free Estimate",
    "description": "Compare quartz, granite and natural stone for your Orlando home. Plan measurement, custom fabrication and installation with a free project estimate.",
    "tip": "For a multi-room remodel, list the kitchen, bath and any laundry or bar counters separately. Include rough dimensions for each so we can review slab use and installation scope together.",
    "question": "What information helps me compare countertop quotes in Orlando?",
    "answer": "Use the same material, dimensions, edge details, cutouts and installation scope for each quote. Confirm whether removal or plumbing is priced separately."
  },
  "orlando/kitchen-countertops": {
    "title": "Kitchen Countertops in Orlando, FL | Free Estimate",
    "description": "Explore kitchen countertops in Orlando, including quartz, granite and quartzite. Get a free estimate for your kitchen island, cutouts and custom installation.",
    "tip": "Sketch the island and perimeter as separate runs. Mark the sink, range and any waterfall ends to compare fabrication scope before selecting a slab.",
    "question": "Can I estimate a kitchen countertop before cabinets arrive?",
    "answer": "Yes. Use cabinet drawings for a preliminary estimate; final dimensions and cutouts are confirmed when the cabinets and specifications are ready."
  },
  "orlando/countertop-installation": {
    "title": "Countertop Installation in Orlando, FL | Free Estimate",
    "description": "Plan custom countertop installation in Orlando, from measurement and fabrication to final fit. Request a free estimate for your Florida home.",
    "tip": "Before the template visit, have the installed cabinet layout, exact sink model and appliance cutout drawings available. Tell us if the project involves a building with delivery restrictions.",
    "question": "What should be ready before countertop installation?",
    "answer": "Confirm cabinet stability, approved slab layout and access arrangements with the installer. Coordinate separate plumbing or electrical work where required."
  },
  "orlando/quartz-countertops": {
    "title": "Quartz Countertops in Orlando, FL | Free Estimate",
    "description": "Compare quartz countertop patterns, finishes and kitchen island layouts in Orlando. Request a free custom fabrication and installation estimate.",
    "tip": "Compare a full-slab image against your longest countertop run. Ask how the selected quartz pattern will repeat or meet at seams.",
    "question": "How can I compare quartz colors for my kitchen?",
    "answer": "View samples with cabinet finishes under your room lighting and review full slabs when available; a small sample may not show the full pattern."
  },
  "orlando/granite-countertops": {
    "title": "Granite Countertops in Orlando, FL | Free Estimate",
    "description": "Explore natural granite countertops in Orlando. Review slab patterns, edges, sink openings and installation scope with a free estimate.",
    "tip": "Bring two photos: one of your cabinets and another of the room from its main entrance. Comparing the slab orientation from that view can help plan visible veins and seams.",
    "question": "Can a granite slab vary from the store sample?",
    "answer": "Yes. Natural stone varies; review the slab intended for the project before approving the cut layout."
  },
  "orlando/bathroom-countertops": {
    "title": "Bathroom Countertops in Orlando, FL | Free Estimate",
    "description": "Plan a custom bathroom vanity countertop in Orlando. Compare stone finishes, sink layouts and backsplash options with a free estimate.",
    "tip": "Measure the distance from the back wall to the mirror and the faucet center. Confirm clearance for handles and any wall-mounted fixtures before approving the vanity layout.",
    "question": "What affects the cost of a double vanity countertop?",
    "answer": "Dimensions, material, sink cutouts, edge profile and backsplash details all affect the estimate. Include both sink models and cabinet widths."
  },
  "clermont/countertops": {
    "title": "Custom Countertops in Clermont, FL | Free Estimate",
    "description": "Compare granite, quartz and other stone countertops for your Clermont home. Request a free estimate for measurement, fabrication and installation.",
    "tip": "For a remodeling estimate, distinguish cabinets that will stay from cabinets being replaced. Include the planned countertop depth and finished height for each section.",
    "question": "Can I keep existing cabinets when updating countertops?",
    "answer": "Often, but their condition, level and support need review. Share cabinet photos and the intended stone thickness before finalizing the scope."
  },
  "clermont/quartz-countertops": {
    "title": "Quartz Countertops in Clermont, FL | Free Estimate",
    "description": "Explore custom quartz countertops in Clermont for kitchens and bathroom vanities. Compare patterns, edges and installation with a free estimate.",
    "tip": "When choosing a light quartz for multiple rooms, compare the selected color next to each cabinet finish and request confirmation of slab quantities and production lot.",
    "question": "Can the same quartz color be used in two rooms?",
    "answer": "Yes, subject to product availability and layout. Plan both rooms together to review slabs, cutouts and the visible pattern."
  },
  "clermont/kitchen-countertops": {
    "title": "Kitchen Countertops in Clermont, FL | Free Estimate",
    "description": "Plan a custom kitchen countertop or island in Clermont. Compare quartz and natural stone, sink openings and installation costs with a free estimate.",
    "tip": "Mark where groceries land, where meals are prepared and where dishes are cleaned. Use the sketch to compare usable counter space before finalizing an island plan.",
    "question": "Should I include my kitchen island in the first estimate?",
    "answer": "Yes. Provide approximate length, depth, seating overhang and appliance or sink openings so it can be considered with the perimeter."
  },
  "clermont/countertop-installation": {
    "title": "Countertop Installation in Clermont, FL | Free Estimate",
    "description": "Get a free countertop installation estimate in Clermont. Plan the template visit, fabrication, delivery access and final fit.",
    "tip": "Make a list of the work each trade must complete before templating and installation. Share the cabinet-ready date and whether the kitchen must remain usable during the project.",
    "question": "Can countertops be installed before all cabinets are secured?",
    "answer": "Final installation depends on stable, properly supported cabinets. Coordinate cabinet completion and required trade work with the installer."
  },
  "tampa/quartz-countertops": {
    "title": "Quartz Countertops in Tampa, FL | Free Estimate",
    "description": "Get a free estimate for custom quartz countertops in Tampa. Compare kitchen islands, patterns, seams and fabrication for your project.",
    "tip": "For a condo renovation, record the loading area, service elevator and doorway dimensions. Ask how the selected quartz layout can be transported to the kitchen.",
    "question": "What can affect quartz countertop seam placement?",
    "answer": "Slab dimensions, pattern direction, cutouts, handling and access may all influence seam placement; review the proposed layout before fabrication."
  },
  "tampa/quartzite-countertops": {
    "title": "Quartzite Countertops in Tampa, FL | Free Estimate",
    "description": "Explore natural quartzite countertops in Tampa. Review full slabs, seams, finish options and installation access with a free estimate.",
    "tip": "Ask to compare the actual slabs under representative lighting. Include photos of the cabinet and backsplash finishes, plus any constraints on slab piece sizes.",
    "question": "Is quartzite the same material as engineered quartz?",
    "answer": "No. Quartzite is natural stone, while engineered quartz is manufactured. Confirm the specific material and its care instructions before selecting."
  },
  "tampa/countertops": {
    "title": "Custom Countertops in Tampa, FL | Free Estimate",
    "description": "Plan quartz, granite or quartzite countertops in Tampa. Request a free estimate for fabrication and installation with project requirements reviewed by ZIP.",
    "tip": "If you are replacing counters in a condo, ask the building about delivery reservations and permitted work hours. Include those details when comparing estimates.",
    "question": "Does a countertop estimate include all remodeling work?",
    "answer": "Ask for a written scope covering stone, fabrication and installation. Demolition, cabinet work, plumbing and backsplash work may need separate arrangements."
  },
  "miami/granite-countertops": {
    "title": "Granite Countertops in Miami, FL | Free Estimate",
    "description": "Compare granite slabs, edge profiles and custom countertop installation in Miami. Request a free estimate for your kitchen or remodel.",
    "tip": "For large islands and high-rise kitchens, show the desired slab orientation and the narrowest access point. Compare practical piece sizes before approving the natural stone pattern.",
    "question": "Can delivery access influence granite countertop design?",
    "answer": "Yes. Large or heavy pieces must fit the delivery route and be handled safely. Discuss the access plan and any practical seams before fabrication."
  },
  "miami/countertops": {
    "title": "Custom Countertops in Miami, FL | Free Estimate",
    "description": "Explore custom quartz and natural stone countertops in Miami. Plan measurement, fabrication and installation with a free project estimate.",
    "tip": "If the building has contractor or elevator reservations, share that information early. List the rooms being remodeled so the estimate can reflect the delivery and installation sequence.",
    "question": "Can I receive an estimate before selecting a material?",
    "answer": "Yes. Share rough dimensions and material preferences; final pricing depends on the chosen slab, layout, access and installation scope."
  },
  "miami/marble-countertops": {
    "title": "Marble Countertops in Miami, FL | Free Estimate",
    "description": "Plan natural marble countertops for your Miami bathroom, kitchen or statement island. Review finishes, slab characteristics and care with a free estimate.",
    "tip": "Compare honed and polished samples with the light in your room. Tell us where acidic products or frequent food preparation may come into contact with the surface.",
    "question": "What should I know about marble in a busy kitchen?",
    "answer": "Marble can etch from acidic substances and may stain. Discuss your care preferences, finish and the specific stone before making a selection."
  },
  "jacksonville/granite-countertops": {
    "title": "Granite Countertops in Jacksonville, FL | Free Estimate",
    "description": "Explore natural granite countertops in Jacksonville, Florida. Compare slab layouts, sinks and installation scope with a free custom estimate.",
    "tip": "For a phased renovation, identify which rooms are ready now and which will be measured later. Ask how to coordinate slab selection if countertops need a consistent appearance.",
    "question": "Can I choose granite slabs for a project installed in phases?",
    "answer": "Discuss timing and availability first. Selecting coordinated slabs early can help, but storage, fabrication and installation requirements need confirmation."
  },
  "jacksonville/quartz-countertops": {
    "title": "Quartz Countertops in Jacksonville, FL | Free Estimate",
    "description": "Compare custom quartz countertops for your Jacksonville kitchen, island or bathroom. Request a free measurement, fabrication and installation estimate.",
    "tip": "List the exact quartz color if you know it, then mark the largest continuous run and any full-height backsplash so slab requirements can be reviewed together.",
    "question": "Can quartz be used for a matching backsplash?",
    "answer": "Often, depending on the chosen product and installation conditions. Include wall dimensions, outlet locations and relevant manufacturer guidance."
  },
  "winter-garden/countertops": {
    "title": "Custom Countertops in Winter Garden, FL | Free Estimate",
    "description": "Compare custom quartz and stone countertops in Winter Garden. Request a free estimate for kitchens, baths and countertop replacement.",
    "tip": "For a home refresh, separate the surfaces that need replacing from any new island or vanity. Photograph existing cabinet and wall transitions to keep the scope clear.",
    "question": "How do I start a countertop estimate in Winter Garden?",
    "answer": "Share your project ZIP code, approximate dimensions, preferred materials and photos. We can review availability and measurement requirements for the address."
  },
  "winter-garden/kitchen-countertops": {
    "title": "Kitchen Countertops in Winter Garden, FL | Free Estimate",
    "description": "Compare custom kitchen countertops in Winter Garden, from quartz islands to natural stone perimeter counters. Request a free fabrication and installation quote.",
    "tip": "Sketch the island from above and from the seating side. Mark waterfall panels, stool positions and appliance openings before comparing fabrication costs.",
    "question": "Should waterfall panels be included in the estimate?",
    "answer": "Yes. Provide the panel dimensions and desired finished edges separately from the horizontal island so the matching and fabrication scope can be reviewed."
  },
  "winter-garden/outdoor-kitchen-countertops": {
    "title": "Outdoor Kitchen Countertops in Winter Garden, FL | Free Estimate",
    "description": "Plan custom stone countertops for a Winter Garden lanai or outdoor kitchen. Request a free estimate for grill cutouts, serving areas and installation.",
    "tip": "Show the roof overhang and the surfaces exposed to afternoon sun or rain. Include the grill, sink and refrigerator cutout drawings if available.",
    "question": "Is a covered lanai enough to make any countertop material suitable outdoors?",
    "answer": "No. Exposure and manufacturer-specific outdoor suitability still matter. Ask about the exact slab, finish and care requirements."
  },
  "kissimmee/countertops": {
    "title": "Custom Countertops in Kissimmee, FL | Free Estimate",
    "description": "Compare quartz, granite and natural stone countertops in Kissimmee. Request a free quote for your kitchen, bathroom or replacement project.",
    "tip": "For a home with several bathrooms, label each vanity with the cabinet width and sink type. That makes it easier to compare material use and schedule measurement.",
    "question": "Can I include several rooms in one estimate?",
    "answer": "Yes. Include each room's rough sizes, sink models and preferred material; we can review the combined scope and confirm service availability."
  },
  "kissimmee/granite-countertops": {
    "title": "Granite Countertops in Kissimmee, FL | Free Estimate",
    "description": "Plan custom granite countertops in Kissimmee, FL. Compare slab patterns, edges, sink openings and installation requirements with a free estimate.",
    "tip": "Photograph the cabinets from the main doorway and mark the longest visible counter. Ask to review the natural granite pattern before approving the cuts.",
    "question": "How is granite countertop pricing determined?",
    "answer": "Material selection, usable slab size, fabricated edges, cutouts, dimensions and installation scope affect the quote; a site-specific estimate is more meaningful than a generic price."
  },
  "kissimmee/quartz-countertops": {
    "title": "Quartz Countertops in Kissimmee, FL | Free Estimate",
    "description": "Get a free quartz countertop estimate in Kissimmee. Plan kitchen islands, vanity tops and custom cutouts with fabrication and installation.",
    "tip": "For a refresh between occupancy periods, share the room access window and which appliances must be reused. Review the timing only after the cabinet and material choices are confirmed.",
    "question": "Can quartz be matched across several vanity tops?",
    "answer": "Often, subject to availability and slab layout. Provide all vanity sizes and sink details so the visible pattern and required pieces can be reviewed together."
  },
  "windermere/countertops": {
    "title": "Custom Countertops in Windermere, FL | Free Estimate",
    "description": "Compare quartz, granite, marble and quartzite countertops in Windermere, FL. Get a free estimate for your kitchen, bath or outdoor project.",
    "tip": "Start with the rooms you want to upgrade: kitchen, bathroom or outdoor entertaining area. For an open-plan kitchen, compare island edges and slab direction from the main living area; for an outdoor counter, confirm the exact material is suitable for sun and rain.",
    "question": "What determines the cost of custom countertops in Windermere?",
    "answer": "Compare material, usable slab area, dimensions, edge profiles, sink and appliance cutouts, fabrication and installation. Note whether old counters need removal or whether cabinet or plumbing work is separate. You can start with approximate dimensions and your ZIP code."
  },
  "maitland/countertop-replacement": {
    "title": "Countertop Replacement in Maitland, FL | Free Estimate",
    "description": "Replace kitchen or bathroom countertops in Maitland, FL. Compare quartz, granite and natural stone, removal and custom installation. Get a free estimate.",
    "tip": "Updating a kitchen or vanity without replacing the cabinets? Start with the cabinet condition, current countertop depth and the sink and backsplash you want to keep. Compare stone selection, removal, disposal and installation as separate items rather than comparing only a square-foot price.",
    "question": "Can I replace my countertops without replacing the cabinets in Maitland?",
    "answer": "Often, if the cabinets are stable, level and suitable for the new surface. Mention any existing damage, sink changes and backsplash transitions when requesting your estimate. Final support, fit and cutouts must be confirmed before fabrication."
  },
  "maitland/quartz-countertops": {
    "title": "Quartz Countertops in Maitland, FL | Free Estimate",
    "description": "Compare custom quartz countertops in Maitland for your kitchen, pantry or island. Request a free fabrication and installation estimate.",
    "tip": "Pricing a kitchen and pantry together? Sketch the two runs on one page; mark which edges face the dining room so the fabricator can plan the pattern across the opening.",
    "question": "What should I include for a quartz pantry counter?",
    "answer": "Provide its dimensions, intended appliance use, edge and backsplash details, plus the kitchen layout if both areas will share a material."
  },
  "sanford/countertops": {
    "title": "Custom Countertops in Sanford, FL | Free Estimate",
    "description": "Compare quartz, granite and stone countertops in Sanford, Florida. Plan measurement, fabrication and installation with a free estimate.",
    "tip": "If adding a serving counter or small bar, draw its depth and note any clearance for a refrigerator door. Include it with the kitchen dimensions to review the overall project.",
    "question": "Can I include a small bar top with my kitchen project?",
    "answer": "Yes. Provide the bar dimensions, cutouts and edge requirements. The available slab and layout determine how the pieces can be fabricated."
  },
  "fort-myers/granite-countertops": {
    "title": "Granite Countertops in Fort Myers, FL | Free Estimate",
    "description": "Compare natural granite countertops in Fort Myers. Review slab selection, seam placement, removal scope and installation with a free project quote.",
    "tip": "If keeping existing tile, photograph the old counter-to-backsplash junction and both ends of the current countertop. The exposed wall condition after removal may affect the final fit.",
    "question": "Do I need to replace the backsplash when replacing granite?",
    "answer": "Not always. Tile condition, adhesive, countertop height and wall gaps need review before deciding whether existing finishes can stay."
  },
  "melbourne/countertop-replacement": {
    "title": "Countertop Replacement in Melbourne, FL | Free Estimate",
    "description": "Plan countertop replacement in Melbourne, Florida. Compare quartz or natural stone, cabinet reuse, removal and custom installation with a free quote.",
    "tip": "Measure the old counter depth and note any appliances that overlap the front edge. Photograph the sink mount and backsplash line to identify possible transition work.",
    "question": "Can I replace laminate with a stone countertop?",
    "answer": "Often, if the cabinets and supports are suitable. Discuss the stone thickness, overhang, sink and cabinet condition before finalizing the scope."
  }
  "lake-mary/outdoor-kitchen-countertops": {
    "title": "Outdoor Kitchen Countertops in Lake Mary, FL | Free Estimate",
    "description": "Plan custom stone countertops for your Lake Mary outdoor kitchen, lanai or BBQ island. Compare weather exposure, grill cutouts and installation. Free estimate.",
    "tip": "Planning a covered lanai or outdoor kitchen in Lake Mary? Mark the sections exposed to direct sun, wind-driven rain and grill heat. Keep food prep, guest seating and hot serving dishes separate when deciding the island layout and slab selection.",
    "question": "Which countertop material should I consider for an outdoor kitchen in Lake Mary?",
    "answer": "Consider natural stones such as suitable granite or quartzite, then verify the exact slab, finish and care guidance with the supplier. Not every engineered stone or finish is suitable for outdoor exposure. Share your project ZIP, layout and grill specifications if known."
  },
  "lake-mary/countertop-replacement": {
    "title": "Countertop Replacement in Lake Mary, FL | Free Estimate",
    "description": "Upgrade kitchen or bathroom countertops in Lake Mary, FL. Compare quartz, granite, marble and quartzite, removal and installation. Get a free estimate.",
    "tip": "If you are replacing existing counters in Lake Mary, note where the old joints meet, what cabinets will stay and whether the new sink, cooktop or backsplash changes the footprint. Ask how removal, wall transitions and fabrication are included in your quote.",
    "question": "How can I compare countertop replacement estimates in Lake Mary?",
    "answer": "Use the same approximate dimensions, material and edge choices in each request. Check whether sink cutouts, backsplash, removal, disposal and installation are included. A final estimate depends on the selected slab and site conditions."
  },
  "lake-mary/granite-countertops": {
    "title": "Granite Countertops in Lake Mary, FL | Free Estimate",
    "description": "Compare natural granite countertops in Lake Mary, FL. Plan kitchen islands, sink openings, slab patterns and custom installation with a free estimate.",
    "tip": "For a Lake Mary kitchen with a workstation sink, consider the ledge, faucet position and the natural granite pattern around the opening. If an island and perimeter use the same stone, review how the pieces will meet at seams.",
    "question": "Can I choose the granite pattern before countertop fabrication?",
    "answer": "Ask to review the actual slab intended for your project. Natural granite varies, so the cut layout, finished edges and sink openings may influence which parts of the stone are visible. Discuss sealing and routine care for that specific stone."
  },
};

export function priorityEstimateCopy(city: string, service: string): PriorityCopy | undefined {
  return priorityCopy[city + "/" + service];
}
