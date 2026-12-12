'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useState,useEffect} from 'react';
import {ArrowUpRight,ArrowRight,Menu,X,MapPin,Phone,Search,Leaf,Clock,Instagram} from 'lucide-react';
export const ORDER='https://order.toasttab.com/online/pepper-farm-deli-235-town-center-parkway-suite-h';
export const MAP='https://maps.google.com/?q=Pepper+Farm+Deli+235+Town+Center+Parkway+Santee+CA';
export function Button({href=ORDER,children='Order online',light=false,outline=false}){return <Link className={`button ${light?'light':''} ${outline?'outline':''}`} href={href}>{children}<ArrowUpRight size={18}/></Link>}
const NAV=[['/','Home'],['/menu/','Menu'],['/catering/','Catering'],['/about/','About'],['/blog/','Blog'],['/contact/','Contact Us'],[ORDER,'Order']];
export function Header(){const pathname=usePathname();const [menuOpen,setMenuOpen]=useState(false);useEffect(()=>setMenuOpen(false),[pathname]);const active=href=>href==='/'?pathname==='/':pathname.startsWith(href);const navLink=([href,label])=><Link key={href} className={label==='Order'?'nav-order':''} href={href} aria-current={active(href)?'page':undefined} onClick={()=>setMenuOpen(false)}>{label}</Link>;return <header className="original-header"><div className="header-contact"><a href={MAP}><MapPin size={21}/><span>235 Town Center Parkway, Suite H</span></a><a href="tel:+16192018129"><Phone size={20}/><span>619-201-8129</span></a></div><nav className="original-nav" aria-label="Main navigation"><div className="nav-main-row"><div className="nav-links nav-links-left">{NAV.slice(0,3).map(navLink)}</div><Link className="original-logo" href="/" aria-label="Pepper Farm Deli home"><img src="/images/original-nav-logo.png" alt="Pepper Farm Deli"/></Link><div className="nav-links nav-links-right">{NAV.slice(3,6).map(navLink)}</div><button type="button" className="mobile-menu-toggle" aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label={menuOpen?'Close navigation menu':'Open navigation menu'} onClick={()=>setMenuOpen(open=>!open)}>{menuOpen?<X size={23}/>:<Menu size={23}/>}<span>{menuOpen?'Close':'Menu'}</span></button></div><div className={`mobile-nav-panel${menuOpen?' is-open':''}`} id="mobile-navigation" aria-hidden={!menuOpen}>{NAV.slice(0,6).map(navLink)}</div></nav></header>}
export function Footer(){return <footer><div className="footer-main wrap"><div className="footer-about"><img src="/images/original-nav-logo.png" alt="Pepper Farm Deli"/><div><h2>Pepper Farm Deli</h2><p>Serving Santee since 2020 with fresh ingredients, generous sandwiches, breakfast favorites, and food made with care. We look forward to seeing you at your neighborhood deli.</p></div></div><div><h3>Visit us</h3><a href={MAP}>235 Town Center Parkway<br/>Suite H · Santee, CA 92071</a><a href="tel:+16192018129">619-201-8129</a><p>Mon–Sat: 8 am–7 pm<br/>Sunday: 8 am–5 pm</p></div><div><h3>Explore</h3>{NAV.map(([href,label])=><Link key={href} href={href}>{label}</Link>)}</div><div><h3>Stay connected</h3><a href="https://www.facebook.com/pepperfarmdeli">Facebook ↗</a><a href="https://www.instagram.com/pepperfarmdeli/">Instagram ↗</a><Link href="/breakfast-in-santee/">Breakfast in Santee</Link></div></div><div className="footer-bottom wrap"><span>Copyright © {new Date().getFullYear()}. All rights reserved.</span><div><Link href="/privacy-policy/">Privacy</Link><span>·</span><Link href="/terms-of-use/">Terms</Link></div></div></footer>}
export function FoodCard({item}){return <article className="food-card"><Link href={'/menu/'+item.slug+'/'} className={'food-image '+(!item.image?'no-photo':'')}>{item.image?<img src={item.image} alt={item.name} loading="lazy"/>:<><Leaf size={42}/><span>Made fresh for you</span></>}<span className="circle-arrow"><ArrowUpRight size={22}/></span></Link><div className="card-label">{item.category}</div><div className="card-title"><h3><Link href={'/menu/'+item.slug+'/'}>{item.name}</Link></h3>{item.price&&<span>${Number(item.price).toFixed(2)}</span>}</div><p>{item.description}</p></article>}
export function BlogCard({article}){return <article className="blog-card"><Link href={'/blog/'+article.slug+'/'} className="blog-image">{article.image?<img src={article.image} alt={article.imageAlt||article.title} loading="lazy"/>:<div className="journal-art"><Leaf size={48}/><span>From our kitchen</span></div>}<span className="circle-arrow"><ArrowUpRight/></span></Link><p className="eyebrow">PEPPER FARM BLOG · {new Date(article.date+'T12:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}</p><h3><Link href={'/blog/'+article.slug+'/'}>{article.title}</Link></h3><p>{article.description}</p><Link className="text-link" href={'/blog/'+article.slug+'/'}>Read the story <ArrowRight size={17}/></Link></article>}
export function MenuBrowser({items,initialCategory='All'}){const [category,setCategory]=useState(initialCategory),[query,setQuery]=useState('');const categories=['All',...new Set(items.map(i=>i.category))];useEffect(()=>{const hash=decodeURIComponent(window.location.hash.slice(1));const c=categories.find(c=>c.toLowerCase().replaceAll(' ','-')===hash);if(c)setCategory(c);},[]);const filtered=items.filter(i=>(category==='All'||i.category===category)&&`${i.name} ${i.description}`.toLowerCase().includes(query.toLowerCase()));return <div><div className="menu-controls"><div className="search"><Search size={19}/><input type="search" aria-label="Search menu" placeholder="Find your next favorite…" value={query} onChange={e=>setQuery(e.target.value)}/></div><div className="category-tabs" aria-label="Menu categories">{categories.map(c=><button key={c} aria-pressed={category===c} className={category===c?'active':''} onClick={()=>{setCategory(c);history.replaceState(null,'',c==='All'?location.pathname:'#'+c.toLowerCase().replaceAll(' ','-'));}}>{c}</button>)}</div></div><div className="results-heading"><h2>{category==='All'?'Something for every craving.':category}</h2><span aria-live="polite">{filtered.length} {filtered.length===1?'favorite':'favorites'}</span></div><div className="food-grid">{filtered.map(i=><FoodCard key={i.slug} item={i}/>)}</div>{!filtered.length&&<div className="empty"><h3>No matches just yet.</h3><p>Try another ingredient or browse all our favorites.</p><button className="button" onClick={()=>{setQuery('');setCategory('All')}}>Clear filters</button></div>}</div>}
export function ContactForm({catering=false}) {
  const [state,setState] = useState('');
  const [busy,setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setBusy(true);
    setState('');

    try {
      const values = new FormData(form);
      const payload = {
        name: String(values.get('full_name') || '').trim(),
        email: String(values.get('e_mail') || '').trim(),
        phone: String(values.get('phone_number') || '').trim(),
      };

      if (catering) {
        Object.assign(payload, {
          eventDate: String(values.get('event_date') || ''),
          guests: String(values.get('no_of_guests') || ''),
          eventType: String(values.get('event_type') || '').trim(),
          pickup: String(values.get('pickup') || ''),
          location: String(values.get('event_location') || '').trim(),
          comments: String(values.get('comments') || '').trim(),
        });
      } else {
        payload.question = String(values.get('question') || '').trim();
      }

      const endpoint = catering
        ? 'https://addcateringcontact-vcygsgwdla-uc.a.run.app/'
        : 'https://addcontact-vcygsgwdla-uc.a.run.app/';
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(payload),
      });
      const result = await response.json();

      if (!response.ok || !result?.result) {
        throw new Error('The inquiry was not confirmed.');
      }

      setState('Thank you! Your inquiry has been received. Our team will be in touch.');
      form.reset();
    } catch {
      setState('Your inquiry could not be confirmed. Please call 619-201-8129 so we can help.');
    } finally {
      setBusy(false);
    }
  }

  return <form className="contact-form" onSubmit={submit}>
    <h2>{catering?'Let’s plan something delicious.':'Say hello.'}</h2>
    <p>{catering?'Tell us about your event. We’ll help with the food.':'A question, a special request, or just a little feedback? We’re listening.'}</p>
    <div className="form-grid">
      <label>Your name<input name="full_name" autoComplete="name" required placeholder="Full name"/></label>
      <label>Email address<input name="e_mail" type="email" autoComplete="email" required placeholder="you@example.com"/></label>
      <label>Phone number<input name="phone_number" type="tel" required={catering} autoComplete="tel" placeholder="(619) 555-0123"/></label>
      {catering&&<>
        <label>Event date<input name="event_date" type="date" required/></label>
        <label>Number of guests<input name="no_of_guests" type="number" min="1" required/></label>
        <label>Event type<input name="event_type" required placeholder="Office lunch, birthday…"/></label>
        <label>Pickup or delivery<select name="pickup" required><option value="pickup">Pickup in store</option><option value="delivery">Delivery — confirm with our team</option></select></label>
        <label>Event location<input name="event_location" required placeholder="Venue or pickup in store"/></label>
      </>}
    </div>
    <label>{catering?'Tell us about your event':'Your message'}<textarea name={catering?'comments':'question'} required rows="5" placeholder={catering?'Date, guest count, occasion, and any dietary needs…':'How can we help?'}/></label>
    <button className="button" disabled={busy}>{busy?'Sending…':'Send inquiry'}<ArrowUpRight size={18}/></button>
    <p role="status" aria-live="polite">{state}</p>
  </form>;
}export function Visit(){return <section className="visit wrap"><div><p className="eyebrow">RIGHT HERE IN YOUR NEIGHBORHOOD</p><h2>See you in Santee.</h2><p>Pull up a chair, pick up your favorites, or grab something good for the road. We’ll take care of the food.</p><div className="visit-facts"><div><MapPin/><h3>Find your way here</h3><p>235 Town Center Parkway, Suite H<br/>Santee, CA 92071</p></div><div><Clock/><h3>Come on over</h3><p>Mon–Sat · 8 am–7 pm<br/>Sunday · 8 am–5 pm</p></div></div><div className="button-row"><Button href={MAP}>Get directions</Button><a className="text-link" href="tel:+16192018129"><Phone size={17}/> 619-201-8129</a></div></div><div className="visit-photo"><img src="/images/store-optimized.webp" alt="Pepper Farm Deli storefront in Santee" loading="lazy"/><span>YOUR LOCAL SPOT, SINCE 2020.</span></div></section>}
