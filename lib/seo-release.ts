import { seoInventory, type SeoCandidate } from "./seo-engine";
import { pilotContent } from "./seo-pilot";
// Only add exact versions after owner approval and authenticated review verification.
// Removing an entry withdraws indexing eligibility at the next deployment.
export const releaseManifest: Readonly<Record<string,string>> = {};
export function isReleased(p:SeoCandidate):boolean {
 const content=pilotContent[p.city+"/"+p.service];
 return p.status==="draft" && !!content && releaseManifest[p.path]===JSON.stringify(content);
}
export function releasedPaths(){return seoInventory().filter(isReleased).map(p=>p.path)}
