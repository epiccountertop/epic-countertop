import Link from "next/link";
import { Editorial, Faq } from "./editorial";
import Estimate from "../app/estimate";
import { jsonLd, siteUrl } from "../lib/seo";
import { releasedPaths } from "../lib/seo-release";
import { areas, areaServices } from "../lib/areas";

type Hub = {name:string; zip:string; intro:string; description:string; heading:string; detail:string; outdoor:string; check:string; faq:{q:string;a:string}[]; services:string[][]};
const hubs: Record<string,Hub> = {
  "maitland": {
    "name": "Maitland",
    "zip": "32751",
    "intro": "Planning new countertops in Maitland? Start with the space you have, the stone you like and the features you want to keep. EPIC Countertop helps homeowners plan custom kitchen, bathroom and outdoor surfaces, with a free estimate based on your project ZIP code.",
    "description": "Explore custom kitchen, bathroom and outdoor countertops in Maitland, FL. Compare quartz, granite, quartzite and marble. Request a free project estimate.",
    "heading": "Refresh your kitchen without starting from scratch",
    "detail": "If you plan to keep your cabinets, start by checking their condition, the existing backsplash and the sink opening. A new surface can change the finished height or reveal old tile edges. Compare the cost of keeping the layout with adding a peninsula or moving the sink, and clarify any separate trade work before approving the scope.",
    "outdoor": "For a covered patio or a serving window, plan the indoor and outdoor ledges separately. Confirm the finished heights, sill clearance and exposure to sun and rain before choosing an outdoor-rated stone.",
    "check": "For a preliminary estimate, have your ZIP code, approximate counter lengths, sink preferences and the items you plan to keep. Photos and drawings are optional; final dimensions are confirmed before fabrication.",
    "faq": [
      {
        "q": "Can I replace countertops without replacing my cabinets?",
        "a": "Often, if the cabinets are stable, level and properly supported. The countertop and backsplash transitions should be reviewed before removal."
      },
      {
        "q": "Can I ask for a quote before choosing the material?",
        "a": "Yes. Start with rough measurements and the look you want. We can discuss material options and confirm availability by ZIP before a final quote."
      }
    ],
    "services": [
      [
        "countertop-replacement",
        "Countertop replacement in Maitland"
      ],
      [
        "quartz-countertops",
        "Quartz countertops in Maitland"
      ],
      [
        "outdoor-kitchen-countertops",
        "Outdoor kitchen countertops in Maitland"
      ],
      [
        "bbq-island-countertops",
        "BBQ island countertops in Maitland"
      ],
      [
        "poolside-countertops",
        "Poolside countertops in Maitland"
      ]
    ]
  },
  "windermere": {
    "name": "Windermere",
    "zip": "34786",
    "intro": "Make your Windermere kitchen, vanity or outdoor entertaining area feel complete with stone countertops planned around your home. Compare quartz, granite, quartzite and marble, then request a free estimate for your layout.",
    "description": "Plan custom countertops in Windermere, FL: quartz, granite, quartzite and marble for kitchens, vanities and outdoor spaces. Request a free estimate.",
    "heading": "Plan a statement island with the whole room in mind",
    "detail": "A long island is often visible from the living and dining rooms. Identify its main viewing angle before choosing a slab: a bold pattern, waterfall end or seam can look different from that angle. Compare a finished-edge island with a waterfall design, allowing for the additional stone and fabrication. Discuss seating overhang and support with the installer.",
    "outdoor": "If your kitchen opens to a lanai, consider the view from the indoor seating area before adding a raised serving ledge. Mark the roofline, splash exposure and appliance cutouts. Ask whether the exact slab and finish are suitable for the conditions.",
    "check": "Share your project ZIP, rough island and perimeter sizes, desired edge, sink model if known, and any vanity or outdoor work. Photos are optional. A preliminary estimate is not a final measurement.",
    "faq": [
      {
        "q": "Can I choose the seam location for a large island?",
        "a": "You can discuss preferred locations. The slab dimensions, vein direction, cutouts, support and delivery access determine which options are practical."
      },
      {
        "q": "Does a waterfall end affect the estimate?",
        "a": "Yes. A vertical panel uses additional stone and requires fabrication and fitting. Include the intended height and which end or ends will be visible."
      }
    ],
    "services": [
      [
        "kitchen-countertops",
        "Kitchen countertops in Windermere"
      ],
      [
        "bathroom-countertops",
        "Bathroom countertops in Windermere"
      ],
      [
        "countertop-replacement",
        "Countertop replacement in Windermere"
      ],
      [
        "countertop-installation",
        "Countertop installation in Windermere"
      ],
      [
        "quartz-countertops",
        "Quartz countertops in Windermere"
      ],
      [
        "marble-countertops",
        "Marble countertops in Windermere"
      ],
      [
        "outdoor-kitchen-countertops",
        "Outdoor kitchen countertops in Windermere"
      ],
      [
        "bbq-island-countertops",
        "BBQ island countertops in Windermere"
      ],
      [
        "poolside-countertops",
        "Poolside countertops in Windermere"
      ]
    ]
  },
  "lake-mary": {
    "name": "Lake Mary",
    "zip": "32746",
    "intro": "Whether you are updating a Lake Mary kitchen, replacing an older vanity or creating an outdoor bar, compare stone options with the way your family uses the space. Request a free EPIC Countertop estimate and confirm service availability with your ZIP code.",
    "description": "Compare custom countertops in Lake Mary, FL, for kitchen islands, bathroom vanities and outdoor living. Explore four materials and request a free estimate.",
    "heading": "Choose a work surface for everyday cooking",
    "detail": "Plan your main preparation area, sink, cooking zone and island seating before selecting stone. A workstation sink needs room for its accessories, faucet and the cabinet below. If you are replacing the old countertop with the same layout, note existing seams, backsplash edges and appliances that will remain. Set aside a usable landing area beside the sink and range.",
    "outdoor": "For an entertaining island, reserve a continuous serving area beside the cooking zone. Keep ice and drink storage accessible without blocking guests, and coordinate grill and griddle openings using the appliance specifications.",
    "check": "Start with your ZIP, the countertop runs, sink type, preferred material and whether the cabinets will stay. You can request an estimate without photos or exact measurements; we confirm the detailed scope later.",
    "faq": [
      {
        "q": "What affects the cost of a kitchen countertop replacement?",
        "a": "Material, dimensions, finished edges, cutouts, access, installation and any removal or disposal scope affect the quote. Ask which items are included."
      },
      {
        "q": "Is granite the same as quartzite?",
        "a": "No. Both are natural stones, but they have different mineral composition and appearances. Review the actual slab, finish and care requirements before choosing."
      }
    ],
    "services": [
      [
        "granite-countertops",
        "Granite countertops in Lake Mary"
      ],
      [
        "countertop-replacement",
        "Countertop replacement in Lake Mary"
      ],
      [
        "outdoor-kitchen-countertops",
        "Outdoor kitchen countertops in Lake Mary"
      ],
      [
        "bbq-island-countertops",
        "BBQ island countertops in Lake Mary"
      ],
      [
        "poolside-countertops",
        "Poolside countertops in Lake Mary"
      ]
    ]
  }
};
export function cityHub(city:string, service:string): Hub | undefined {
  return service === "countertops" && Object.prototype.hasOwnProperty.call(hubs, city) ? hubs[city] : undefined;
}
export function CityHub({city,hub}:{city:string;hub:Hub}) {
  const path = "/florida/" + city + "/countertops";
  const title = "Custom Countertops in " + hub.name + ", FL";
  const published = new Set([...releasedPaths(), ...areas.flatMap(a => areaServices(a).map(s => "/florida/" + a.slug + "/" + s))]);
  const links = hub.services.filter(([slug]) => published.has("/florida/" + city + "/" + slug));
  return <Editorial title={title} cityIntro={hub.intro} path={path} parents={[{label:"Service areas",path:"/service-areas"}]}>
    <h2>{hub.heading}</h2><p>{hub.detail}</p>
    <h2>Compare countertop materials</h2>
    <ul>
      <li><Link href="/services/quartz-countertops">Quartz</Link> — engineered patterns and low routine maintenance for indoor kitchens and vanities. Follow the specific manufacturer's heat and care instructions.</li>
      <li><Link href="/services/granite-countertops">Granite</Link> — natural mineral variation; review the slab and its sealing needs before selection.</li>
      <li><Link href="/services/quartzite-countertops">Quartzite</Link> — natural veining for statement surfaces; confirm stone identification and care instructions.</li>
      <li><Link href="/services/marble-countertops">Marble</Link> — classic veining, with etching and staining considerations for everyday use.</li>
    </ul>
    <h2>Kitchen, bathroom and outdoor countertops</h2>
    <p><Link href="/services/kitchen-countertops">Kitchen countertops</Link> can be planned around your perimeter, island and sink. <Link href="/services/bathroom-countertops">Bathroom vanity tops</Link> need the cabinet depth, faucet layout and sink model considered together.</p>
    <p>{hub.outdoor} <Link href="/services/outdoor-kitchens">Explore outdoor kitchen countertops.</Link></p>
    <h2>What to include in your free estimate</h2><p>{hub.check}</p>
    <p>Project ZIP example: {hub.zip}. Enter the ZIP for the actual installation address so our team can confirm coverage.</p>
    <p>We review the project scope, coordinate measurement and discuss fabrication and installation. Material availability, final measurements, cutouts, access and any separate removal or plumbing work can affect the quote.</p>
    <Faq items={hub.faq} />
    <h2>Explore more countertop services in {hub.name}</h2>
    <p className="links">{links.map(([slug,label]) => <Link key={slug} href={"/florida/"+city+"/"+slug}>{label}</Link>)}<Link href="/service-areas">All Florida service areas</Link></p>
    <Estimate city={hub.name} />
    {jsonLd({"@context":"https://schema.org","@type":"Service",name:title,description:hub.description,url:siteUrl()+path,serviceType:"Custom countertop templating, fabrication and installation",areaServed:{"@type":"Place",name:hub.name+", Florida"},provider:{"@type":"Organization",name:"EPIC Countertop",url:siteUrl()}})}
  </Editorial>;
}
