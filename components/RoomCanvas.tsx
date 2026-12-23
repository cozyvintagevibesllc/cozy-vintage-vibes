"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";
import type { StoreProduct } from "../lib/products";

const productImage=(p:StoreProduct)=>p.image || (Array.isArray(p.images)?p.images[0]:"") || "";

function Frame({position,product,onSelect}:{position:[number,number,number],product:StoreProduct,onSelect:(product:StoreProduct)=>void}){
 const image=productImage(product);
 return <group position={position}>
  <mesh position={[0,0,-.08]}><boxGeometry args={[1.6,2.18,.16]}/><meshStandardMaterial color="#795735" roughness={.55}/></mesh>
  {image ? <mesh position={[0,0,.012]} onClick={(e)=>{e.stopPropagation();onSelect(product)}} onPointerOver={()=>{document.body.style.cursor="pointer"}} onPointerOut={()=>{document.body.style.cursor="auto"}}>
    <planeGeometry args={[1.38,1.96]}/><meshBasicMaterial color="#ffffff" toneMapped={false}/>
    <Artwork image={image}/>
  </mesh> : <mesh position={[0,0,.012]}><planeGeometry args={[1.38,1.96]}/><meshBasicMaterial color="#d7c5a5"/></mesh>}
  <mesh position={[0,1.04,.04]}><boxGeometry args={[1.6,.1,.1]}/><meshStandardMaterial color="#d7c5a5"/></mesh>
  <mesh position={[0,-1.04,.04]}><boxGeometry args={[1.6,.1,.1]}/><meshStandardMaterial color="#d7c5a5"/></mesh>
  <mesh position={[-.75,0,.04]}><boxGeometry args={[.1,2,.1]}/><meshStandardMaterial color="#d7c5a5"/></mesh>
  <mesh position={[.75,0,.04]}><boxGeometry args={[.1,2,.1]}/><meshStandardMaterial color="#d7c5a5"/></mesh>
 </group>
}
function Artwork({image}:{image:string}){
 const texture=useRef<THREE.Texture|null>(null);
 const material=useRef<THREE.MeshBasicMaterial>(null);
 // A dedicated child mesh avoids trying to put a component inside mesh's geometry/material slots.
 return <ArtworkTexture image={image}/>
}
function ArtworkTexture({image}:{image:string}){
 const tex=THREE.TextureLoader?new THREE.TextureLoader().load(image):null;
 if(tex){tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=4;}
 return <mesh position={[0,0,.001]}><planeGeometry args={[1.34,1.92]}/><meshBasicMaterial map={tex} toneMapped={false}/></mesh>
}
function Gallery({progress,products,onSelect}:{progress:number,products:StoreProduct[],onSelect:(product:StoreProduct)=>void}){
 const cameraTarget=useRef(new THREE.Vector3());
 useFrame(({camera})=>{
  const p=THREE.MathUtils.clamp(progress,0,1);const z=3-p*43;const x=Math.sin(p*Math.PI*2)*.35;
  camera.position.set(x,1.65,z);cameraTarget.current.set(x*.4,1.65,z-7);camera.lookAt(cameraTarget.current);
 });
 const filtered=(name:string)=>products.filter(p=>p.category?.toLowerCase().includes(name)&&(productImage(p)));
 const fallback=products.filter(p=>productImage(p));
 const rooms=["devotional","nursery","faith","home",""];
 const picks=(name:string)=>filtered(name).length?filtered(name):fallback;
 return <group>
  <fog attach="fog" args={["#d7c6aa",12,60]}/>
  <mesh position={[0,-.15,-22]}><boxGeometry args={[9,.3,54]}/><meshStandardMaterial color="#c8b49a" roughness={.9}/></mesh>
  <mesh position={[0,3.3,-22]}><boxGeometry args={[9,.2,54]}/><meshStandardMaterial color="#eee4d5" roughness={.9}/></mesh>
  <mesh position={[-4.4,1.6,-22]}><boxGeometry args={[.2,3.2,54]}/><meshStandardMaterial color="#e9dece" roughness={.9}/></mesh>
  <mesh position={[4.4,1.6,-22]}><boxGeometry args={[.2,3.2,54]}/><meshStandardMaterial color="#e9dece" roughness={.9}/></mesh>
  {Array.from({length:5},(_,i)=>{const list=picks(rooms[i]);return <group key={i} position={[0,0,-i*10-3]}>
   {list.length>0&&[0,1,2,3].map((n)=><Frame key={n} position={[[-2.05,2.05,-9.65],[0,2.05,-9.65],[2.05,2.05,-9.65],[0,2.05,-7.1]][n] as [number,number,number]} product={list[(i*4+n)%list.length]} onSelect={onSelect}/>)}
   <mesh position={[0,1.2,-5.8]}><boxGeometry args={[2.4,.8,.7]}/><meshStandardMaterial color="#9a7857" roughness={.7}/></mesh>
  </group>})}
  <ambientLight intensity={1.4}/><directionalLight position={[2,6,5]} intensity={2}/><pointLight position={[0,2,-12]} intensity={1.1} color="#ffe0a8"/><pointLight position={[0,2,-30]} intensity={1.1} color="#ffe0a8"/>
 </group>
}
export default function RoomCanvas({progress,products,onSelect}:{progress:number,products:StoreProduct[],onSelect:(product:StoreProduct)=>void}){return <Canvas camera={{position:[0,1.65,4],fov:55}} dpr={[1,1.25]} gl={{antialias:true,alpha:false,powerPreference:"high-performance"}}><color attach="background" args={["#d7c6aa"]}/><Gallery progress={progress} products={products} onSelect={onSelect}/><Environment preset="apartment"/></Canvas>}
