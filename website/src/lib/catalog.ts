import {useEffect,useState} from 'react';
export type Book = {id:string;title:string;tagline:string;description:string;status:string;coverImage:string;backCover:string;spineImage:string;fullWrap:string;artistCredit:string;publisher:string;isbn:string;language:string;releaseDate:string;excerpt:string;goodreadsUrl:string;featured:boolean;categories:string[];buyLinks:{platform:string;url:string}[]};
export const labels:Record<string,string> = {'work-in-progress':'Work in progress',upcoming:'Upcoming','pre-release':'Pre-release',published:'Published'};
export const cover = (book:Book) => safeUrl(book.coverImage) || '/cover-placeholder.svg';
export function safeUrl(value:string) {try {const u=new URL(value);return ['http:','https:'].includes(u.protocol)&&!u.username&&!u.password?u.href:'';}catch{return '';}}
export function useCatalog(id?:string) {
 const [state,setState]=useState<{books:Book[];loading:boolean;error:string;request:string}>({books:[],loading:true,error:'',request:id??''});
 useEffect(()=>{const controller=new AbortController();const request=id??'';setState({books:[],loading:true,error:'',request});
 const env=(import.meta as any).env;const base=String(env.VITE_SUPABASE_URL||'').replace(/\/$/,'');const key=env.VITE_SUPABASE_ANON_KEY;
 if(!base||!key){setState({books:[],loading:false,error:'Catalogue configuration is missing.',request});return;}
 fetch(`${base}/functions/v1/make-server-496a46c9/books${id?'/'+encodeURIComponent(id):''}`,{headers:{apikey:key,Authorization:`Bearer ${key}`},signal:controller.signal}).then(async res=>{if(!res.ok)throw new Error(res.status===404?'Book not found.':'Catalogue unavailable.');return res.json();}).then(data=>{if(!controller.signal.aborted)setState({books:(id?[data.book]:data.books||[]).filter((b:Book)=>b&&labels[b.status]),loading:false,error:'',request});}).catch(e=>{if(!controller.signal.aborted)setState({books:[],loading:false,error:e.message,request});});return ()=>controller.abort();},[id]);
 return state.request===(id??'')?state:{books:[],loading:true,error:'',request:id??''};
}
