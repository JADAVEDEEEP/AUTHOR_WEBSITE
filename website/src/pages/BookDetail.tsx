import {Link,useParams} from 'react-router-dom';
import {useState,useEffect} from 'react';
import {motion} from 'motion/react';
import {ArrowLeft,ExternalLink,ArrowUpRight,AlertCircle} from 'lucide-react';
import {useCatalog,cover,safeUrl} from '../lib/catalog';
import {BookCover} from '../components/BookCover';
import {StageBadge} from '../components/BookCard';

export function BookDetail(){
 const {id}=useParams();const {books,loading,error}=useCatalog(id);const book=books[0];const [selected,setSelected]=useState(0);
 useEffect(()=>setSelected(0),[id]);useEffect(()=>{if(book)document.title=`${book.title} | Anubhav Raval`;return ()=>{document.title='Anubhav Raval | Author';};},[book]);

 if(loading||error||!book)return (
  <section className="container detail">
   <Link to="/books" className="back-link"><ArrowLeft aria-hidden="true"/> Back to books</Link>
   {loading ? (
    <div className="detail-grid" role="status" aria-label="Loading book">
     <div className="stage"><div className="cover skeleton" style={{width:'min(360px,100%)'}}/></div>
     <div>
      <div className="skeleton skeleton-line" style={{width:120}}/>
      <div className="skeleton" style={{height:52,width:'80%',marginTop:20}}/>
      <div className="skeleton skeleton-line" style={{width:'60%',marginTop:20}}/>
      <div className="skeleton" style={{height:140,marginTop:32,borderRadius:14}}/>
     </div>
    </div>
   ) : (
    <div className="state error" role="alert"><AlertCircle aria-hidden="true"/><h3>{error||'Book not found.'}</h3><p>The book may have been moved or is not available yet.</p><Link to="/books" className="btn btn-primary" style={{marginTop:20}}>Browse all books</Link></div>
   )}
  </section>
 );

 const images=[{name:'Front cover',url:cover(book)},{name:'Back cover',url:safeUrl(book.backCover)},{name:'Spine',url:safeUrl(book.spineImage)},{name:'Full wrap',url:safeUrl(book.fullWrap)}].filter(i=>i.url);
 const current=images[selected]||images[0];const links=(book.buyLinks||[]).filter(r=>safeUrl(r.url));
 const isFront=current.name==='Front cover';
 const facts=[['Publisher',book.publisher],['Release date',book.releaseDate],['Language',book.language],['ISBN',book.isbn],['Genres',book.categories?.join(', ')]].filter(([,v])=>v);

 return (
  <div className="container detail">
   <Link to="/books" className="back-link"><ArrowLeft aria-hidden="true"/> Back to books</Link>
   <div className="detail-grid">
    <motion.div className="detail-media" initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{duration:.6}}>
     <div className="stage">
      {isFront
       ? <BookCover title={book.title} src={book.coverImage} alt={`${book.title} – Front cover`} eager/>
       : <div className="cover cover-wide"><img src={current.url} alt={`${book.title} – ${current.name}`}/></div>}
     </div>
     {images.length>1&&(
      <div className="thumbs" role="group" aria-label="Cover views">
       {images.map((image,i)=>(
        <button key={image.name} type="button" className="thumb" aria-pressed={i===selected} onClick={()=>setSelected(i)}>
         <img src={image.url} alt="" loading="lazy"/>{image.name}
        </button>
       ))}
      </div>
     )}
     {book.artistCredit&&<p className="credit muted">Cover artwork by {book.artistCredit}</p>}
    </motion.div>

    <motion.section className="detail-info" initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{duration:.6,delay:.1}}>
     <StageBadge status={book.status}/>
     <h1>{book.title}</h1>
     {book.tagline&&<p className="detail-tagline">{book.tagline}</p>}

     {links.length>0&&(
      <div className="buy-box">
       <h2>{book.status==='pre-release'?'Pre-order now':'Get your copy'}</h2>
       <p className="muted">Available from these retailers:</p>
       <div className="buy-list">
        {links.map((r,i)=>(
         <a key={i} href={safeUrl(r.url)} target="_blank" rel="noopener noreferrer" className={`btn buy-btn ${i===0?'btn-primary':'btn-outline'}`}>
          <span>{book.status==='pre-release'?'Pre-order':'Buy'} on {r.platform}</span><ExternalLink aria-hidden="true"/>
         </a>
        ))}
       </div>
       {safeUrl(book.goodreadsUrl)&&<div className="goodreads-link"><a href={safeUrl(book.goodreadsUrl)} target="_blank" rel="noopener noreferrer" className="text-link">View on Goodreads <ArrowUpRight aria-hidden="true"/></a></div>}
      </div>
     )}
     {links.length===0&&safeUrl(book.goodreadsUrl)&&<div style={{margin:'28px 0'}}><a href={safeUrl(book.goodreadsUrl)} target="_blank" rel="noopener noreferrer" className="btn btn-outline">View on Goodreads <ArrowUpRight aria-hidden="true"/></a></div>}

     {book.description&&<><h2 className="detail-h">About the book</h2><div className="prose"><p>{book.description}</p></div></>}

     {facts.length>0&&<><h2 className="detail-h">Details</h2><dl className="facts">{facts.map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></>}
    </motion.section>
   </div>

   {book.excerpt&&(
    <motion.section className="excerpt" initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.7}}>
     <div className="inner">
      <span className="eyebrow">A first look</span>
      <h2>Read an excerpt</h2>
      <p>{book.excerpt}</p>
     </div>
    </motion.section>
   )}
  </div>
 );
}
