import {notFound} from 'next/navigation';import Link from 'next/link';import {TOOLS} from '@/lib/data';import {Tool} from '@/lib/ui';
export const dynamicParams=false;export const generateStaticParams=()=>TOOLS.map(t=>({tool:t.s}));
export function generateMetadata({params}:{params:{tool:string}}){const t=TOOLS.find(x=>x.s===params.tool);return{title:t?.t,description:t?.d}}
export default function P({params}:{params:{tool:string}}){const t=TOOLS.find(x=>x.s===params.tool);if(!t)notFound();
return <div className="max-w-3xl"><nav className="mb-4 flex flex-wrap gap-2">{TOOLS.map(x=><Link key={x.s} href={'/tools/'+x.s} className={'tag '+(x.s===t.s?'font-bold':'')}>{x.t}</Link>)}</nav><h1 className="text-2xl font-bold">{t.t}</h1><p className="mb-4 text-neutral-600 dark:text-neutral-400">{t.d} Runs entirely in your browser.</p><Tool id={t.s}/></div>}
