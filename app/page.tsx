"use client";

import { useEffect, useMemo, useState } from "react";
import { createClient, SupabaseClient } from "@supabase/supabase-js";
import "./shop.css";\nimport ShopAgent from "./ShopAgent";\nimport "./shop-agent.css";

const etsyShop = "https://www.etsy.com/shop/COZYVINTAGEVIBES";
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
const supabase: SupabaseClient | null = supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;

type Product = {
  id: string; title: string; description: string | null; price: number; currency: string;
  category: string; image: string | null; images: string[] | null; etsy_url: string | null;
  tags: string[] | null; materials: string[] | null; sku: string | null; active: boolean;
};

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [section, setSection] = useState("All Products");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");
  const [cart, setCart] = useState<Product[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [detailProduct, setDetailProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let cancelled = false;
    async function loadProducts() {
      if (!supabase) {
        setLoadError("Supabase connection settings are missing. Check the deployment environment.");
        setLoading(false); return;
      }
      const { data, error } = await supabase.from("products")
        .select("id,title,description,price,currency,category,image,images,etsy_url,tags,materials,sku,active")
        .eq("active", true).order("sort_order", { ascending: true }).order("title", { ascending: true });
      if (cancelled) return;
      if (error) setLoadError("We couldn't load the collection. Please refresh in a moment.");
      else setProducts((data ?? []) as Product[]);
      setLoading(false);
    }
    loadProducts();
    return () => { cancelled = true; };
  }, []);

  const shopSections = ["Religious", "T-shirts & Designs", "Nursery & Baby Gifts", "planner", "home wall art decor", "christian", "Coffee Mug", "Entrepreneurs Motivation", "Dads Day gift", "Photoframe", "stickers"];
  // Classify using product title, Etsy category, and tags only.
  // Long descriptions include generic gift/decor terms that caused false matches.
  const productSection = (p: Product) => {
    const title = (p.title || "").toLowerCase();
    const category = (p.category || "").toLowerCase();
    const tags = (p.tags ?? []).join(" ").toLowerCase();
    const text = title + " " + tags;

    // Product format wins before broad themes (e.g. devotional stickers).
    if (/sticker|decal|uv dtf/.test(title) || /sticker|decal|uv_dtf/.test(tags)) return "stickers";
    if (/ceramic mug|coffee mug|mug|cup/.test(title)) return "Coffee Mug";
    if (/savings challenge|budget planner|budget pdf|tracker|100 envelope|no spend|finance planner|goal sheet/.test(title)) return "planner";
    if (/t-shirt|t shirt|graphic tee|tee|sweatshirt|hoodie|shirt design|printable png/.test(title)) return "T-shirts & Designs";
    if (/vanity plate|dad|father|fathers day|father's day|daddy|grandpa|farmer dad|truck driver dad/.test(title)) return "Dads Day gift";
    if (/entrepreneur|handle your business|business like a boss|business motivation|boss babe|girl boss|own your vibe/.test(title)) return "Entrepreneurs Motivation";
    if (/photo frame|photoframe|framed poster|framed print/.test(title)) return "Photoframe";
    if (/christian|jesus|bible verse|scripture|hebrews|faith over fear|fruit of the spirit|lion of judah/.test(text) || category === "faith & grace") return "christian";
    if (/nursery|baby girl|newborn|infant|woodland nursery|mother and child|baby shower|kids room/.test(title) || (category === "nursery" && !/krishna/.test(title))) return "Nursery & Baby Gifts";
    if (/hindu|murugan|ganesha|ganesh|vinayagar|lakshmi|balaji|shiva|krishna|hanuman|durga|sai baba|pooja|devotional|religious|goddess|buddha|temple|spiritual|ayyappa|meenakshi|nataraja|venkateshwara/.test(text) || category === "devotional gallery") return "Religious";
    return "home wall art decor";
  };
  const categorized = useMemo(() => products.map(p => ({ ...p, category: productSection(p) })), [products]);
  const sections = useMemo(() => ["All Products", ...shopSections], []);
  const shown = useMemo(() => {
    let list = section === "All Products" ? [...categorized] : categorized.filter(p => p.category === section);
    const q = search.trim().toLowerCase();
    if (q) list = list.filter(p => [p.title, p.description, p.category, ...(p.tags ?? [])].some(v => String(v ?? "").toLowerCase().includes(q)));
    if (sort === "price-low") list.sort((a,b) => Number(a.price) - Number(b.price));
    if (sort === "price-high") list.sort((a,b) => Number(b.price) - Number(a.price));
    if (sort === "name") list.sort((a,b) => a.title.localeCompare(b.title));
    return list;
  }, [section, categorized, search, sort]);
  const featuredCategories = ["home wall art decor", "Nursery & Baby Gifts", "Religious", "Coffee Mug"];
  const categoryHighlights = useMemo(() => featuredCategories.map(category => ({
    category, product: categorized.find(p => p.category === category)
  })).filter(x => x.product), [categorized]);
  const heroProduct = categorized.find(p => p.category === "home wall art decor") || categorized.find(p => p.category === "Nursery & Baby Gifts") || products[0];
  const etsyLink = (p: Product) => p.etsy_url && p.etsy_url.includes("etsy.com/listing") ? p.etsy_url : etsyShop;
  const money = (p: Product) => new Intl.NumberFormat("en-US", { style: "currency", currency: p.currency || "USD" }).format(Number(p.price || 0));
  const addToCart = (p: Product) => setCart(c => [...c, p]);

  return (
    <main className="store">
      <div className="announcement">A little art. A lot of heart. · Discover something lovely for your home</div>
      <header className="top">
        <a className="brand" href="#" aria-label="Cozy Vintage Vibes LLC home"><img src="/logo/cvvlogo.png" alt="Cozy Vintage Vibes LLC circular lotus seal logo" /><span className="brandName">COZY VINTAGE VIBES<small>LLC · PRINTABLE ART & HOME DECOR</small></span></a>
        <nav><a href="#collections">Collections</a><a href="#shop">Shop all</a><a href={etsyShop} target="_blank" rel="noreferrer">Etsy Store ↗</a><a href="#about">About</a><a href="#policies">Policies</a><a href="#reviews">Reviews</a></nav>
      </header>
      <section className="welcome">
        <div className="heroCopy"><p className="eyebrow">ART FOR THE EVERYDAY MAGIC</p>
          <h1>Make your space<br/><em>feel like home.</em></h1>
          <p>Thoughtful wall art, meaningful prints, and little details that make a room feel uniquely yours.</p>
          <div className="heroActions"><a className="darkBtn" href="#shop">Shop the collection</a><a className="textBtn" href="#collections">Find your style ↗</a></div>
          <div className="heroNote"><span>✦ Thoughtfully curated</span><span>✦ Easy Etsy checkout</span></div>
        </div>
        <div className="heroArt"><div className="heroFrame"><img src={heroProduct?.image || heroProduct?.images?.[0] || ""} alt={heroProduct?.title || "Curated artwork"} /></div><span className="heroStamp">A HOME<br/>FULL OF<br/><em>HEART</em></span></div>
      </section>
      <section className="collectionIntro" id="collections"><div><p className="eyebrow">A COLLECTION FOR EVERY CORNER</p><h2>Find a little <em>inspiration.</em></h2></div><p>From soulful devotional art to sweet nursery prints, discover pieces made to bring warmth and personality to your space.</p></section>
      <section className="categoryTiles">{categoryHighlights.map(({category,product},i) => <button className="categoryTile" key={category} onClick={() => {setSection(category);document.getElementById("shop")?.scrollIntoView({behavior:"smooth"});}}>
        <img src={product?.image || product?.images?.[0] || ""} alt="" loading="lazy"/><span className="tileShade"/><span className="tileText"><small>EXPLORE {String(i+1).padStart(2,"0")}</small><b>{category}</b><i>Shop collection ↗</i></span>
      </button>)}</section>
      <section className="shop" id="shop">
        <aside><h2>Shop by category</h2>{sections.map(s => <button key={s} className={section === s ? "active" : ""} onClick={() => setSection(s)}>{s}<span>›</span></button>)}<a className="etsySide" href={etsyShop} target="_blank" rel="noreferrer">Visit our Etsy shop ↗</a></aside>
        <div className="catalog">
          <div className="catalogHead"><div><p className="eyebrow">THE SHOP</p><h2>{section}</h2></div><span>{loading ? "Loading…" : `${shown.length} designs`}</span></div>
          <div className="catalogTools"><label className="searchBox"><span>⌕</span><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search artwork, themes, collections…" aria-label="Search products"/></label><select value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort products"><option value="featured">Sort: Featured</option><option value="name">Name: A–Z</option><option value="price-low">Price: Low to high</option><option value="price-high">Price: High to low</option></select></div>
          {loading && <p>Loading products from our catalog…</p>}{!loading && loadError && <p role="alert">{loadError}</p>}{!loading && !loadError && shown.length === 0 && <p className="emptyState">No designs found. Try another search or category.</p>}
          <div className="grid">{shown.map(p => {const cover = p.image || p.images?.[0] || "";return <article className="product" key={p.id}>
            <button className="productImage imageButton" onClick={() => setDetailProduct(p)} aria-label={`View details for ${p.title}`}>{cover ? <img src={cover} alt={p.title} loading="lazy"/> : <span className="imageFallback">COZY VINTAGE VIBES</span>}<span className="quickView">Quick view +</span></button>
            <p className="category">{p.category}</p><h3>{p.title}</h3><button className="detailsLink" onClick={() => setDetailProduct(p)}>View details ↗</button>
            <div className="productFoot"><strong>{money(p)}</strong><div className="actions"><a className="buyEtsy" href={etsyLink(p)} target="_blank" rel="noreferrer">Buy on Etsy ↗</a></div></div>
          </article>;})}</div>
        </div>
      </section>
      <section className="brandStory"><div className="storyLogoWrap"><img className="brandStoryLogo" src="/logo/cvvlogo.png" alt="Cozy Vintage Vibes LLC original lotus seal logo" /></div><div><p className="eyebrow">A LITTLE ART. A LOT OF HEART.</p><h2>Thoughtful pieces.<br/><em>Beautifully yours.</em></h2><p>Discover meaningful wall art, cozy home accents, and thoughtful gifts curated to bring warmth and personality to everyday spaces.</p><a className="darkBtn etsyDiscover" href={etsyShop} target="_blank" rel="noreferrer">Explore our Etsy boutique <span>↗</span></a></div></section>
      <section className="reviewsSection" id="reviews">
        <div className="reviewsHeader"><div><p className="eyebrow">KIND WORDS FROM OUR CUSTOMERS</p><h2>Little prints.<br/><em>Lovely reviews.</em></h2></div><div className="reviewScore"><strong>4.6 <span>★★★★★</span></strong><small>Shop rating on Etsy · 7 reviews</small></div></div>
        <div className="reviewsGrid">
          <article className="reviewCard"><div className="reviewStars">★★★★★</div><blockquote>“Really helpful, and fast service, will definitely recommend.”</blockquote><p className="reviewer">Vinit <span>· May 2026</span></p><small>Customer service</small></article>
          <article className="reviewCard"><div className="reviewStars">★★★★★</div><blockquote>“Customer service is very good. Highly recommended”</blockquote><p className="reviewer">Shini <span>· April 2026</span></p><small>Customer service</small></article>
          <article className="reviewCard"><div className="reviewStars">★★★★★</div><blockquote>“Download quality was good, it printed well”</blockquote><p className="reviewer">PRABHU <span>· March 2026</span></p><small>Digital print quality</small></article>
          <article className="reviewCard"><div className="reviewStars">★★★★★</div><blockquote>“Quality HD image with multiple aspect ratio. Happy to hang it in entryway. Perfect spot! Would recommend others to try it. Good service overall.👍”</blockquote><p className="reviewer">Karthik <span>· January 2026</span></p><small>Lord Murugan art print</small></article>
          <article className="reviewCard"><div className="reviewStars">★★★★★</div><blockquote>“I'm incredibly happy with this purchase and would highly recommend the creator's work. Worth buying. I love it. 😍”</blockquote><p className="reviewer">vittobhan <span>· January 2026</span></p><small>Relax You’re Home wall art</small></article>
          <article className="reviewCard"><div className="reviewStars">★★★★★</div><blockquote>“Nice quality and exactly fitting most sizes. Multiple files with multiple images and sizes.”</blockquote><p className="reviewer">M <span>· December 2025</span></p><small>Floral watercolor wall art</small></article>
        </div>
        <p className="reviewsFootnote">Customer comments and shop rating are from Etsy. <a href="https://www.etsy.com/shop/COZYVINTAGEVIBES?ref=dashboard-header&section_id=58045653#reviews" target="_blank" rel="noreferrer">Read all reviews on Etsy ↗</a></p>
      </section>
      <section className="shopInfoSections" id="about">
        <article className="shopInfoCard"><p className="eyebrow">OUR STORY · ETSY SHOP ABOUT</p><h2>Welcome to <em>Cozy Vintage Vibes.</em></h2><p>Thanks so much for checking out our shop. We are a budding small business. We began by creating digital prints in 2025. All of the art you see in my shop is thoughtfully and originally designed by myself. Take a look around and enjoy if you like.</p><a href="https://www.etsy.com/shop/COZYVINTAGEVIBES?ref=dashboard-header&section_id=58045653#about" target="_blank" rel="noreferrer">Read our About page on Etsy ↗</a></article>
        <article className="shopInfoCard" id="policies"><p className="eyebrow">SHOP POLICIES · ETSY</p><h2>Good to know <em>before you shop.</em></h2><div className="policyList"><div><h3>Digital downloads</h3><p>Instant-download files are available after payment is confirmed. Check each listing for the included formats and product details.</p></div><div><h3>Shipping & customs</h3><p>See individual listing details for estimated delivery. Buyers outside the US may be responsible for import duties or taxes; customs delays are outside the shop's control.</p></div><div><h3>Payments</h3><p>Etsy handles checkout securely and shops do not receive your full credit-card information.</p></div><div><h3>Returns & cancellations</h3><p>Review listing details for return or exchange eligibility. Cancellations are not accepted. Contact the seller through Etsy if there's an issue with an order.</p></div><div><h3>Artwork use</h3><p>Artwork is authorized for personal use only. Modifying, using commercially, or reselling it digitally or in print is prohibited. CozyVintageVibes is not a public-domain source.</p></div></div><a href="https://www.etsy.com/shop/COZYVINTAGEVIBES?ref=dashboard-header&section_id=58045653#policies" target="_blank" rel="noreferrer">View complete shop policies on Etsy ↗</a></article>
      </section>
      <section className="newsletterNote"><p className="eyebrow">YOUR NEXT FAVORITE PRINT IS WAITING</p><h2>Make room for <em>something lovely.</em></h2><a className="darkBtn" href="#shop">Browse all {products.length} designs</a></section>
      {detailProduct && <div className="modalBackdrop" role="presentation" onClick={() => setDetailProduct(null)}><section className="productModal" role="dialog" aria-modal="true" aria-label={detailProduct.title} onClick={e => e.stopPropagation()}><button className="modalClose" onClick={() => setDetailProduct(null)} aria-label="Close details">×</button>
        <div className="modalGallery">{(detailProduct.images?.length ? detailProduct.images : detailProduct.image ? [detailProduct.image] : []).map((src,i)=><img src={src} alt={`${detailProduct.title} image ${i+1}`} key={src+i} loading="lazy"/>)}</div><p className="category">{detailProduct.category}</p><h2>{detailProduct.title}</h2><p className="modalPrice">{money(detailProduct)}</p><div className="description">{detailProduct.description || "Product description coming soon."}</div>{detailProduct.tags?.length ? <p className="tagList">Tags: {detailProduct.tags.join(" · ")}</p> : null}<div className="modalActions"><a href={etsyLink(detailProduct)} target="_blank" rel="noreferrer">Buy on Etsy ↗</a></div>
      </section></div>}
      {cartOpen && <div className="cartPanel"><div className="cartTitle"><h2>Your bag</h2><button onClick={() => setCartOpen(false)}>×</button></div>{cart.length ? cart.map((p,i)=><div className="cartItem" key={p.id+i}><img src={p.image || p.images?.[0] || ""} alt=""/><span>{p.title}</span><b>{money(p)}</b></div>) : <p>Your bag is empty.</p>}<p className="cartNote">Online checkout isn't connected yet. Visit Etsy to complete your purchase securely.</p><a className="cartEtsy" href={etsyShop} target="_blank" rel="noreferrer">Continue shopping on Etsy ↗</a></div>}
      <a className="floatingMurugaCart" href="#shop" aria-label="Browse Cozy Vintage Vibes collection">
        <img src="/logo/Child%20Muruga%20with%20Floral%20Peacock%20Cart.png" alt="Child Muruga with Floral Peacock Cart" />
      </a>
      <ShopAgent />\n      <footer><div className="footerBrand"><img src="/logo/cvvlogo.png" alt="Cozy Vintage Vibes LLC original lotus seal logo" /></div><span>Printable art for a home that feels like you.</span><div><a href={etsyShop} target="_blank" rel="noreferrer">Visit our Etsy boutique ↗</a><a href="#about">About us</a><a href="#policies">Shop policies</a><a href="#reviews">Customer reviews</a><a href="#shop">Browse Collection</a></div><small>© {new Date().getFullYear()} Cozy Vintage Vibes. Made with love.</small></footer>
    </main>
  );
}
