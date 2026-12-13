'use client';
import Link from 'next/link';
import {useRouter} from 'next/navigation';
import {useEffect,useMemo,useRef,useState,ReactNode} from 'react';
import {Copy,Check} from 'lucide-react';
import {Item,STATUS} from './data';
export function Copier({text}:{text:string}){const[ok,s]=useState(false);
return <button className="btn flex items-center gap-1" aria-label="Copy" onClick={()=>{navigator.clipboard.writeText(text);s(true);setTimeout(()=>s(false),1200)}}>{ok?<Check size={14}/>:<Copy size={14}/>}{ok?'Copied':'Copy'}</button>}
export function Code({text}:{text:string}){return <div className="relative my-3"><pre className="overflow-x-auto rounded-md bg-neutral-100 dark:bg-neutral-900 p-3 pr-24 text-sm font-mono">{text}</pre><div className="absolute right-2 top-2"><Copier text={text}/></div></div>}
export const hl=(t:string,q:string)=>{const i=q?t.toLowerCase().indexOf(q.toLowerCase()):-1;return i<0?t:<>{t.slice(0,i)}<mark className="bg-yellow-200 dark:bg-yellow-700 dark:text-white">{t.slice(i,i+q.length)}</mark>{t.slice(i+q.length)}</>};
export function score(it:Item,q:string){const t=it.t.toLowerCase();if(t===q)return 100;if(t.startsWith(q)||it.s.startsWith(q))return 80;if(t.includes(q))return 60;
return (it.p.map(x=>x[1]).join(' ')+' '+it.d).toLowerCase().includes(q)?20:0}
export function ListView({items,cats}:{items:Item[];cats:string[]}){const[q,s]=useState('');const[c,sc]=useState('');const[desc,sd]=useState(false);
const v=items.filter(i=>(!c||i.c===c)&&(!q||score(i,q.toLowerCase()))).sort((a,b)=>a.t.localeCompare(b.t,undefined,{numeric:true})*(desc?-1:1));
return <div><div className="mb-4 flex flex-wrap gap-2"><input className="inp max-w-xs" placeholder="Filter…" aria-label="Filter" value={q} onChange={e=>s(e.target.value)}/>
<select className="inp w-auto" aria-label="Category" value={c} onChange={e=>sc(e.target.value)}><option value="">All categories</option>{cats.map(x=><option key={x}>{x}</option>)}</select>
<button className="btn" onClick={()=>sd(!desc)}>Sort: {desc?'Z→A / high→low':'A→Z / low→high'}</button></div>
{!v.length&&<p className="text-sm text-neutral-500">Nothing matches that filter.</p>}
<div className="grid gap-3 sm:grid-cols-2">{v.map(i=><Link key={i.href} href={i.href} className="card"><div className="flex justify-between gap-2"><b>{i.t}</b><span className="tag h-fit">{i.c}</span></div><p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">{i.d.split(/(?<=\.)\s/)[0]}</p></Link>)}</div></div>}
function Out({v}:{v:string}){return <Code text={v}/>}
export function Tool({id}:{id:string}){
const[a,sa]=useState(id==='url-parser'?'https://user@example.com:8080/a/b?x=1&y=two#top':'404');
const[dirs,sdi]=useState<string[]>(['public']);const[age,sage]=useState('3600');const[sage2,ss]=useState('');
const[ck,sck]=useState({name:'sid',value:'abc123',domain:'',path:'/',maxAge:'',secure:true,httpOnly:true,sameSite:'Lax'});
if(id==='status-lookup'){const f=STATUS.find(x=>x.s===a.trim());return <div><input className="inp max-w-xs" value={a} onChange={e=>sa(e.target.value)} aria-label="Status code"/>
{f?<div className="mt-4"><h3 className="font-semibold">{f.t}</h3><p className="text-sm">{f.d}</p><Link className="text-blue-600 underline text-sm" href={f.href}>Full documentation</Link></div>:<p className="mt-4 text-sm text-neutral-500">No entry for “{a}” in this reference yet.</p>}</div>}
if(id==='url-parser'){let u:URL|null=null;try{u=new URL(a)}catch{}
return <div><input className="inp" value={a} onChange={e=>sa(e.target.value)} aria-label="URL"/>{!u?<p className="mt-4 text-sm text-red-600">Not a valid absolute URL.</p>:
<table className="mt-4 w-full text-sm"><tbody>{[['Scheme',u.protocol.slice(0,-1)],['Username',u.username],['Hostname',u.hostname],['Port',u.port||'(default)'],['Pathname',u.pathname],['Query',u.search],['Fragment',u.hash]].map(([k,v])=><tr key={k} className="border-b border-neutral-200 dark:border-neutral-800"><th className="py-1.5 text-left w-32">{k}</th><td className="font-mono">{v||'—'}</td></tr>)}
{[...u.searchParams].map(([k,v],n)=><tr key={n} className="border-b border-neutral-200 dark:border-neutral-800"><th className="py-1.5 text-left">param</th><td className="font-mono">{k} = {v}</td></tr>)}</tbody></table>}</div>}
if(id==='cache-control-builder'){const D=['public','private','no-cache','no-store','must-revalidate','proxy-revalidate','immutable','no-transform'];
const parts=[...dirs,...(age?['max-age='+age]:[]),...(sage2?['s-maxage='+sage2]:[])];const conflict=dirs.includes('public')&&dirs.includes('private');
return <div><div className="flex flex-wrap gap-3">{D.map(d=><label key={d} className="text-sm"><input type="checkbox" checked={dirs.includes(d)} onChange={e=>sdi(e.target.checked?[...dirs,d]:dirs.filter(x=>x!==d))}/> {d}</label>)}</div>
<div className="mt-3 flex gap-3"><label className="text-sm">max-age (s)<input className="inp" value={age} onChange={e=>sage(e.target.value.replace(/\D/g,''))}/></label><label className="text-sm">s-maxage (s)<input className="inp" value={sage2} onChange={e=>ss(e.target.value.replace(/\D/g,''))}/></label></div>
{conflict&&<p className="mt-2 text-sm text-red-600">public and private are contradictory.</p>}{dirs.includes('no-store')&&<p className="mt-2 text-sm text-amber-600">no-store makes max-age pointless.</p>}
<Out v={'Cache-Control: '+parts.join(', ')}/></div>}
const set=(k:string,v:string|boolean)=>sck({...ck,[k]:v});const bad=ck.sameSite==='None'&&!ck.secure;
const s=`Set-Cookie: ${ck.name}=${ck.value}`+(ck.domain?`; Domain=${ck.domain}`:'')+(ck.path?`; Path=${ck.path}`:'')+(ck.maxAge?`; Max-Age=${ck.maxAge}`:'')+(ck.secure?'; Secure':'')+(ck.httpOnly?'; HttpOnly':'')+`; SameSite=${ck.sameSite}`;
return <div className="grid gap-3 sm:grid-cols-2">{(['name','value','domain','path','maxAge'] as const).map(k=><label key={k} className="text-sm">{k}<input className="inp" value={ck[k]} onChange={e=>set(k,e.target.value)}/></label>)}
<label className="text-sm">SameSite<select className="inp" value={ck.sameSite} onChange={e=>set('sameSite',e.target.value)}><option>Strict</option><option>Lax</option><option>None</option></select></label>
<label className="text-sm"><input type="checkbox" checked={ck.secure} onChange={e=>set('secure',e.target.checked)}/> Secure</label><label className="text-sm"><input type="checkbox" checked={ck.httpOnly} onChange={e=>set('httpOnly',e.target.checked)}/> HttpOnly</label>
<div className="sm:col-span-2">{bad&&<p className="text-sm text-red-600">SameSite=None requires Secure; browsers reject it otherwise.</p>}<Out v={s}/></div></div>}
