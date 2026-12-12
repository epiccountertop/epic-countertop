export function guideImage(slug:string){
 if(slug==="poolside-countertops")return "epic-pool-1280";
 if(slug==="bbq-island-countertops")return "epic-grill-1280";
 if(slug.includes("outdoor"))return "project-outdoor";
 if(slug.includes("bathroom"))return "project-bathroom";
 for(const stone of ["granite","quartz","marble","quartzite"])if(slug.startsWith(stone+"-"))return stone;
 return "epic-island-1440";
}
