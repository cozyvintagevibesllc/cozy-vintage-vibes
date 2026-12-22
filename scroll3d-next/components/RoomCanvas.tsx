"use client";
import {Canvas,useFrame} from "@react-three/fiber";
import {Environment,ContactShadows} from "@react-three/drei";
import {useMemo,useRef} from "react";
import * as THREE from "three";
function ArtTexture({tone=0}:{tone?:number}){
 const texture=useMemo(()=>{const c=document.createElement("canvas");c.width=256;c.height=360;const x=c.getContext("2d")!;const palettes=[["#e8d8bd","#9c7153","#53634e","#c5a35e"],["#f0e4d5","#a9c1bc","#c9a3a1","#6c7772"],["#efe3d0","#8a674e","#bfa66c","#6e7861"],["#e9d9c4","#bd8e6d","#6f806d","#d1b76b"],["#e9dfcc","#7c7460","#c2a16c","#9b7868"]][tone%5];x.fillStyle="#e7d8c5";x.fillRect(0,0,256,360);x.fillStyle=palettes[0];x.fillRect(20,20,216,320);x.fillStyle=palettes[1];x.beginPath();x.ellipse(128,145,70,95,0,0,Math.PI*2);x.fill();x.fillStyle=palettes[2];x.beginPath();x.moveTo(35,300);x.quadraticCurveTo(90,170,150,280);x.quadraticCurveTo(205,180,225,300);x.fill();x.fillStyle=palettes[3];x.beginPath();x.arc(175,90,30,0,Math.PI*2);x.fill();x.strokeStyle=palettes[3];x.lineWidth=5;x.beginPath();x.moveTo(45,55);x.bezierCurveTo(90,90,160,20,210,70);x.stroke();return new THREE.CanvasTexture(c)},[tone]);
 return <meshStandardMaterial map={texture} roughness={0.8}/>;
}
function Frame({position,rotation=[0,0,0],tone=0}:{position:[number,number,number],rotation?:[number,number,number],tone?:number}){
 return <group position={position} rotation={rotation}>
  <mesh><boxGeometry args={[1.45,2.05,.13]}/><meshStandardMaterial color="#8b6744" roughness={.38}/></mesh>
  <mesh position={[0,0,.075]}><boxGeometry args={[1.27,1.87,.035]}/><ArtTexture tone={tone}/></mesh>
  <mesh position={[0,0,.105]}><boxGeometry args={[1.34,1.94,.025]}/><meshStandardMaterial color="#d7c5a5" metalness={.2} roughness={.35}/></mesh>
 </group>
}
function Gallery({progress}:{progress:number}){
 const camera=useRef<THREE.PerspectiveCamera>(null);
 useFrame(({camera:cam})=>{
  const z=2-progress*43; const x=Math.sin(progress*Math.PI*2)*.65;
  cam.position.lerp(new THREE.Vector3(x,1.65,z),.055);
  const lookZ=z-7; cam.lookAt(x*.45,1.65,lookZ);
 });
 return <group>
  <fog attach="fog" args={["#d7c6aa",9,55]}/>
  <mesh position={[0,-.15,-22]}><boxGeometry args={[9,.3,54]}/><meshStandardMaterial color="#c8b49a" roughness={.9}/></mesh>
  <mesh position={[0,3.3,-22]}><boxGeometry args={[9,.2,54]}/><meshStandardMaterial color="#eee4d5"/></mesh>
  <mesh position={[-4.4,1.6,-22]}><boxGeometry args={[.2,3.2,54]}/><meshStandardMaterial color="#e9dece"/></mesh>
  <mesh position={[4.4,1.6,-22]}><boxGeometry args={[.2,3.2,54]}/><meshStandardMaterial color="#e9dece"/></mesh>
  {Array.from({length:5},(_,i)=><group key={i} position={[0,0,-i*10-3]}>
   <Frame position={[-4.28,2.05,-1]} rotation={[0,-Math.PI/2,0]} tone={i}/>
   <Frame position={[-4.28,2.05,-4]} rotation={[0,-Math.PI/2,0]} tone={(i+1)%5}/>
   <Frame position={[4.28,2.05,-6]} rotation={[0,Math.PI/2,0]} tone={(i+2)%5}/>
   <Frame position={[4.28,2.05,-9]} rotation={[0,Math.PI/2,0]} tone={(i+3)%5}/>
   <mesh position={[0,1.2,-9.8]}><boxGeometry args={[2.4,.8,.7]}/><meshStandardMaterial color="#9a7857"/></mesh>
  </group>)}
  <ambientLight intensity={1.2}/><directionalLight position={[2,6,5]} intensity={2.4} castShadow/><pointLight position={[0,2,-12]} intensity={1.1} color="#ffe0a8"/><pointLight position={[0,2,-30]} intensity={1.1} color="#ffe0a8"/>
 </group>
}
export default function RoomCanvas({progress}:{progress:number}){return <Canvas camera={{position:[0,1.65,4],fov:55}} dpr={[1,1.6]} gl={{antialias:true,alpha:false}}><color attach="background" args={["#d7c6aa"]}/><Gallery progress={progress}/><Environment preset="apartment"/><ContactShadows position={[0,0,0]} opacity={.22} scale={12} blur={3}/></Canvas>}