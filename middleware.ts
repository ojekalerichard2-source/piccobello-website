import {NextRequest,NextResponse} from "next/server";
import {locales,Locale} from "./i18n";
export function middleware(r:NextRequest){
 const saved=r.cookies.get("lang")?.value;
 const wanted=[saved,...(r.headers.get("accept-language")??"").split(",").map(x=>x.slice(0,2))];
 const l=wanted.find(x=>locales.includes(x as Locale))??"de";
 return NextResponse.redirect(new URL(`/${l}`,r.url));
}
export const config={matcher:"/"};
