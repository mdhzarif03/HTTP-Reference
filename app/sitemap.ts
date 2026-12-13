import type {MetadataRoute} from 'next';import {ALL,SECTIONS} from '@/lib/data';export const dynamic='force-static';
const B=process.env.NEXT_PUBLIC_SITE_URL||'https://example.com';
export default function s():MetadataRoute.Sitemap{return['/',...Object.keys(SECTIONS).map(k=>'/'+k),...ALL.map(i=>i.href)].map(p=>({url:B+p}))}
