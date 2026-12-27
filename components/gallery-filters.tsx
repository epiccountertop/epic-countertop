"use client";
import { useState } from "react";
import Link from "next/link";
const categories = ["All", "Kitchens", "Bathrooms", "Outdoor", "Other"] as const;
type Category = typeof categories[number];
const pictures: { image: string; category: Exclude<Category,"All">; label: string; alt: string; href: string }[] = [
  {image:"visual3-kitchen-classic", category:"Kitchens", label:"Bright and classic", alt:"White cabinetry and bright stone kitchen countertops", href:"/services/kitchen-countertops"},
  {image:"visual3-dark-stone", category:"Kitchens", label:"Rich and dramatic", alt:"Polished dark kitchen countertop with white cabinetry", href:"/services/granite-countertops"},
  {image:"visual3-warm-stone", category:"Kitchens", label:"Warm and natural", alt:"Cream-toned stone island with gentle golden veining", href:"/services/quartzite-countertops"},
  {image:"visual3-bathroom-alt", category:"Bathrooms", label:"Relaxed and refined", alt:"Double bathroom vanity with light stone countertop and warm cabinetry", href:"/services/bathroom-countertops"},
  {image:"visual3-outdoor-alt", category:"Outdoor", label:"Outdoor entertaining", alt:"Covered patio with a stone counter and built-in grill", href:"/services/outdoor-kitchens"},
  {image:"visual3-other", category:"Other", label:"Custom counters and bars", alt:"Wood cabinets with a light stone counter and sink", href:"/free-estimate?project=Other%20project"},
];
export default function GalleryFilters() {
  const [filter, setFilter] = useState<Category>("All");
  return <>
    <div className="epic-v4-filters" role="group" aria-label="Filter countertop inspiration">
      {categories.map(category => <button type="button" key={category} aria-pressed={filter===category} onClick={()=>setFilter(category)}>{category}</button>)}
    </div>
    <div className="epic-visual3-grid epic-v4-gallery">
      {pictures.filter(p=>filter==="All" || p.category===filter).map(p=><figure key={p.image}>
        <Link href={p.href}><img src={"/images/"+p.image+".webp"} width="896" height="1152" loading="lazy" alt={p.alt} /><figcaption>{p.label} <span aria-hidden="true">→</span></figcaption></Link>
      </figure>)}
    </div>
  </>;
}
