import Link from 'next/link';import {notFound} from 'next/navigation';import {SECTIONS,ALL} from '@/lib/data';import {Code} from '@/lib/ui';import {FavButton,Track} from '@/lib/shell';
export const dynamicParams=false;
export const generateStaticParams=()=>Object.entries(SECTIONS).flatMap(([section,s])=>s.items.map(i=>({section,slug:i.s})));
const find=(a:string,b:string)=>SECTIONS[a]?.items.find(i=>i.s===b);
export function generateMetadata({params}:{params:{section:string;slug:string}}){const i=find(params.section,params.slug);return{title:i?.t,description:i?.d}}
export default function P({params}:{params:{section:string;slug:string}}){const i=find(params.section,params.slug);if(!i)notFound();
return <article className="max-w-3xl"><p className="text-sm"><Link className="underline" href={'/'+params.section}>{SECTIONS[params.section].title}</Link></p>
<div className="mt-1 flex flex-wrap items-center gap-2"><h1 className="text-2xl font-bold">{i.t}</h1><span className="tag">{i.c}</span><FavButton href={i.href}/></div><Track href={i.href}/><p className="mt-3">{i.d}</p>
<table className="mt-5 w-full text-sm"><tbody>{i.p.map(([k,v])=><tr key={k} className="border-b border-neutral-200 dark:border-neutral-800 align-top"><th className="w-40 py-2 pr-3 text-left">{k}</th><td className={k==='Syntax'||k==='Example'?'font-mono':''}>{v}</td></tr>)}<tr><th className="py-2 text-left">Specification</th><td>{i.spec}</td></tr></tbody></table>
{i.ex&&<><h2 className="mt-6 font-semibold">Example</h2><Code text={i.ex}/></>}
{i.rel.length>0&&<><h2 className="mt-6 font-semibold">Related</h2><div className="mt-2 flex flex-wrap gap-2">{i.rel.map(r=>{const x=ALL.find(a=>a.href===r);return x&&<Link key={r} className="tag" href={r}>{x.t}</Link>})}</div></>}</article>}
