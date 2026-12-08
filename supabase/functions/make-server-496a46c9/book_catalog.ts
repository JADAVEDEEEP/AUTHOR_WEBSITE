export const statuses = ['draft','work-in-progress','upcoming','pre-release','published','archived'] as const;
export function isPublicBook(book: any) { return ['work-in-progress','upcoming','pre-release','published'].includes(book?.status); }
export function safeUrl(value: unknown): string { if (!value) return ''; if (typeof value !== 'string') throw new Error('URL must be text'); const url = new URL(value); if (!['https:','http:'].includes(url.protocol) || url.username || url.password) throw new Error('Use an HTTP(S) URL'); return url.href; }
export function normalizeBook(raw: any) {
 if (!raw || typeof raw !== 'object' || Array.isArray(raw)) throw new Error('Invalid book');
 const text = (key: string, limit = 500) => {const val = raw[key] ?? ''; if (typeof val !== 'string' || val.length > limit) throw new Error(`Invalid ${key}`); return val.trim();};
 const title = text('title'); if (!title) throw new Error('Title required');
 const status = raw.status ?? 'draft'; if (!statuses.includes(status)) throw new Error('Invalid status');
 const links = raw.buyLinks ?? []; if (!Array.isArray(links) || links.length > 30) throw new Error('Invalid retailer links');
 const buyLinks = links.map((x: any) => { if (!x || typeof x.platform !== 'string' || !x.platform.trim() || x.platform.length > 100 || !x.url) throw new Error('Retailer name and URL required'); return {platform:x.platform.trim(),url:safeUrl(x.url)}; });
 const categories = raw.categories ?? []; if (!Array.isArray(categories) || categories.length > 30 || categories.some(x=>typeof x !== 'string' || x.length > 100)) throw new Error('Invalid categories');
 return {title,status,tagline:text('tagline'),description:text('description',30000),coverImage:safeUrl(raw.coverImage),backCover:safeUrl(raw.backCover),spineImage:safeUrl(raw.spineImage),fullWrap:safeUrl(raw.fullWrap),artistCredit:text('artistCredit'),publisher:text('publisher'),isbn:text('isbn',50),language:text('language',100),releaseDate:text('releaseDate',50),excerpt:text('excerpt',30000),goodreadsUrl:safeUrl(raw.goodreadsUrl),categories,buyLinks,featured:raw.featured===true};
}

export function normalizeProfile(raw: any) {
 if (!raw || typeof raw !== 'object' || Array.isArray(raw)) throw new Error('Invalid profile');
 const text=(k:string,max:number)=>{const v=raw[k]??'';if(typeof v!=='string'||v.length>max)throw new Error(`Invalid ${k}`);return v.trim();};
 const email=text('email',254);if(email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))throw new Error('Invalid public email');
 return {name:'Anubhav Raval',biography:text('biography',30000),tagline:text('tagline',300),photo:safeUrl(raw.photo),goodreadsUrl:safeUrl(raw.goodreadsUrl),email};
}
