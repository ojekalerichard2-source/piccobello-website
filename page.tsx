import Link from "next/link";
import {get} from "@/i18n";
import {site,slugs} from "@/site";
export default async function H({params}:{params:Promise<{locale:string}>}){
 const{locale}=await params,t=get(locale);
 return <><section className="bg-[#07518A] text-white border-b-8 border-[#58AD32]"><div className="wrap !py-20"><h1 className="max-w-3xl">{t.h1}</h1><p className="my-6 max-w-xl text-lg">{t.intro}</p>
  <div className="flex flex-wrap gap-3"><Link href={`/${locale}/contact`} className="btn !bg-white !text-[#07518A]">{t.quote}</Link><a href={`tel:${site.tel}`} className="btn border border-white">{t.call}</a></div></div></section>
 <section id="services" className="wrap"><h2>{t.services}</h2><ul className="grid gap-x-10 md:grid-cols-2">{t.s.map(([n,d],i)=><li key={n} className="border-t py-4"><Link href={`/${locale}/services/${slugs[i]}`}><strong className="text-lg">{n}</strong><br/>{d}</Link></li>)}</ul></section>
 <section className="wrap grid gap-10 md:grid-cols-2"><div><h2>{t.why}</h2><ul className="space-y-2">{t.whyList.map(x=><li key={x}>{x}</li>)}</ul></div><div><h2>{t.process}</h2><ol className="list-decimal ps-5 space-y-2">{t.steps.map(x=><li key={x}>{x}</li>)}</ol></div></section></>}
