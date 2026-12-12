import './globals.css';
import './layout-refresh.css';
import './hero-typography.css';
import {Header,Footer} from '../components/Site';
const siteUrl='https://pepperfarmdeli.com';
export const metadata={metadataBase:new URL(siteUrl),title:{default:'Pepper Farm Deli | Sandwiches, Breakfast & Catering in Santee',template:'%s | Pepper Farm Deli'},description:'Your neighborhood deli in Santee. Breakfast burritos, generous sandwiches, fresh salads and catering, made with care since 2020.',robots:{index:true,follow:true},openGraph:{type:'website',siteName:'Pepper Farm Deli',locale:'en_US'},twitter:{card:'summary_large_image'}};
const restaurantSchema={
  '@context':'https://schema.org',
  '@type':'Restaurant',
  '@id':`${siteUrl}/#restaurant`,
  name:'Pepper Farm Deli',
  url:`${siteUrl}/`,
  image:[`${siteUrl}/images/logo.webp`,`${siteUrl}/images/store-optimized.webp`],
  description:'Pepper Farm Deli serves sandwiches, breakfast, salads, and catering in Santee, California.',
  address:{'@type':'PostalAddress',streetAddress:'235 Town Center Parkway, Suite H',addressLocality:'Santee',addressRegion:'CA',postalCode:'92071',addressCountry:'US'},
  telephone:'+16192018129',
  hasMap:'https://maps.google.com/?q=Pepper+Farm+Deli+235+Town+Center+Parkway+Santee+CA',
  hasMenu:`${siteUrl}/menu/`,
  servesCuisine:['Deli','Sandwiches','Breakfast','Salads'],
  priceRange:'$$',
  sameAs:['https://www.facebook.com/pepperfarmdeli/','https://www.instagram.com/pepperfarmdeli/'],
  openingHoursSpecification:[
    {'@type':'OpeningHoursSpecification',dayOfWeek:['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],opens:'08:00',closes:'19:00'},
    {'@type':'OpeningHoursSpecification',dayOfWeek:'Sunday',opens:'08:00',closes:'17:00'}
  ]
};
export default function Layout({children}){return <html lang="en"><body><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(restaurantSchema).replace(/</g,'\\u003c')}}/><a className="skip" href="#main">Skip to content</a><Header/><main id="main">{children}</main><Footer/></body></html>}
