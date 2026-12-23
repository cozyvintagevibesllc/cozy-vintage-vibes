"use client";
import {useEffect,useRef,useState} from "react";
import dynamic from "next/dynamic";
import Lenis from "lenis";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {supabase} from "../lib/supabase";
import type {StoreProduct} from "../lib/products";
const RoomCanvas=dynamic(()=>import("./RoomCanvas"),{ssr:false});
gsap.registerPlugin(ScrollTrigger);
const rooms=[
 {id:"devotional",name:"Devotional Gallery",eyebrow:"A little space for the sacred",title:"Art that brings you\nback to stillness.",copy:"Thoughtful devotional prints for prayer corners, peaceful homes and meaningful everyday rituals.",cta:"Explore devotional art"},
 {id:"dreamers",name:"Little Dreamers",eyebrow:"Made for their wonder",title:"Small rooms.\nBig imaginations.",copy:"Gentle nursery art, storybook colors and keepsakes for the spaces where little ones grow.",cta:"Explore nursery prints"},
 {id:"faith",name:"Faith & Grace",eyebrow:"Words to live by",title:"A daily reminder\nof what matters.",copy:"Faith-inspired artwork designed to bring warmth, hope and quiet encouragement into your home.",cta:"Explore faith art"},
 {id:"warmhome",name:"Warm Home Studio",eyebrow:"Make yourself at home",title:"The finishing touch\nfor your favorite room.",copy:"Vintage-inspired prints, cozy kitchens and considered details for lived-in spaces.",cta:"Explore home decor"},
 {id:"curated",name:"Curated Finds",eyebrow:"Collected with care",title:"Find the piece\nthat feels like you.",copy:"A curated collection of printable art to make your walls feel personal, layered and loved.",cta:"Browse the collection"}
];
export default function ImmersiveGallery(){
 const [progress,setProgress]=useState(0);const [products,setProducts]=useState<StoreProduct[]>([]);const [selected,setSelected]=useState<StoreProduct|null>(null);const [cart,setCart]=useState<{product:StoreProduct,qty:number}[]>([]);const [cartOpen,setCartOpen]=useState(false);const [search,setSearch]=useState("");const root=useRef<HTMLDivElement>(null);
 const addToCart=(product:StoreProduct)=>setCart(old=>{const found=old.find(x=>x.product.id===product.id);return found?old.map(x=>x.product.id===product.id?{...x,qty:x.qty+1}:x):[...old,{product,qty:1}]});
 const changeQty=(id:string,qty:number)=>setCart(old=>qty<1?old.filter(x=>x.product.id!==id):old.map(x=>x.product.id===id?{...x,qty}:x));
 const cartCount=cart.reduce((n,x)=>n+x.qty,0);const cartTotal=cart.reduce((n,x)=>n+x.product.price*x.qty,0);\n const productImage=(p:StoreProduct)=>p.image||(Array.isArray(p.images)?p.images[0]:"")||"";\n const goToCollection=(category:string)=>{setSearch(category);document.getElementById("shop")?.scrollIntoView({behavior:"smooth"});};
 useEffect(()=>{
  let alive=true;
  if(supabase){supabase.from("products").select("id,title,description,price,currency,category,image,images,etsy_url,active,sort_order").eq("active",true).order("sort_order",{ascending:true}).then(({data,error})=>{if(alive&&data&&!error)setProducts(data as StoreProduct[]);if(error)console.error("Product gallery fetch:",error.message);});}
  const lenis=new Lenis({duration:1.15,smoothWheel:true});
  // Lenis expects milliseconds; GSAP ticker supplies seconds. Convert units and
  // notify ScrollTrigger on Lenis scrolls so the pinned 3D scene tracks reliably.
  const onScroll=()=>ScrollTrigger.update();
  lenis.on("scroll",onScroll);
  const raf=(time:number)=>lenis.raf(time*1000);
  gsap.ticker.add(raf);gsap.ticker.lagSmoothing(0);
  const trigger=ScrollTrigger.create({trigger:root.current,start:"top top",end:"bottom bottom",scrub:.2,onUpdate:s=>setProgress(s.progress)});
  ScrollTrigger.refresh();
  return()=>{alive=false;trigger.kill();lenis.off("scroll",onScroll);gsap.ticker.remove(raf);lenis.destroy();ScrollTrigger.refresh()};
 },[]);
 return <main ref={root} className="experience">
  <div className="scene"><RoomCanvas progress={progress} products={products} onSelect={setSelected}/><div className="scene-vignette"/></div>
  <header className="topbar"><a className="brand" href="#">COZY <span>VINTAGE</span> VIBES<small>LLC · ART FOR A SOFTER HOME</small></a><nav><a href="#collections">Collections</a><a href="#story">Our story</a></nav><a className="shoplink" href="#shop">Shop the art ↗</a></header>
  <section className="hero panel"><p className="eyebrow">A more meaningful kind of home</p><h1>Art for a<br/><i>softer home.</i></h1><p className="intro">Step inside our world of thoughtfully made printable art.<br/>Scroll to wander through the galleries.</p><div className="scrollhint"><span/>SCROLL TO EXPLORE</div><div className="hero-mark">01 / 05</div></section>
  {rooms.map((r,i)=><section className={`panel room-panel room-${i}`} id={i===0?"collections":undefined} key={r.id}><div className="panel-copy"><p className="eyebrow">{r.eyebrow}</p><h2>{r.title.split("\n").map((x,j)=><span key={j}>{x}<br/></span>)}</h2><p>{r.copy}</p><a className="outline-btn" href="#shop" onClick={(e)=>{e.preventDefault();goToCollection(i===0?"Hindu & Devotional":i===1?"Nursery":i===2?"Faith & Christian":i===3?"Modern Home & Quotes":"");}}>{r.cta} <b>↗</b></a><div className="room-count">0{i+1} <span>/</span> 05 &nbsp;·&nbsp; {r.name}</div></div><div className="wall-label">{r.name}<span>COZY VINTAGE VIBES COLLECTION</span></div></section>)}
  <button className="floating-cart" onClick={()=>setCartOpen(true)} aria-label="Open shopping cart"><img src="/muruga-cart.webp" alt="Child Murugan with a flower cart" /><span className="floating-cart-label"><span className="cart-icon">🛍</span> CART ({cartCount}) <b>↗</b></span></button>
  <section className="shop-section" id="shop"><div className="shop-heading"><p className="eyebrow">Shop the collection</p><h2>Art that feels <i>like home.</i></h2><p>Browse our Etsy-inspired catalog, powered by Supabase.</p><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search artwork, themes, titles…" aria-label="Search products"/></div><div className="product-grid">{products.filter(p=>!search||p.title.toLowerCase().includes(search.toLowerCase())||p.category.toLowerCase().includes(search.toLowerCase())||(p.description||"").toLowerCase().includes(search.toLowerCase())).map(p=><article className="product-card" key={p.id}><button className="product-image" onClick={()=>setSelected(p)}><img src={productImage(p)||"/placeholder-art.jpg"} alt={p.title}/><span>View details</span></button><h3>{p.title}</h3><p>{p.category}</p><div className="product-buy"><strong>{p.currency==="USD"?"$":p.currency+" "}{Number(p.price).toFixed(2)}</strong><button onClick={()=>addToCart(p)}>Add to cart +</button></div></article>)}</div></section>
  {selected&&<div className="store-overlay" onClick={()=>setSelected(null)}><article className="product-modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setSelected(null)} aria-label="Close product">×</button><img src={productImage(selected)} alt={selected.title}/><div className="modal-copy"><p className="eyebrow">{selected.category}</p><h2>{selected.title}</h2><strong>{selected.currency==="USD"?"$":selected.currency+" "}{Number(selected.price).toFixed(2)}</strong><p>{selected.description||"Beautiful printable artwork from Cozy Vintage Vibes. Please check the Etsy listing for full details and download formats."}</p><button className="gold-btn" onClick={()=>{addToCart(selected);setSelected(null);setCartOpen(true)}}>Add to cart</button><a href={selected.etsy_url||"https://www.etsy.com/shop/COZYVINTAGEVIBES"} target="_blank" rel="noreferrer">View Etsy listing ↗</a></div></article></div>}
  {cartOpen&&<div className="store-overlay cart-overlay" onClick={()=>setCartOpen(false)}><aside className="cart-drawer" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setCartOpen(false)}>×</button><p className="eyebrow">Your selections</p><h2>Shopping cart <small>({cartCount})</small></h2>{cart.length===0?<p>Your cart is waiting for a favorite piece.</p>:cart.map(x=><div className="cart-row" key={x.product.id}><img src={productImage(x.product)} alt=""/><div><strong>{x.product.title}</strong><p>{x.product.currency==="USD"?"$":x.product.currency+" "}{Number(x.product.price).toFixed(2)}</p><div className="qty"><button onClick={()=>changeQty(x.product.id,x.qty-1)}>−</button><span>{x.qty}</span><button onClick={()=>changeQty(x.product.id,x.qty+1)}>+</button><button className="remove" onClick={()=>changeQty(x.product.id,0)}>Remove</button></div></div></div>)}<div className="cart-total"><span>Subtotal</span><strong>${cartTotal.toFixed(2)}</strong></div><a className="gold-btn checkout-link" href="https://www.etsy.com/shop/COZYVINTAGEVIBES" target="_blank" rel="noreferrer">Continue to Etsy checkout ↗</a><p className="cart-note">This preview cart keeps selections while this page is open. Orders and secure payment are completed on Etsy.</p></aside></div>}
  <section className="end-panel" id="story"><p className="eyebrow">Bring the gallery home</p><h2>Find your favorite.<br/><i>Make it yours.</i></h2><p>Beautiful art. Instant downloads. A home that tells your story.</p><a className="gold-btn" href="https://www.etsy.com/shop/COZYVINTAGEVIBES">Shop on Etsy ↗</a><footer>© 2026 COZY VINTAGE VIBES LLC <span>Thoughtful art for meaningful spaces.</span></footer></section>
 </main>
}