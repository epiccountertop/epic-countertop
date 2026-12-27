import Link from "next/link";
import { Arrow } from "./brand";
const materials = [
  {name:"Quartz",slug:"quartz",best:"Busy indoor kitchens and baths",heat:"Use trivets; heat can damage resin.",care:"Generally low maintenance; follow product guidance.",stain:"Nonporous; clean spills promptly.",outdoor:"Only products rated for exterior use."},
  {name:"Granite",slug:"granite",best:"Natural patterns and hard-working surfaces",heat:"Good resistance; use trivets.",care:"Clean with stone-safe products; seal as needed.",stain:"Varies by slab and sealer.",outdoor:"Often suitable; confirm selected slab."},
  {name:"Marble",slug:"marble",best:"Classic veining and a softer, evolving finish",heat:"Use trivets and avoid thermal shock.",care:"Regular care; avoid acidic cleaners.",stain:"Can stain and etch from acids.",outdoor:"Usually not the first choice."},
  {name:"Quartzite",slug:"quartzite",best:"Natural movement for statement islands",heat:"Generally good; use trivets.",care:"Stone-safe cleaner; seal as needed.",stain:"Varies; verify stone and finish.",outdoor:"Many slabs suit outdoor use; confirm first."},
];
export function MaterialComparison() {
  return <section className="division epic-v5-compare" aria-labelledby="material-comparison">
    <h2 id="material-comparison">Find the right stone for your home.</h2>
    <p>Compare the four materials before you choose a slab. Consider daily care, sun exposure and the look you want to live with.</p>
    <div className="epic-v5-material-grid">{materials.map(m=><article key={m.slug}><h3>{m.name}</h3><p className="epic-v5-best">{m.best}</p><dl>{[["Heat",m.heat],["Care",m.care],["Stains & etching",m.stain],["Outdoor use",m.outdoor]].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl><Link href={"/services/"+m.slug+"-countertops"}>Explore {m.name} <Arrow /></Link></article>)}</div>
    <p className="micro">Actual performance varies with the selected stone, product, finish, installation and care.</p>
  </section>;
}
const details=[
 {image:"quartzite-detail",w:1000,h:750,alt:"Close view of cream and gold veining across a polished stone edge",title:"Veining & edge detail",body:"Look at the full slab and how its pattern will meet at edges and seams."},
 {image:"kitchen-granite",w:1000,h:563,alt:"Dark textured stone countertop and matching backsplash in a warm wood kitchen",title:"Dark stone & texture",body:"Compare honed, leathered or polished finishes in your own room lighting."},
 {image:"bath-marble",w:1000,h:667,alt:"Light veined stone vanity with brass fixtures",title:"Vanity & sink layout",body:"Plan the bowl, faucet placement and usable space around the sink."},
 {image:"kitchen-light",w:1000,h:563,alt:"Bright kitchen with a light stone island",title:"Island edges & overhang",body:"Review seating, edge profile and support before fabrication."},
];
export function StoneDetailGallery(){
 return <section className="division epic-v5-details" aria-labelledby="stone-details">
   <h2 id="stone-details">The details make the difference.</h2>
   <p>Explore finishes, patterns and edge ideas, from a simple eased edge to a waterfall island.</p>
   <div className="epic-v5-details-grid">{details.map(d=><figure key={d.image}><img src={"/images/v5-"+d.image+".webp"} width={d.w} height={d.h} loading="lazy" alt={d.alt}/><figcaption><h3>{d.title}</h3><p>{d.body}</p></figcaption></figure>)}</div>
   <p className="micro">Design examples · Created with Grok. Actual slab appearance varies.</p>
   <div className="epic-v5-edges"><h3>Choose an edge profile</h3><div><span><strong>Eased</strong> Clean, subtle corner.</span><span><strong>Beveled</strong> Angled edge detail.</span><span><strong>Bullnose</strong> Rounded profile.</span><span><strong>Waterfall</strong> Stone extends down the island end.</span></div></div>
   <Link className="cta" href="/free-estimate">Plan My Countertop <Arrow /></Link>
 </section>;
}
