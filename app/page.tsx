"use client";

import { useMemo, useState } from "react";
import "./shop.css";

const etsyShop = "https://www.etsy.com/shop/COZYVINTAGEVIBES";
const sections = ["All Products", "Devotional Art", "Nursery & Kids", "Vintage Wall Art", "Faith & Christian", "Home Decor", "Planners & Printables"];
const products = [
 {id:1,title:"Lord Murugan Peacock Wall Art",category:"Devotional Art",price:"$4.99",image:"https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=900&q=85",etsy:"https://www.etsy.com/shop/COZYVINTAGEVIBES"},
 {id:2,title:"Hindu Deities Gallery Print",category:"Devotional Art",price:"$4.99",image:"https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=900&q=85",etsy:"https://www.etsy.com/shop/COZYVINTAGEVIBES"},
 {id:3,title:"Vintage Route 66 Adventure Art",category:"Vintage Wall Art",price:"$4.99",image:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85",etsy:"https://www.etsy.com/shop/COZYVINTAGEVIBES"},
 {id:4,title:"Vintage Truck Wall Print",category:"Vintage Wall Art",price:"$4.99",image:"https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=900&q=85",etsy:"https://www.etsy.com/shop/COZYVINTAGEVIBES"},
 {id:5,title:"Little Dreamer Nursery Print",category:"Nursery & Kids",price:"$3.99",image:"https://images.unsplash.com/photo-151351 соглас?auto=format&fit=crop&w=900&q=85",etsy:etsyShop},
 {id:6,title:"Faith & Grace Printable Art",category:"Faith & Christian",price:"$4.99",image:"https://images.unsplash.com/photo-1507692049790-de58290a4334?auto=format&fit=crop&w=900&q=85",etsy:etsyShop},
 {id:7,title:"Cozy Kitchen Coffee Print",category:"Home Decor",price:"$3.99",image:"https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85",etsy:etsyShop},
 {id:8,title:"Weekly Home Planner Printable",category:"Planners & Printables",price:"$2.99",image:"https://images.unsplash.com/photo-1455390582262-044cweeney?auto=format&fit=crop&w=900&q=85",etsy:etsyShop}
];
export default function Home(){
 const [section,setSection]=useState("All Products"); const [cart,setCart]=useState<number[]>([]); const [cartOpen,setCartOpen]=useState(false);
 const shown=useMemo(()=>section==="All Products"?products:products.filter(p=>p.category===section),[section]);
 const cartProducts=products.filter(p=>cart.includes(p.id));
 return <main className="store">
  <header className="top"><a className="brand" href="#">COZY <span>VINTAGE VIBES</span></a><nav><a href="#shop">Shop</a><a href={etsyShop} target="_blank" rel="noreferrer">Etsy Store ↗</a><button className="cartBtn" onClick={()=>setCartOpen(!cartOpen)}>Cart ({cart.length})</button></nav></header>
  <section className="welcome"><p className="eyebrow">PRINTABLE ART • MADE WITH LOVE</p><h1>Make your space<br/><em>feel like home.</em></h1><p>Thoughtful digital wall art, cozy prints, and little things that make a room yours.</p><a className="darkBtn" href="#shop">Explore the collection</a></section>
  <section className="shop" id="shop"><aside><h2>Shop by section</h2>{sections.map(s=><button key={s} className={section===s?"active":""} onClick={()=>setSection(s)}>{s}<span>›</span></button>)}<a className="etsySide" href={etsyShop} target="_blank" rel="noreferrer">Visit our Etsy shop ↗</a></aside>
  <div className="catalog"><div className="catalogHead"><div><p className="eyebrow">OUR COLLECTION</p><h2>{section}</h2></div><span>{shown.length} designs</span></div><div className="grid">{shown.map(p=><article className="product" key={p.id}><a href={p.etsy} target="_blank" rel="noreferrer" className="productImage"><img src={p.image} alt={p.title}/></a><p className="category">{p.category}</p><h3>{p.title}</h3><div className="productFoot"><strong>{p.price}</strong><div className="actions"><a href={p.etsy} target="_blank" rel="noreferrer">Buy on Etsy</a><button onClick={()=>setCart(c=>[...c,p.id])}>Add to Cart</button></div></div></article>)}</div></div></section>
  {cartOpen&&<div className="cartPanel"><div className="cartTitle"><h2>Your cart</h2><button onClick={()=>setCartOpen(false)}>×</button></div>{cartProducts.length?cartProducts.map((p,i)=><div className="cartItem" key={i}><img src={p.image} alt=""/><span>{p.title}</span><b>{p.price}</b></div>):<p>Your cart is empty.</p>}<p className="cartNote">Checkout will be enabled in a later step.</p></div>}
  <footer><b>COZY VINTAGE VIBES LLC</b><span>Printable art for a home that feels like you.</span><a href={etsyShop} target="_blank" rel="noreferrer">Shop on Etsy ↗</a></footer>
 </main>
}