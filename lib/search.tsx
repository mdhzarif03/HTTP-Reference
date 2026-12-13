'use client';
import {useDeferredValue,useEffect,useMemo,useState} from 'react';import {useRouter} from 'next/navigation';
import {ALL,sectionOf,Item} from './data';import {score,hl} from './ui';import {ICONS} from './icons';
export default function SearchModal({onClose}:{onClose:()=>void}){const[q,setQ]=useState('');const dq=useDeferredValue(q);const[i,setI]=useState(0);const r=useRouter();const[rec,setRec]=useState<string[]>([]);
useEffect(()=>{try{setRec(JSON.parse(localStorage.getItem('recent')||'[]'))}catch{}},[]);
const res=useMemo(()=>{const x=dq.trim().toLowerCase();return x?ALL.map(it=>({it,s:score(it,x)})).filter(a=>a.s).sort((a,b)=>b.s-a.s).slice(0,20).map(a=>a.it):rec.map(h=>ALL.find(a=>a.href===h)).filter(Boolean) as Item[]},[dq,rec]);
const go=(it:Item)=>{try{localStorage.setItem('recent',JSON.stringify([it.href,...rec.filter(x=>x!==it.href)].slice(0,5)))}catch{};onClose();r.push(it.href)};
return <div role="dialog" aria-modal="true" aria-label="Search" className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 px-4 pt-24" onClick={onClose}>
<div className="w-full max-w-xl rounded-lg border border-neutral-300 bg-white p-3 dark:border-neutral-700 dark:bg-neutral-900" onClick={e=>e.stopPropagation()}>
<input autoFocus className="inp" placeholder="Search codes, headers, MIME types, keywords…" value={q} onChange={e=>{setQ(e.target.value);setI(0)}}
onKeyDown={e=>{if(e.key==='Escape')onClose();if(e.key==='ArrowDown'){e.preventDefault();setI(Math.min(i+1,res.length-1))}if(e.key==='ArrowUp'){e.preventDefault();setI(Math.max(i-1,0))}if(e.key==='Enter'&&res[i])go(res[i])}}/>
<div className="mt-2 max-h-96 overflow-y-auto">{!q&&res.length>0&&<p className="px-2 py-1 text-xs text-neutral-500">Recent searches</p>}
{q&&!res.length&&<p className="p-3 text-sm text-neutral-500">No results for “{q}”. Try a status code like 404 or a header like ETag.</p>}
{res.map((it,n)=>{const I=ICONS[sectionOf(it.href)];return <button key={it.href} onMouseEnter={()=>setI(n)} onClick={()=>go(it)} className={`flex w-full items-center gap-2 rounded px-2 py-2 text-left text-sm ${n===i?'bg-neutral-100 dark:bg-neutral-800':''}`}>{I&&<I size={14} className="shrink-0 text-neutral-500"/>}<span className="flex-1 truncate">{hl(it.t,dq)}</span><span className="tag">{it.c}</span></button>})}</div></div></div>}
