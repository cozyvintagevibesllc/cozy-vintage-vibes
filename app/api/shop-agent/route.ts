import { NextResponse } from "next/server";
const supabaseUrl=process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY||process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const openAiKey=process.env.OPENAI_API_KEY;
type Product={id:string;title:string;description:string|null;price:number;currency:string;category:string;image:string|null;images:string[]|null;etsy_url:string|null;tags:string[]|null;active:boolean};
const shopUrl="https://www.etsy.com/shop/COZYVINTAGEVIBES";
function link(p:Product){return p.etsy_url?.includes("etsy.com/listing")?p.etsy_url:shopUrl}
function localReply(message:string,products:Product[]){
 const q=message.toLowerCase(),words=q.split(/[^a-z0-9]+/).filter(w=>w.length>2);
 let matches=products.filter(p=>words.some(w=>[p.title,p.category,p.description,...(p.tags||[])].join(" ").toLowerCase().includes(w)));
 const budget=q.match(/(?:under|below|less than|budget(?: of)?|\$)\s*\$?(\d+(?:\.\d+)?)/);if(budget)matches=matches.filter(p=>Number(p.price)<=Number(budget[1]));
 if(/nursery|baby|newborn|kids/.test(q))matches=matches.filter(p=>/nursery|baby|kids|child/i.test(p.title+" "+p.category+" "+(p.tags||[]).join(" ")));
 if(/murugan|pooja|devotional|hindu|spiritual|religious/.test(q))matches=matches.filter(p=>/murugan|pooja|devotional|hindu|spiritual|religious|lakshmi|shiva|krishna|ganesh/i.test(p.title+" "+p.category+" "+(p.tags||[]).join(" ")));
 if(/coffee|mug/.test(q))matches=matches.filter(p=>/mug|coffee/i.test(p.title+" "+p.category));
 matches=matches.slice(0,6);
 const greeting=/^(hi|hello|hey|good morning|good evening)\b/.test(q);
 const answer=greeting?"Hello, lovely shopper! 🌿 I'm the Cozy Vintage Vibes shopping assistant. Tell me what room, theme, or gift you're looking for, and I'll find artwork from our collection.":matches.length?"Here are a few designs from our shop that may fit what you're looking for. You can open a product or visit Etsy to see full listing details. 🌼":"I can help you explore devotional art, nursery prints, home wall decor, mugs, planners, stickers, and gifts. Try describing a theme, room, recipient, or budget. For accurate product details and checkout, our Etsy shop is here: "+shopUrl;
 return {answer,products:matches.map(p=>({...p,etsy_url:link(p)}))};
}
export async function POST(req:Request){
 try{
  const body=await req.json(),message=String(body.message||"").trim();
  if(!message||message.length>600)return NextResponse.json({error:"Please enter a short shopping question."},{status:400});
  let products:Product[]=[];
  if(supabaseUrl&&supabaseKey){const url=new URL("/rest/v1/products",supabaseUrl);url.searchParams.set("select","id,title,description,price,currency,category,image,images,etsy_url,tags,active");url.searchParams.set("active","eq.true");url.searchParams.set("limit","108");const r=await fetch(url,{headers:{apikey:supabaseKey,Authorization:"Bearer "+supabaseKey},cache:"no-store"});if(r.ok)products=await r.json();}
  if(!products.length)return NextResponse.json({answer:"I can't reach our live catalog at the moment. Please browse the collection or visit our Etsy shop: "+shopUrl,products:[]});
  if(openAiKey){const catalog=products.map(p=>({id:p.id,title:p.title,category:p.category,price:p.price,currency:p.currency,description:p.description,tags:p.tags,image:p.image,etsy_url:link(p)}));const ai=await fetch("https://api.openai.com/v1/chat/completions",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+openAiKey},body:JSON.stringify({model:process.env.SHOP_AGENT_MODEL||"gpt-4.1-mini",temperature:0.4,max_tokens:450,messages:[{role:"system",content:"You are the friendly Cozy Vintage Vibes LLC AI shopping guide. Recommend products ONLY from the supplied live catalog. Never invent items, prices, product specs, availability, or store policies. Answer warmly and concisely. For recommendations, choose up to 4 catalog products and include exact titles. If asked outside catalog knowledge, direct shoppers to Etsy. Output JSON only: {answer:string, productIds:string[]}. productIds must be existing IDs and at most 4."},{role:"user",content:JSON.stringify({question:message,catalog})}]})});if(ai.ok){const data=await ai.json();const raw=String(data.choices?.[0]?.message?.content||"");try{const parsed=JSON.parse(raw.replace(/^\`\`\`json\s*/,"").replace(/\`\`\`$/,""));const chosen=products.filter(p=>parsed.productIds?.includes(p.id)).slice(0,4);return NextResponse.json({answer:String(parsed.answer||"Here are some ideas from our collection."),products:chosen.map(p=>({...p,etsy_url:link(p)}))})}catch{}}}
  return NextResponse.json(localReply(message,products));
 }catch{return NextResponse.json({answer:"Sorry, my shopping assistant had a little hiccup. Browse the collection or visit Etsy and I'll be here to help.",products:[]})}
}