'use client';
import Link from 'next/link';
import {useRouter} from 'next/navigation';
import {useEffect,useMemo,useRef,useState,ReactNode} from 'react';
import {Search,Sun,Moon,Menu,Copy,Check,Home} from 'lucide-react';
import {ALL,SECTIONS,TOOLS,Item,STATUS} from './data';
const NAV=[['/','Overview'],...Object.entries(SECTIONS).map(([k,v])=>['/'+k,v.title]),['/tools/url-parser','Developer Tools']];
export function Copier({text}:{text:string}){const[ok,s]=useState(false);
return <button className="btn flex items-center gap-1" aria-label="Copy" onClick={()=>{navigator.clipboard.writeText(text);s(true);setTimeout(()=>s(false),1200)}}>{ok?<Check size={14}/>:<Copy size={14}/>}{ok?'Copied':'Copy'}</button>}
export function Code({text}:{text:string}){return <div className="relative my-3"><pre className="overflow-x-auto rounded-md bg-neutral-100 dark:bg-neutral-900 p-3 pr-24 text-sm font-mono">{text}</pre><div className="absolute right-2 top-2"><Copier text={text}/></div></div>}
const hl=(t:string,q:string)=>{const i=q?t.toLowerCase().indexOf(q.toLowerCase()):-1;return i<0?t:<>{t.slice(0,i)}<mark className="bg-yellow-200 dark:bg-yellow-700 dark:text-white">{t.slice(i,i+q.length)}</mark>{t.slice(i+q.length)}</>};
function score(it:Item,q:string){const t=it.t.toLowerCase();if(t===q)return 100;if(t.startsWith(q)||it.s.startsWith(q))return 80;if(t.includes(q))return 60;
return (it.p.map(x=>x[1]).join(' ')+' '+it.d).toLowerCase().includes(q)?20:0}
function SearchModal({onClose}:{onClose:()=>void}){const[q,setQ]=useState('');const[i,setI]=useState(0);const r=useRouter();
const[rec,setRec]=useState<string[]>([]);useEffect(()=>{try{setRec(JSON.parse(localStorage.getItem('recent')||'[]'))}catch{}},[]);
const res=useMemo(()=>{const x=q.trim().toLowerCase();return x?ALL.map(it=>({it,s:score(it,x)})).filter(a=>a.s).sort((a,b)=>b.s-a.s).slice(0,20).map(a=>a.it):ALL.filter(a=>rec.includes(a.href))},[q,rec]);
const go=(it:Item)=>{try{localStorage.setItem('recent',JSON.stringify([it.href,...rec.filter(x=>x!==it.href)].slice(0,5)))}catch{};onClose();r.push(it.href)};
return <div role="dialog" aria-modal="true" aria-label="Search" className="fixed inset-0 z-50 bg-black/50 flex items-start justify-center pt-24 px-4" onClick={onClose}>
<div className="w-full max-w-xl rounded-lg bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-700 p-3" onClick={e=>e.stopPropagation()}>
<input autoFocus className="inp" placeholder="Search codes, headers, MIME types, keywords…" value={q} onChange={e=>{setQ(e.target.value);setI(0)}}
onKeyDown={e=>{if(e.key==='Escape')onClose();if(e.key==='ArrowDown'){e.preventDefault();setI(Math.min(i+1,res.length-1))}if(e.key==='ArrowUp'){e.preventDefault();setI(Math.max(i-1,0))}if(e.key==='Enter'&&res[i])go(res[i])}}/>
<div className="mt-2 max-h-96 overflow-y-auto">{!q&&res.length>0&&<p className="px-2 py-1 text-xs text-neutral-500">Recent</p>}
{q&&!res.length&&<p className="p-3 text-sm text-neutral-500">No results for “{q}”. Try a status code like 404 or a header like ETag.</p>}
{res.map((it,n)=><button key={it.href} onMouseEnter={()=>setI(n)} onClick={()=>go(it)} className={`flex w-full items-center justify-between rounded px-2 py-2 text-left text-sm ${n===i?'bg-neutral-100 dark:bg-neutral-800':''}`}><span>{hl(it.t,q)}</span><span className="tag">{it.c}</span></button>)}</div></div></div>}
export function Shell({children}:{children:ReactNode}){const[open,setOpen]=useState(false);const[nav,setNav]=useState(false);const[dark,setDark]=useState(false);
useEffect(()=>{setDark(document.documentElement.classList.contains('dark'));if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{})},[]);
useEffect(()=>{const f=(e:KeyboardEvent)=>{const el=e.target as HTMLElement;const typing=['INPUT','TEXTAREA','SELECT'].includes(el.tagName);
if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();setOpen(true)}else if(e.key==='/'&&!typing){e.preventDefault();setOpen(true)}else if(e.key==='Escape')setOpen(false)};
addEventListener('keydown',f);return()=>removeEventListener('keydown',f)},[]);
const toggle=()=>{const d=!dark;setDark(d);document.documentElement.classList.toggle('dark',d);try{localStorage.setItem('theme',d?'dark':'light')}catch{}};
return <div className="min-h-screen"><header className="sticky top-0 z-40 flex items-center gap-3 border-b border-neutral-200 dark:border-neutral-800 bg-white/90 dark:bg-neutral-950/90 px-4 py-2 backdrop-blur">
<button className="md:hidden btn" aria-label="Menu" onClick={()=>setNav(!nav)}><Menu size={16}/></button>
<Link href="/" className="font-semibold">HTTP Reference</Link>
<button onClick={()=>setOpen(true)} className="ml-auto flex w-full max-w-xs items-center gap-2 rounded-md border border-neutral-300 dark:border-neutral-700 px-3 py-1.5 text-sm text-neutral-500"><Search size={14}/>Search<kbd className="ml-auto text-xs">Ctrl K</kbd></button>
<button className="btn" aria-label="Toggle theme" onClick={toggle}>{dark?<Sun size={16}/>:<Moon size={16}/>}</button></header>
<div className="mx-auto flex max-w-6xl">
<nav aria-label="Primary" className={`${nav?'block':'hidden'} md:block fixed md:sticky top-[49px] z-30 h-[calc(100vh-49px)] w-56 shrink-0 overflow-y-auto border-r border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 p-3`} onClick={()=>setNav(false)}>
{NAV.map(([h,l])=><Link key={h} href={h} className="block rounded px-2 py-1.5 text-sm hover:bg-neutral-100 dark:hover:bg-neutral-800">{l}</Link>)}</nav>
<main className="min-w-0 flex-1 p-6 md:p-8">{children}</main></div>
{open&&<SearchModal onClose={()=>setOpen(false)}/>}</div>}
export function SearchButton(){return <button className="btn" onClick={()=>dispatchEvent(new KeyboardEvent('keydown',{key:'k',ctrlKey:true}))}>Open search</button>}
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
