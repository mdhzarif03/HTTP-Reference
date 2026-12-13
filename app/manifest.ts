import type {MetadataRoute} from 'next';export const dynamic='force-static';
export default function m():MetadataRoute.Manifest{return{name:'HTTP Reference',short_name:'HTTP Ref',start_url:'/',display:'standalone',background_color:'#ffffff',theme_color:'#111111',icons:[{src:'/icon.svg',sizes:'any',type:'image/svg+xml'}]}}
