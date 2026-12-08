import {useProfile} from '../lib/profile';
import {safeUrl} from '../lib/catalog';
import {Link} from 'react-router-dom';
import {motion} from 'motion/react';
import {ArrowRight,ArrowUpRight,Mail,AlertCircle} from 'lucide-react';

export function About(){
 const {profile,error}=useProfile();
 const photo=profile?safeUrl(profile.photo):'';
 const goodreads=profile?safeUrl(profile.goodreadsUrl):'';

 return (
  <section className="about-hero">
   <div className="container">
    <div className="about-grid">
     <motion.div className="portrait" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.7}}>
      <div className="portrait-frame">
       {!profile&&!error
        ? <div className="skeleton" style={{width:'100%',height:'100%',borderRadius:0}}/>
        : photo ? <img src={photo} alt="Anubhav Raval"/> : <div className="portrait-ph" aria-hidden="true">AR</div>}
      </div>
     </motion.div>

     <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.7,delay:.1}}>
      <span className="eyebrow">The author</span>
      <h1 style={{marginTop:16}}>Anubhav Raval</h1>
      {profile?.tagline&&<p className="about-tagline">{profile.tagline}</p>}

      {error&&<div className="state error" role="alert" style={{marginTop:32}}><AlertCircle aria-hidden="true"/><p>{error}</p></div>}

      <div className="bio">
       {!profile&&!error ? (
        <div role="status" aria-label="Loading author profile">
         {[100,96,90,98,70].map((w,i)=><div key={i} className="skeleton skeleton-line" style={{width:`${w}%`}}/>)}
        </div>
       ) : (!error&&<p>{profile?.biography||'The official author biography will appear here.'}</p>)}
      </div>

      <div className="about-actions">
       <Link to="/books" className="btn btn-primary">Explore the books <ArrowRight className="arrow" aria-hidden="true"/></Link>
       {goodreads&&<a href={goodreads} target="_blank" rel="noopener noreferrer" className="btn btn-outline">Goodreads profile <ArrowUpRight aria-hidden="true"/></a>}
       {profile?.email&&<a href={`mailto:${profile.email}`} className="btn btn-outline"><Mail aria-hidden="true"/> Contact the author</a>}
      </div>
     </motion.div>
    </div>
   </div>
  </section>
 );
}
