'use client';
import Link from 'next/link';import dynamic from 'next/dynamic';import {usePathname,useRouter} from 'next/navigation';
import {useEffect,useState,ReactNode} from 'react';
import {Search,Sun,Moon,Menu,Star,History,Home,ChevronRight,ChevronDown} from 'lucide-react';
import {ICONS} from './icons';
const SearchModal=dynamic(()=>import('./search'),{ssr:false});
export type Nav={k:string;title:string;items:[string,string][]}[];
function useStore(key:string):[string[],(f:(a:string[])=>string[])=>void]{const[v,s]=useState<string[]>([]);
const load=()=>{try{s(JSON.parse(localStorage.getItem(key)||'[]'))}catch{}};
useEffect(()=>{load();addEventListener('store:'+key,load);return()=>removeEventListener('store:'+key,load)},[]);
return[v,f=>{try{localStorage.setItem(key,JSON.stringify(f(JSON.parse(localStorage.getItem(key)||'[]'))));dispatchEvent(new Event('store:'+key))}catch{}}]}
export function FavButton({href}:{href:string}){const[f,set]=useStore('favs');const on=f.includes(href);
return <button className="btn flex items-center gap-1" aria-pressed={on} aria-label={on?'Remove from favorites':'Add to favorites'} onClick={()=>set(a=>on?a.filter(x=>x!==href):[href,...a])}><Star size={14} fill={on?'currentColor':'none'}/>{on?'Saved':'Save'}</button>}
export function Track({href}:{href:string}){const[,set]=useStore('viewed');useEffect(()=>{set(a=>[href,...a.filter(x=>x!==href)].slice(0,8))},[href]);return null}
export function SearchButton(){return <button className="btn flex items-center gap-2" onClick={()=>dispatchEvent(new KeyboardEvent('keydown',{key:'k',ctrlKey:true}))}><Search size={14}/>Open search</button>}
export function Shell({nav,children}:{nav:Nav;children:ReactNode}){const path=usePathname();const r=useRouter();
const[open,setOpen]=useState(false);const[drawer,setDrawer]=useState(false);const[dark,setDark]=useState(false);const[fq,setFq]=useState('');const[exp,setExp]=useState<string[]>([]);
const[favs]=useStore('favs');const[rec]=useStore('viewed');const sec=path.split('/')[1];
const title=new Map(nav.flatMap(s=>s.items.map(([t,h])=>[h,t] as [string,string])));
useEffect(()=>{setDark(document.documentElement.classList.contains('dark'));try{setExp(JSON.parse(localStorage.getItem('exp')||'[]'))}catch{}
if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{});const id=setTimeout(()=>import('./search'),1500);return()=>clearTimeout(id)},[]);
useEffect(()=>{if(sec)setExp(e=>e.includes(sec)?e:[...e,sec])},[sec]);
useEffect(()=>{const f=(e:KeyboardEvent)=>{const el=e.target as HTMLElement;const typing=['INPUT','TEXTAREA','SELECT'].includes(el.tagName);
if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();setOpen(true)}else if(e.key==='/'&&!typing){e.preventDefault();setOpen(true)}else if(e.key==='Escape')setOpen(false)};
addEventListener('keydown',f);return()=>removeEventListener('keydown',f)},[]);
const toggle=(k:string)=>{const n=exp.includes(k)?exp.filter(x=>x!==k):[...exp,k];setExp(n);try{localStorage.setItem('exp',JSON.stringify(n))}catch{}};
const theme=()=>{const d=!dark;setDark(d);document.documentElement.classList.toggle('dark',d);try{localStorage.setItem('theme',d?'dark':'light')}catch{}};
const q=fq.trim().toLowerCase();
const Row=({h,t}:{h:string;t:string})=><Link href={h} className={`block truncate rounded px-2 py-1 text-sm ${path===h?'bg-neutral-200 font-medium dark:bg-neutral-800':'hover:bg-neutral-100 dark:hover:bg-neutral-900'}`}>{t}</Link>;
const Group=({icon:I,label,hs}:{icon:any;label:string;hs:string[]})=>hs.length?<div className="mb-2"><p className="flex items-center gap-1 px-2 py-1 text-xs font-semibold uppercase text-neutral-500"><I size={12}/>{label}</p>{hs.map(h=>title.has(h)&&<Row key={h} h={h} t={title.get(h)!}/>)}</div>:null;
const hits=nav.flatMap(s=>s.items.filter(([t])=>t.toLowerCase().includes(q)));
return <div className="min-h-screen"><header className="sticky top-0 z-40 flex items-center gap-3 border-b border-neutral-200 bg-white/90 px-4 py-2 backdrop-blur dark:border-neutral-800 dark:bg-neutral-950/90">
<button className="btn md:hidden" aria-label="Menu" onClick={()=>setDrawer(!drawer)}><Menu size={16}/></button>
<Link href="/" className="font-semibold">HTTP Reference</Link>
<button onClick={()=>setOpen(true)} className="ml-auto flex w-full max-w-xs items-center gap-2 rounded-md border border-neutral-300 px-3 py-1.5 text-sm text-neutral-500 dark:border-neutral-700"><Search size={14}/>Search<kbd className="ml-auto text-xs">Ctrl K</kbd></button>
<button className="btn" aria-label="Toggle theme" onClick={theme}>{dark?<Sun size={16}/>:<Moon size={16}/>}</button></header>
<div className="mx-auto flex max-w-7xl">
<nav aria-label="Primary" className={`${drawer?'block':'hidden'} fixed top-[49px] z-30 h-[calc(100vh-49px)] w-64 shrink-0 overflow-y-auto border-r border-neutral-200 bg-white p-3 dark:border-neutral-800 dark:bg-neutral-950 md:sticky md:block`}>
<input className="inp mb-3" placeholder="Filter sidebar…" aria-label="Filter sidebar" value={fq} onChange={e=>setFq(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&hits[0]){r.push(hits[0][1]);setDrawer(false)}}}/>
{q?(hits.length?hits.map(([t,h])=><div key={h} onClick={()=>setDrawer(false)}><Row h={h} t={t}/></div>):<p className="px-2 text-sm text-neutral-500">No matches.</p>):<div onClick={()=>setDrawer(false)}>
<Group icon={Star} label="Favorites" hs={favs}/><Group icon={History} label="Recent" hs={rec.filter(h=>!favs.includes(h)).slice(0,5)}/>
<Link href="/" className="mb-1 flex items-center gap-2 rounded px-2 py-1.5 text-sm hover:bg-neutral-100 dark:hover:bg-neutral-900"><Home size={14}/>Overview</Link>
{nav.map(s=>{const I=ICONS[s.k];const o=exp.includes(s.k);return <div key={s.k}><div className="flex items-center"><button aria-label={(o?'Collapse ':'Expand ')+s.title} aria-expanded={o} className="p-1" onClick={e=>{e.stopPropagation();toggle(s.k)}}>{o?<ChevronDown size={14}/>:<ChevronRight size={14}/>}</button>
<Link href={s.k==='tools'?s.items[0][1]:'/'+s.k} className="flex flex-1 items-center gap-2 rounded px-1 py-1.5 text-sm font-medium hover:bg-neutral-100 dark:hover:bg-neutral-900">{I&&<I size={14}/>}{s.title}<span className="ml-auto text-xs text-neutral-500">{s.items.length}</span></Link></div>
{o&&<div className="ml-5 border-l border-neutral-200 pl-1 dark:border-neutral-800">{s.items.map(([t,h])=><Row key={h} h={h} t={t}/>)}</div>}</div>})}</div>}</nav>
<main className="min-w-0 flex-1 p-6 md:p-8">{children}</main></div>
{open&&<SearchModal onClose={()=>setOpen(false)}/>}</div>}
