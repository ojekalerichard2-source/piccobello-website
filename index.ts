import de from "./de";import en from "./en";import ar from "./ar";
export const dicts={de,en,ar};
export type Locale=keyof typeof dicts;
export const locales=Object.keys(dicts) as Locale[];
export const names:Record<Locale,string>={de:"Deutsch",en:"English",ar:"العربية"};
export const rtl:Locale[]=["ar"];
export const get=(l:string)=>dicts[l as Locale]??de;
