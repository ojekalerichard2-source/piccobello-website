import {locales} from "@/i18n";
import {site,slugs} from "@/site";
export default function sitemap(){const paths=["","/contact",...slugs.map(s=>`/services/${s}`)];
 return paths.flatMap(p=>locales.map(l=>({url:`${site.url}/${l}${p}`,alternates:{languages:Object.fromEntries(locales.map(x=>[x,`${site.url}/${x}${p}`]))}})))}
