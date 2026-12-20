import React,{useEffect,useMemo,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import * as THREE from 'three';
import catalog from './catalog.json';
import './style.css';

const categories=['All Art','Hindu & Devotional','Nursery & Kids','Faith & Christian','Modern Home & Quotes','Art & Decor'];
const roomDefs=[
 {name:'Devotional Gallery',sub:'Sacred art & timeless blessings',cat:'Hindu & Devotional',color:'#c99e70',angle:0},
 {name:'Little Dreamers',sub:'Gentle art for growing hearts',cat:'Nursery & Kids',color:'#c8b9a8',angle:Math.PI*2/5},
 {name:'Faith & Grace',sub:'Peace, hope & heartfelt faith',cat:'Faith & Christian',color:'#a8b7a7',angle:Math.PI*4/5},
 {name:'Warm Home Studio',sub:'Art that makes a house feel home',cat:'Modern Home & Quotes',color:'#c8b99d',angle:Math.PI*6/5},
 {name:'Curated Finds',sub:'A little vintage, a little wonder',cat:'Art & Decor',color:'#d7b8a1',angle:Math.PI*8/5}
];
function App(){
 const mount=useRef(null),[cat,setCat]=useState('All Art'),[selected,setSelected]=useState(null),[search,setSearch]=useState(''),[walk,setWalk]=useState(false),[room,setRoom]=useState('All Rooms');
 const products=useMemo(()=>catalog.filter(p=>(cat==='All Art'||p.category===cat)&&p.title.toLowerCase().includes(search.toLowerCase())),[cat,search]);
 useEffect(()=>{
  const el=mount.current;if(!el)return;
  const scene=new THREE.Scene();scene.background=new THREE.Color('#efcba4');scene.fog=new THREE.Fog('#efcba4',32,82);
  const camera=new THREE.PerspectiveCamera(65,el.clientWidth/el.clientHeight,.1,120);camera.position.set(0,2.1,19);camera.rotation.order='YXZ';
  const renderer=new THREE.WebGLRenderer({antialias:true,alpha:false});renderer.setSize(el.clientWidth,el.clientHeight);renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.1;el.appendChild(renderer.domElement);
  scene.add(new THREE.HemisphereLight('#fff4df','#5b7779',2.1));
  const sun=new THREE.DirectionalLight('#ffd29a',3.3);sun.position.set(-15,22,10);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);scene.add(sun);
  const warm=new THREE.PointLight('#ffbd78',1.1,42);warm.position.set(0,7,0);scene.add(warm);
  const mats={cream:new THREE.MeshStandardMaterial({color:'#f3e5d1',roughness:.82}),sand:new THREE.MeshStandardMaterial({color:'#d5b995',roughness:.9}),wood:new THREE.MeshStandardMaterial({color:'#946e4a',roughness:.65}),gold:new THREE.MeshStandardMaterial({color:'#bd965e',metalness:.42,roughness:.4}),green:new THREE.MeshStandardMaterial({color:'#46594d',roughness:.85}),glass:new THREE.MeshStandardMaterial({color:'#8fc6cb',roughness:.22,metalness:.08})};
  // Broad sea plane and far horizon
  const sea=new THREE.Mesh(new THREE.PlaneGeometry(180,180),new THREE.MeshStandardMaterial({color:'#438f9c',roughness:.55}));sea.rotation.x=-Math.PI/2;sea.position.set(0,-.65,-38);scene.add(sea);
  const floor=new THREE.Mesh(new THREE.CircleGeometry(21,10),mats.sand);floor.rotation.x=-Math.PI/2;floor.position.y=-.08;floor.receiveShadow=true;scene.add(floor);
  // Ten-sided boutique perimeter, with openings aligned to five gallery wings
  for(let i=0;i<10;i++){const a=i*Math.PI/5;const wall=new THREE.Mesh(new THREE.BoxGeometry(12,.22,5.7),mats.cream);wall.position.set(Math.sin(a)*17,2.8,Math.cos(a)*17);wall.rotation.y=-a;wall.castShadow=true;scene.add(wall);
   const post=new THREE.Mesh(new THREE.CylinderGeometry(.12,.16,5.5,10),mats.gold);post.position.set(Math.sin(a)*17,2.65,Math.cos(a)*17);scene.add(post);}
  // five walk-in gallery rooms: partition walls, entry arch, signage and interior light
  const roomNodes=[];
  roomDefs.forEach((r,i)=>{const a=r.angle,dir=new THREE.Vector3(Math.sin(a),0,Math.cos(a)),center=dir.clone().multiplyScalar(10.8);const tangent=new THREE.Vector3(dir.z,0,-dir.x);
   const back=new THREE.Mesh(new THREE.BoxGeometry(7.8,5.6,.25),mats.cream);back.position.set(center.x,2.8,center.z);back.lookAt(center.clone().add(dir));scene.add(back);
   [-1,1].forEach(s=>{const side=new THREE.Mesh(new THREE.BoxGeometry(.25,5.6,5.3),mats.cream);side.position.copy(center).add(tangent.clone().multiplyScalar(s*3.9)).add(dir.clone().multiplyScalar(-2.5));side.position.y=2.8;side.lookAt(side.position.clone().add(dir));scene.add(side);});
   const arch=new THREE.Mesh(new THREE.TorusGeometry(1.8,.12,10,32,Math.PI),mats.gold);arch.position.copy(center).add(dir.clone().multiplyScalar(2.9));arch.position.y=2.7;arch.rotation.y=-a;scene.add(arch);
   const plaque=new THREE.Mesh(new THREE.BoxGeometry(3.8,.65,.12),mats.green);plaque.position.copy(center).add(dir.clone().multiplyScalar(3.25));plaque.position.y=5.1;plaque.lookAt(plaque.position.clone().add(dir));scene.add(plaque);
   const lamp=new THREE.PointLight(r.color,1.0,13);lamp.position.copy(center);lamp.position.y=4;scene.add(lamp);
   roomNodes.push({def:r,center,dir,tangent});
  });
  // Architectural details: display pedestals, warm lanterns, leafy plants and sea-facing windows
  for(let i=0;i<5;i++){const a=i*2*Math.PI/5+Math.PI/5;const p=new THREE.Vector3(Math.sin(a)*14,0,Math.cos(a)*14);
   const base=new THREE.Mesh(new THREE.CylinderGeometry(.9,1.05,.65,16),mats.wood);base.position.set(p.x,.28,p.z);base.castShadow=true;scene.add(base);
   const vase=new THREE.Mesh(new THREE.CylinderGeometry(.22,.34,.7,12),new THREE.MeshStandardMaterial({color:'#a9a18a',roughness:.8}));vase.position.set(p.x,.95,p.z);scene.add(vase);
   for(let j=0;j<5;j++){const leaf=new THREE.Mesh(new THREE.ConeGeometry(.17,1.25,7),mats.green);leaf.position.set(p.x+Math.sin(j*1.2)*.35,1.55,p.z+Math.cos(j*1.2)*.35);leaf.rotation.z=Math.sin(j)*.45;leaf.rotation.x=Math.cos(j)*.45;scene.add(leaf);}
  }
  // Gallery art on room walls, real Etsy images, plus coded frames and display stands
  const artObjects=[];const roomProducts=roomDefs.map(r=>catalog.filter(p=>p.category===r.cat));let count=0;
  roomNodes.forEach((node,ri)=>{const items=roomProducts[ri].slice(0,6);items.forEach((p,j)=>{const col=j%3,row=Math.floor(j/3),t=(col-1)*2.25;const pos=node.center.clone().add(node.tangent.clone().multiplyScalar(t)).add(node.dir.clone().multiplyScalar(-.25));pos.y=1.7+row*2.25;
    const frame=new THREE.Mesh(new THREE.BoxGeometry(1.65,1.95,.16),mats.gold);frame.position.copy(pos);frame.lookAt(pos.clone().add(node.dir));frame.castShadow=true;scene.add(frame);
    const art=new THREE.Mesh(new THREE.PlaneGeometry(1.42,1.7),new THREE.MeshBasicMaterial({color:new THREE.Color().setHSL((count*.11)%1,.24,.78),side:THREE.DoubleSide}));art.position.copy(pos).add(node.dir.clone().multiplyScalar(.1));art.lookAt(art.position.clone().add(node.dir));scene.add(art);
    if(p.image){new THREE.TextureLoader().load(p.image,t=>{t.colorSpace=THREE.SRGBColorSpace;art.material.map=t;art.material.color.set('#fff');art.material.needsUpdate=true;},undefined,()=>{});}
    artObjects.push({mesh:art,product:p,room:node.def.name});count++;
   });});
  // Click-and-drag rail with miniature framed prints, rotating around a boutique island
  const railGroup=new THREE.Group();railGroup.position.set(0,1.8,0);scene.add(railGroup);
  const rail=new THREE.Mesh(new THREE.TorusGeometry(3.8,.07,8,64),mats.gold);rail.rotation.x=Math.PI/2;railGroup.add(rail);
  const railItems=catalog.slice(0,14);railItems.forEach((p,i)=>{const a=i*Math.PI*2/railItems.length;const holder=new THREE.Group();holder.position.set(Math.cos(a)*3.8,0,Math.sin(a)*3.8);holder.rotation.y=-a;railGroup.add(holder);
   const hanger=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,.65,8),mats.gold);hanger.position.y=-.15;holder.add(hanger);
   const f=new THREE.Mesh(new THREE.BoxGeometry(.75,1,.09),mats.wood);f.position.y=-.8;holder.add(f);
   const im=new THREE.Mesh(new THREE.PlaneGeometry(.64,.85),new THREE.MeshBasicMaterial({color:'#e5d4bd'}));im.position.set(0,-.8,.06);holder.add(im);
   if(p.image)new THREE.TextureLoader().load(p.image,t=>{t.colorSpace=THREE.SRGBColorSpace;im.material.map=t;im.material.needsUpdate=true;},undefined,()=>{});
   holder.userData.product=p;artObjects.push({mesh:im,product:p,room:'Central rotating art rail'});
  });
  const ray=new THREE.Raycaster(),mouse=new THREE.Vector2();let isDragging=false,lastX=0,lastY=0,dragMoved=false;
  const pointerDown=e=>{isDragging=true;dragMoved=false;lastX=e.clientX;lastY=e.clientY;renderer.domElement.setPointerCapture?.(e.pointerId);};
  const pointerMove=e=>{if(!isDragging)return;const dx=e.clientX-lastX,dy=e.clientY-lastY;lastX=e.clientX;lastY=e.clientY;if(Math.abs(dx)+Math.abs(dy)>2)dragMoved=true;if(walk){camera.rotation.y-=dx*.004;camera.rotation.x=Math.max(-.7,Math.min(.7,camera.rotation.x-dy*.003));}else{railGroup.rotation.y+=dx*.008;camera.rotation.y-=dx*.0015;}};
  const pointerUp=e=>{if(!isDragging)return;isDragging=false;if(!dragMoved){mouse.x=(e.clientX/el.clientWidth)*2-1;mouse.y=-(e.clientY/el.clientHeight)*2+1;ray.setFromCamera(mouse,camera);const hits=ray.intersectObjects(artObjects.map(o=>o.mesh));if(hits.length){const obj=artObjects.find(o=>o.mesh===hits[0].object);if(obj)setSelected(obj.product);}}};
  renderer.domElement.addEventListener('pointerdown',pointerDown);renderer.domElement.addEventListener('pointermove',pointerMove);renderer.domElement.addEventListener('pointerup',pointerUp);renderer.domElement.addEventListener('pointercancel',pointerUp);
  const keys={};const down=e=>{const k=e.key.toLowerCase();keys[k]=true;if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright',' '].includes(k))e.preventDefault();};const up=e=>keys[e.key.toLowerCase()]=false;window.addEventListener('keydown',down);window.addEventListener('keyup',up);
  let running=true;const clock=new THREE.Clock();function animate(){if(!running)return;requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.05);if(walk){const speed=5*dt,move=new THREE.Vector3();if(keys.w||keys.arrowup)move.z-=speed;if(keys.s||keys.arrowdown)move.z+=speed;if(keys.a||keys.arrowleft)move.x-=speed;if(keys.d||keys.arrowright)move.x+=speed;move.applyAxisAngle(new THREE.Vector3(0,1,0),camera.rotation.y);camera.position.add(move);camera.position.x=Math.max(-14,Math.min(14,camera.position.x));camera.position.z=Math.max(-14,Math.min(14,camera.position.z));camera.position.y=2.1;railGroup.rotation.y+=dt*.12;}renderer.render(scene,camera);}animate();
  const resize=()=>{camera.aspect=el.clientWidth/el.clientHeight;camera.updateProjectionMatrix();renderer.setSize(el.clientWidth,el.clientHeight);};window.addEventListener('resize',resize);
  return()=>{running=false;window.removeEventListener('keydown',down);window.removeEventListener('keyup',up);window.removeEventListener('resize',resize);renderer.domElement.removeEventListener('pointerdown',pointerDown);renderer.domElement.removeEventListener('pointermove',pointerMove);renderer.domElement.removeEventListener('pointerup',pointerUp);renderer.dispose();el.innerHTML='';};
 },[walk]);
 return <main><header><div className="brand"><span>✦</span> COZY VINTAGE VIBES <small>ART • HOME • SOUL</small></div><div className="toplinks"><a href="https://www.etsy.com/shop/COZYVINTAGEVIBES" target="_blank" rel="noreferrer">Visit Etsy ↗</a><button onClick={()=>setWalk(!walk)}>{walk?'Exit Walk':'Walk Through'}</button></div></header>
 <section className="hero"><div><p className="eyebrow">A LITTLE ART. A LOT OF SOUL.</p><h1>Step into a world<br/><i>made for the soul.</i></h1><p>Explore five cozy walk-in galleries inside a sunlit ten-sided seaside boutique. Browse real Etsy artwork, rotate the central art rail, and find a piece that feels like home.</p><button className="gold" onClick={()=>{setWalk(true);mount.current?.scrollIntoView({behavior:'smooth'})}}>Enter the boutique ↓</button><small>Digital downloads • Instant access • No physical item shipped</small></div><div className="heroart"><img src={catalog.find(p=>p.image)?.image} alt="Featured Etsy artwork"/><div className="stamp">CURATED<br/>WITH LOVE</div></div></section>
 <nav>{categories.map(c=><button className={cat===c?'active':''} onClick={()=>setCat(c)} key={c}>{c}</button>)}</nav>
 <section className="world"><div className="worldtitle"><div><p className="eyebrow">IMMERSIVE 3D BOUTIQUE</p><h2>Five galleries. One seaside escape.</h2></div><span>Drag to look / rotate rail • Click art to shop • WASD or arrows to walk</span></div><div className="worldbar"><span>{walk?'Walking mode active':'Gallery explore mode'}</span><button onClick={()=>setWalk(!walk)}>{walk?'Pause walking':'Start walking'}</button><button onClick={()=>{setWalk(false);if(mount.current)mount.current.scrollIntoView({behavior:'smooth'});}}>View from entrance</button></div><div ref={mount} className="threeview"/><div className="roomchips">{roomDefs.map(r=><button key={r.name} onClick={()=>{setRoom(r.name);setCat(r.cat);}}>{r.name}</button>)}</div><div className="worldnote">Golden hour by the sea <b>✦</b> Ten-sided courtyard <b>✦</b> Five walk-in themed rooms <b>✦</b> Rotating artwork rail</div></section>
 <section className="shop"><div className="shophead"><div><p className="eyebrow">SHOP THE COLLECTION</p><h2>Art for every corner of home</h2><span className="catalogcount">{catalog.length} listings from the Etsy catalog</span></div><input placeholder="Search your art..." value={search} onChange={e=>setSearch(e.target.value)}/></div><div className="grid">{products.slice(0,80).map(p=><article key={p.id} onClick={()=>setSelected(p)}><div className="productimg">{p.image?<img src={p.image} loading="lazy" alt={p.title}/>:<span>COZY ART</span>}<label>Digital Download</label></div><h3>{p.title}</h3><div className="price">${Number(p.price||8.99).toFixed(2)} <button onClick={e=>{e.stopPropagation();setSelected(p)}}>View ↗</button></div></article>)}</div></section>
 <footer><b>COZY VINTAGE VIBES</b><span>Thoughtful art for a home that feels like you.</span><a href="https://www.etsy.com/shop/COZYVINTAGEVIBES" target="_blank" rel="noreferrer">Shop all {catalog.length} listings on Etsy ↗</a></footer>
 {selected&&<div className="modal" onClick={()=>setSelected(null)}><div className="detail" onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setSelected(null)}>×</button>{selected.image&&<img src={selected.image} alt={selected.title}/>}<div><p className="eyebrow">{selected.category} • DIGITAL DOWNLOAD</p><h2>{selected.title}</h2><p>Printable digital artwork from Cozy Vintage Vibes. Download after purchase and print at home or through a professional print service.</p><strong>${Number(selected.price||8.99).toFixed(2)} {selected.currency||'USD'}</strong><a className="gold link" href={selected.etsyUrl} target="_blank" rel="noreferrer">Buy on Etsy ↗</a><small>No physical item shipped. Please check the Etsy listing for file details.</small></div></div></div>}</main>;
}
createRoot(document.getElementById('root')).render(<App/>);
