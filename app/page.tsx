"use client";

import { useEffect, useMemo, useState } from "react";
import { createClient, SupabaseClient } from "@supabase/supabase-js";
import "./shop.css";

const etsyShop = "https://www.etsy.com/shop/COZYVINTAGEVIBES";
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
const supabase: SupabaseClient | null =
  supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;

type Product = {
  id: string;
  title: string;
  description: string | null;
  price: number;
  currency: string;
  category: string;
  image: string | null;
  images: string[] | null;
  etsy_url: string | null;
  tags: string[] | null;
  materials: string[] | null;
  sku: string | null;
  active: boolean;
};

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [section, setSection] = useState("All Products");
  const [cart, setCart] = useState<Product[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [detailProduct, setDetailProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let cancelled = false;
    async function loadProducts() {
      if (!supabase) {
        setLoadError("Supabase connection settings are missing. Add the public project URL and publishable key to your deployment environment.");
        setLoading(false);
        return;
      }
      const { data, error } = await supabase
        .from("products")
        .select("id,title,description,price,currency,category,image,images,etsy_url,tags,materials,sku,active")
        .eq("active", true)
        .order("sort_order", { ascending: true })
        .order("title", { ascending: true });
      if (cancelled) return;
      if (error) setLoadError("We couldn't load the collection. Please refresh in a moment.");
      else setProducts((data ?? []) as Product[]);
      setLoading(false);
    }
    loadProducts();
    return () => { cancelled = true; };
  }, []);

  const sections = useMemo(
    () => ["All Products", ...Array.from(new Set(products.map((p) => p.category).filter(Boolean))).sort()],
    [products]
  );
  const shown = useMemo(
    () => section === "All Products" ? products : products.filter((p) => p.category === section),
    [section, products]
  );
  const etsyLink = (p: Product) => p.etsy_url && p.etsy_url.includes("etsy.com/listing")
    ? p.etsy_url
    : etsyShop;

  return (
    <main className="store">
      <header className="top">
        <a className="brand" href="#">COZY <span>VINTAGE VIBES</span></a>
        <nav><a href="#shop">Shop</a><a href={etsyShop} target="_blank" rel="noreferrer">Etsy Store ↗</a><button className="cartBtn" onClick={() => setCartOpen(!cartOpen)}>Cart ({cart.length})</button></nav>
      </header>
      <section className="welcome">
        <p className="eyebrow">PRINTABLE ART • MADE WITH LOVE</p>
        <h1>Make your space<br/><em>feel like home.</em></h1>
        <p>Thoughtful digital wall art, cozy prints, and little things that make a room yours.</p>
        <a className="darkBtn" href="#shop">Explore the collection</a>
      </section>
      <section className="shop" id="shop">
        <aside><h2>Shop by section</h2>{sections.map(s => <button key={s} className={section === s ? "active" : ""} onClick={() => setSection(s)}>{s}<span>›</span></button>)}<a className="etsySide" href={etsyShop} target="_blank" rel="noreferrer">Visit our Etsy shop ↗</a></aside>
        <div className="catalog">
          <div className="catalogHead"><div><p className="eyebrow">OUR COLLECTION</p><h2>{section}</h2></div><span>{loading ? "Loading…" : `${shown.length} designs`}</span></div>
          {loading && <p>Loading products from our catalog…</p>}
          {!loading && loadError && <p role="alert">{loadError}</p>}
          {!loading && !loadError && shown.length === 0 && <p>Products will appear here as soon as they are available.</p>}
          <div className="grid">{shown.map(p => {
            const cover = p.image || p.images?.[0] || "";
            return <article className="product" key={p.id}>
              <button className="productImage imageButton" onClick={() => setDetailProduct(p)} aria-label={`View details for ${p.title}`}>
                {cover ? <img src={cover} alt={p.title} loading="lazy"/> : <span className="imageFallback">COZY VINTAGE VIBES</span>}
              </button>
              <p className="category">{p.category}</p><h3>{p.title}</h3>
              <button className="detailsLink" onClick={() => setDetailProduct(p)}>View product details</button>
              <div className="productFoot"><strong>{new Intl.NumberFormat("en-US", { style: "currency", currency: p.currency || "USD" }).format(Number(p.price || 0))}</strong><div className="actions"><a href={etsyLink(p)} target="_blank" rel="noreferrer">Buy on Etsy</a><button onClick={() => setCart(c => [...c, p])}>Add to Cart</button></div></div>
            </article>;
          })}</div>
        </div>
      </section>
      {detailProduct && <div className="modalBackdrop" role="presentation" onClick={() => setDetailProduct(null)}>
        <section className="productModal" role="dialog" aria-modal="true" aria-label={detailProduct.title} onClick={e => e.stopPropagation()}>
          <button className="modalClose" onClick={() => setDetailProduct(null)} aria-label="Close details">×</button>
          <div className="modalGallery">{(detailProduct.images?.length ? detailProduct.images : detailProduct.image ? [detailProduct.image] : []).map((src, i) => <img src={src} alt={`${detailProduct.title} image ${i + 1}`} key={src + i} loading="lazy"/>)}</div>
          <p className="category">{detailProduct.category}</p><h2>{detailProduct.title}</h2>
          <p className="modalPrice">{new Intl.NumberFormat("en-US", { style: "currency", currency: detailProduct.currency || "USD" }).format(Number(detailProduct.price || 0))}</p>
          <div className="description">{detailProduct.description || "Product description coming soon."}</div>
          {detailProduct.tags?.length ? <p className="tagList">Tags: {detailProduct.tags.join(" · ")}</p> : null}
          <div className="modalActions"><a href={etsyLink(detailProduct)} target="_blank" rel="noreferrer">Buy on Etsy</a><button onClick={() => { setCart(c => [...c, detailProduct]); setDetailProduct(null); }}>Add to Cart</button></div>
        </section>
      </div>}
      {cartOpen && <div className="cartPanel"><div className="cartTitle"><h2>Your cart</h2><button onClick={() => setCartOpen(false)}>×</button></div>{cart.length ? cart.map((p, i) => <div className="cartItem" key={p.id + i}><img src={p.image || p.images?.[0] || ""} alt=""/><span>{p.title}</span><b>{new Intl.NumberFormat("en-US", { style: "currency", currency: p.currency || "USD" }).format(Number(p.price || 0))}</b></div>) : <p>Your cart is empty.</p>}<p className="cartNote">Checkout is not connected yet. Buy on Etsy to complete your purchase.</p></div>}
      <footer><b>COZY VINTAGE VIBES LLC</b><span>Printable art for a home that feels like you.</span><a href={etsyShop} target="_blank" rel="noreferrer">Shop on Etsy ↗</a></footer>
    </main>
  );
}
