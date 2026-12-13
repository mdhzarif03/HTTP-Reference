import {notFound} from 'next/navigation';import {SECTIONS} from '@/lib/data';import {ListView} from '@/lib/ui';
export const dynamicParams=false;export const generateStaticParams=()=>Object.keys(SECTIONS).map(section=>({section}));
export function generateMetadata({params}:{params:{section:string}}){const s=SECTIONS[params.section];return{title:s?.title,description:s?.desc}}
export default function P({params}:{params:{section:string}}){const s=SECTIONS[params.section];if(!s)notFound();
return <div><h1 className="text-2xl font-bold">{s.title}</h1><p className="mb-6 text-neutral-600 dark:text-neutral-400">{s.desc}</p><ListView items={s.items} cats={[...new Set(s.items.map(i=>i.c))]}/></div>}
