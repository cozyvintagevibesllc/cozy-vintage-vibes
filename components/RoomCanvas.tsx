"use client";
import {Canvas,useFrame} from "@react-three/fiber";
import {Environment,useTexture} from "@react-three/drei";
import {useRef} from "react";
import * as THREE from "three";
import type {StoreProduct} from "../lib/products";
function Frame({position,rotation=[0,0,0],product,onSelect}:{position:[number,number,number],rotation?:[number,number,number],product:StoreProduct,onSelect:(product:StoreProduct)=>void}){\n const image=product.image||"";const title=product.title;
 const texture=useTexture(image);texture.colorSpace=THREE.SRGBColorSpace;texture.anisotropy=4;
 return <group position={position} rotation={rotation}>
  <mesh position={[0,0,-.025]}><boxGeometry args={[1.55,2.15,.12]}/><meshStandardMaterial color="#795735" roughness={.55}/></mesh>
  <mesh position={[0,0,.045]} onClick={(e)=>{e.stopPropagation();onSelect(product)}} onPointerOver={()=>{document.body.style.cursor="pointer"}} onPointerOut={()=>{document.body.style.cursor="auto"}}><planeGeometry args={[1.35,1.95]}/><meshBasicMaterial map={texture} toneMapped={false}/></mesh>
  <mesh position={[0,1.02,.07]}><boxGeometry args={[1.55,.09,.055]}/><meshStandardMaterial color="#d7c5a5" roughness={.55}/></mesh>
  <mesh position={[0,-1.02,.07]}><boxGeometry args={[1.55,.09,.055]}/><meshStandardMaterial color="#d7c5a5" roughness={.55}/></mesh>
  <mesh position={[-.73,0,.07]}><boxGeometry args={[.09,1.95,.055]}/><meshStandardMaterial color="#d7c5a5" roughness={.55}/></mesh>
  <mesh position={[.73,0,.07]}><boxGeometry args={[.09,1.95,.055]}/><meshStandardMaterial color="#d7c5a5" roughness={.55}/></mesh>
 </group>
}
function Gallery({progress,products,onSelect}:{progress:number,products:StoreProduct[],onSelect:(product:StoreProduct)=>void}){
 const last=useRef(0);
 useFrame(({camera:cam})=>{
  const p=THREE.MathUtils.clamp(progress,0,1);const z=3-p*43;const x=Math.sin(p*Math.PI*2)*.45;
  // Keep camera exactly synchronized with scroll progress; avoid delayed lerp jitter.
  cam.position.set(x,1.65,z);cam.lookAt(x*.4,1.65,z-7);last.current=p;
 });
 const byCategory=(name:string)=>products.filter(p=>p.category===name&&p.image);
 const fallback=products.filter(p=>p.image);
 const rooms=["Devotional Gallery","Nursery","Faith & Grace","Warm Home Studio","Curated Finds"];
 const itemsFor=(name:string)=>byCategory(name).length?byCategory(name):fallback;
 return <group>
  <fog attach="fog" args={["#d7c6aa",12,60]}/>
  <mesh position={[0,-.15,-22]}><boxGeometry args={[9,.3,54]}/><meshStandardMaterial color="#c8b49a" roughness={.9}/></mesh>
  <mesh position={[0,3.3,-22]}><boxGeometry args={[9,.2,54]}/><meshStandardMaterial color="#eee4d5" roughness={.9}/></mesh>
  <mesh position={[-4.4,1.6,-22]}><boxGeometry args={[.2,3.2,54]}/><meshStandardMaterial color="#e9dece" roughness={.9}/></mesh>
  <mesh position={[4.4,1.6,-22]}><boxGeometry args={[.2,3.2,54]}/><meshStandardMaterial color="#e9dece" roughness={.9}/></mesh>
  {Array.from({length:5},(_,i)=>{const list=itemsFor(rooms[i]);const a=list[(i*4)%list.length],b=list[(i*4+1)%list.length],c=list[(i*4+2)%list.length],d=list[(i*4+3)%list.length];return <group key={i} position={[0,0,-i*10-3]}>
   {a?.image&&<Frame position={[-4.28,2.05,-1]} rotation={[0,-Math.PI/2,0]} product={a} onSelect={onSelect}/>}
   {b?.image&&<Frame position={[-4.28,2.05,-4]} rotation={[0,-Math.PI/2,0]} product={b} onSelect={onSelect}/>}
   {c?.image&&<Frame position={[4.28,2.05,-6]} rotation={[0,Math.PI/2,0]} product={c} onSelect={onSelect}/>}
   {d?.image&&<Frame position={[4.28,2.05,-9]} rotation={[0,Math.PI/2,0]} product={d} onSelect={onSelect}/>}
   <mesh position={[0,1.2,-9.8]}><boxGeometry args={[2.4,.8,.7]}/><meshStandardMaterial color="#9a7857" roughness={.7}/></mesh>
  </group>})}
  <ambientLight intensity={1.4}/><directionalLight position={[2,6,5]} intensity={2}/><pointLight position={[0,2,-12]} intensity={1.1} color="#ffe0a8"/><pointLight position={[0,2,-30]} intensity={1.1} color="#ffe0a8"/>
 </group>
}
export default function RoomCanvas({progress,products,onSelect}:{progress:number,products:StoreProduct[],onSelect:(product:StoreProduct)=>void}){return <Canvas camera={{position:[0,1.65,4],fov:55}} dpr={[1,1.25]} gl={{antialias:true,alpha:false,powerPreference:"high-performance"}}><color attach="background" args={["#d7c6aa"]}/><Gallery progress={progress} products={products} onSelect={onSelect}/><Environment preset="apartment"/></Canvas>}