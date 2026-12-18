import * as THREE from 'three';
const rooms=[
 {name:'Ático',x:0,y:6.25,w:3.45,h:1.55,c:'#fff8eb',project:null},
 {name:'Biblioteca',x:-1.38,y:4.48,w:2.55,h:1.48,c:'#e6c6ce',project:'mnad'},
 {name:'Despacho',x:1.28,y:4.48,w:2.22,h:1.48,c:'#c8c3dc',project:'mnf'},
 {name:'Atelier',x:-1.55,y:2.72,w:2.34,h:1.48,c:'#efdaa7',project:null},
 {name:'Música',x:.92,y:2.72,w:2.35,h:1.48,c:'#c6b3db',project:'brutal'},
 {name:'Living',x:-.13,y:.94,w:3.2,h:1.48,c:'#edc1b6',project:'dictador'},
 {name:'Baño',x:1.95,y:.94,w:1.12,h:1.48,c:'#c5dadd',project:null},
 {name:'Cocina',x:-1.55,y:-.88,w:2.4,h:1.48,c:'#d7dfbd',project:'ocampo'},
 {name:'Taller',x:1.18,y:-.88,w:2.15,h:1.48,c:'#efcfac',project:null},
 {name:'Garaje',x:-.82,y:-2.64,w:3.8,h:1.52,c:'#dfd9cf',project:'f1'},
 {name:'Sótano',x:.34,y:-4.24,w:3.2,h:1.5,c:'#b9b1d3',project:'laboratorio'}
];
const projects={Biblioteca:['MNAD','mnad','Editorial'],Despacho:['MNF','mnf','UX/UI'],Música:['Brutal','brutal','Motion graphics'],Living:['El gran dictador','dictador','Ilustración'],Cocina:['Ocampo','ocampo','Packaging'],Garaje:['Velocidad & supervivencia','f1','Infografía'],Sótano:['Laboratorio','laboratorio','3D']};
const canvas=document.querySelector('#house'), scene=new THREE.Scene();scene.background=new THREE.Color('#a9c5d1');scene.fog=new THREE.Fog('#a9c5d1',18,38);
const camera=new THREE.OrthographicCamera(-7.8,7.8,8.2,-8.2,.1,100);camera.position.set(0,1.2,22);camera.lookAt(0,1.2,0);
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false});renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;
scene.add(new THREE.HemisphereLight('#fff8e9','#57644b',2));const sun=new THREE.DirectionalLight('#fff2d6',3);sun.position.set(-5,9,10);sun.castShadow=true;scene.add(sun);
const paperTexCanvas=document.createElement('canvas');paperTexCanvas.width=128;paperTexCanvas.height=128;const pc=paperTexCanvas.getContext('2d');pc.fillStyle='#eee4d3';pc.fillRect(0,0,128,128);for(let i=0;i<900;i++){pc.fillStyle=`rgba(70,50,30,${Math.random()*.045})`;pc.fillRect(Math.random()*128,Math.random()*128,1+Math.random()*2,1)}const paperTexture=new THREE.CanvasTexture(paperTexCanvas);paperTexture.wrapS=paperTexture.wrapT=THREE.RepeatWrapping;paperTexture.repeat.set(2,2);
const mat=(color)=>new THREE.MeshStandardMaterial({color,roughness:1,map:paperTexture});const house=new THREE.Group();scene.add(house);const interactive=[];
function box(x,y,z,w,h,d,color,room=null){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(color));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;if(room){m.userData.room=room;interactive.push(m)}house.add(m);return m}
function sheet(x,y,z,w,h,color,angle=0){const m=box(x,y,z,w,h,.045,color);m.rotation.z=angle;return m}
// Floating cutaway rooms with offset walls, visible paper strata, floor fronts, furniture and identifiable details.
rooms.forEach((r,i)=>{
 box(r.x,r.y,0,r.w,r.h,.42,r.c,r.name);box(r.x,r.y-r.h/2,0,r.w+.08,.09,.58,'#bd946b',r.name);
 if(i<10){box(r.x-r.w/2,r.y,.05,.09,r.h,.48,'#fffaf0',r.name);box(r.x+r.w/2,r.y,.05,.09,r.h,.48,'#fffaf0',r.name)}
 // colored rear wall and layered paper trims
 sheet(r.x,r.y,.245,r.w-.2,r.h-.18,r.c);box(r.x,r.y+r.h/2-.06,.34,r.w,.07,.08,'#fffaf0',r.name);
 // room-specific furnishings from folded paper geometry
 if(r.name==='Biblioteca'){for(let k=0;k<6;k++)box(r.x-r.w/2+.24+k*.22,r.y+.07,.38,.13,.83,.18,['#c34d3c','#4566ac','#78975a','#ebc348'][k%4],r.name);box(r.x+.55,r.y-.32,.38,.95,.08,.28,'#bd946b',r.name);}
 if(r.name==='Despacho'){box(r.x,r.y-.22,.39,1.1,.1,.38,'#bd946b',r.name);box(r.x-.2,r.y+.15,.4,.48,.35,.08,'#4566ac',r.name);box(r.x+.55,r.y+.35,.35,.5,.5,.3,'#ebc348',r.name);}
 if(r.name==='Música'){const disc=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.12,32),mat('#252522'));disc.rotation.x=Math.PI/2;disc.position.set(r.x-.1,r.y-.15,.42);house.add(disc);box(r.x-.15,r.y-.48,.42,1.2,.12,.55,'#ac94cf',r.name);box(r.x+.72,r.y-.1,.4,.32,.6,.35,'#252522',r.name)}
 if(r.name==='Living'){box(r.x-.3,r.y-.32,.4,1.4,.33,.52,'#78975a',r.name);box(r.x+.75,r.y+.18,.4,.76,.55,.3,'#252522',r.name);box(r.x+.75,r.y+.18,.57,.6,.38,.05,'#fffaf0',r.name); // paper cutout dog silhouette
 const dog=box(r.x-.2,r.y+.12,.6,.72,.34,.15,'#252522',r.name);box(r.x-.44,r.y+.38,.6,.22,.15,.13,'#252522',r.name);box(r.x-.44,r.y+.4,.69,.07,.07,.04,'#ebc348',r.name);}
 if(r.name==='Cocina'){box(r.x-.38,r.y-.24,.4,.72,.5,.38,'#fffaf0',r.name);for(let k=0;k<3;k++){const bottle=box(r.x+.35+k*.35,r.y-.12,.43,.2,.56,.18,['#e4989d','#252522','#78975a'][k],r.name);box(r.x+.35+k*.35,r.y+.22,.43,.09,.15,.09,'#bd946b',r.name)}}
 if(r.name==='Garaje'){for(let k=0;k<2;k++){const car=box(r.x-.65+k*1.35,r.y-.22,.42,1.08,.32,.48,k?'#4566ac':'#c34d3c',r.name);car.rotation.z=-.03;box(r.x-.65+k*1.35,r.y+.03,.42,.48,.22,.4,'#f2e6d0',r.name)}}
 if(r.name==='Sótano'){for(let k=0;k<4;k++)box(r.x-.95+k*.6,r.y-.3,.4,.24,.52,.25,k%2?'#4566ac':'#252522',r.name);box(r.x,r.y+.24,.4,1,.12,.32,'#c34d3c',r.name);}
 if(r.name==='Atelier'){sheet(r.x-.15,r.y+.1,.44,.7,.8,'#4566ac',-.12);box(r.x+.65,r.y-.35,.4,.18,.7,.18,'#bd946b',r.name);}
 if(r.name==='Taller'){box(r.x,r.y-.3,.4,1.4,.1,.45,'#bd946b',r.name);for(let k=0;k<3;k++)sheet(r.x-.4+k*.4,r.y+.12,.45,.28,.4,['#c34d3c','#ebc348','#4566ac'][k],.12*(k-1));}
 if(r.name==='Baño'){box(r.x,r.y-.3,.4,.8,.42,.42,'#fffaf0',r.name);const duck=box(r.x+.2,r.y-.05,.5,.22,.16,.18,'#ebc348',r.name);}
});
// Cata is represented as a folded-paper figure in the attic, with dark hair, cream top and loose blue trousers.
box(-.12,6.12,.52,.52,.52,.3,'#f2dfca','Ático');box(-.12,6.48,.58,.46,.5,.33,'#252522','Ático');box(-.12,5.78,.53,.78,.62,.34,'#f2e6d0','Ático');box(-.4,5.42,.51,.28,.7,.3,'#4566ac','Ático').rotation.z=-.42;box(.13,5.43,.51,.28,.7,.3,'#4566ac','Ático').rotation.z=.34;
// slanted roof, chimney, tall attached extension, visible undercroft and landscape
const roof=new THREE.Mesh(new THREE.ConeGeometry(2.2,1.35,4),mat('#c34d3c'));roof.rotation.y=Math.PI/4;roof.position.set(0,7.55,0);roof.scale.set(1.35,1,1);roof.castShadow=true;house.add(roof);box(-1.6,7.45,.12,1.1,.12,.6,'#c34d3c');box(1.25,7.45,.12,1.1,.12,.6,'#c34d3c');box(-1.3,8.2,0,.32,1,.32,'#bd946b');box(2.65,4.6,0,.35,2.4,.4,'#bd946b');for(let i=0;i<4;i++)box(2.7,3.8+i*.55,.1,.8,.08,.3,'#f2e6d0');
box(0,-3.3,-.25,8.8,.12,1,'#78975a');box(0,-5.15,-.3,4,.08,1,'#78975a');for(let i=0;i<6;i++)sheet(-3.5+i*.62,-3.55+i*.28,.42,.48,.14,'#f2e6d0',-.12);
// mailbox and post; contact reachable on every layout
const mail=box(-3.3,-2.93,.44,.58,.52,.4,'#c34d3c','Contacto');box(-3.3,-3.3,.42,.1,.42,.13,'#bd946b','Contacto');box(-3.3,-2.9,.67,.34,.05,.03,'#fffaf0','Contacto');
// low layered paper hills, clouds and paper trees create a quiet landscape
for(let i=0;i<5;i++){const hill=new THREE.Mesh(new THREE.CircleGeometry(2.2,32,0,Math.PI),mat(['#a8b88b','#78975a','#526d43'][i%3]));hill.position.set(-7+i*3.4,-3.55,-1-i*.1);hill.scale.set(1.4,.8,1);scene.add(hill)}for(let i=0;i<3;i++){const cloud=box(-5+i*4,7.5-i*.45,-1,1.3,.35,.12,'#fffaf0');cloud.rotation.z=.08}
// Use supplied artwork as actual collaged room panels. All textures load locally.
const maps={Música:'assets/proyectos/brutal/frame-03.webp',Biblioteca:'assets/proyectos/mnad/portada-001.webp',Despacho:'assets/proyectos/mnf/mockup-17.webp',Cocina:'assets/proyectos/ocampo/tres-botellas.webp',Garaje:'assets/proyectos/f1/infografia-001.webp',Living:'assets/proyectos/dictador/pieza-001.webp',Sótano:'assets/proyectos/laboratorio/escena.webp'};let loaded=0;const loader=new THREE.TextureLoader();Object.entries(maps).forEach(([name,path])=>loader.load(path,t=>{t.colorSpace=THREE.SRGBColorSpace;const r=rooms.find(x=>x.name===name);const frame=new THREE.Mesh(new THREE.PlaneGeometry(.72,.5),new THREE.MeshBasicMaterial({map:t}));frame.position.set(r.x,r.y,.71);frame.userData.room=name;interactive.push(frame);house.add(frame);loaded++;const track=document.querySelector('.loader-track i');if(track)track.style.width=`${Math.round(loaded/Object.keys(maps).length*100)}%`;if(loaded===Object.keys(maps).length)hideLoader();},undefined,()=>{loaded++;if(loaded===Object.keys(maps).length)hideLoader()}));
let loaderHidden=false;function hideLoader(){const el=document.querySelector('#loader');if(el){el.classList.add('done');setTimeout(()=>el.remove(),400)}if(!loaderHidden){loaderHidden=true;if(!sessionStorage.getItem('welcome'))document.querySelector('#welcome').showModal()}}
setTimeout(hideLoader,2200);document.querySelector('#welcome-close').onclick=()=>{sessionStorage.setItem('welcome','1');document.querySelector('#welcome').close()};
function resize(){const rect=canvas.parentElement.getBoundingClientRect();renderer.setSize(rect.width,rect.height,false);const aspect=rect.width/rect.height;const viewH=aspect<.9?17:15.5;camera.left=-viewH*aspect/2;camera.right=viewH*aspect/2;camera.top=viewH/2;camera.bottom=-viewH/2;camera.updateProjectionMatrix()}new ResizeObserver(resize).observe(canvas.parentElement);resize();
let night=false;document.querySelector('#light').onclick=()=>{night=!night;scene.background.set(night?'#20283f':'#a9c5d1');scene.fog.color.copy(scene.background);sun.intensity=night?1:3;document.querySelector('#light').textContent=night?'☾':'☀';};
const initial=camera.position.clone();document.querySelector('#reset').onclick=()=>{camera.position.copy(initial);camera.zoom=1;camera.lookAt(0,1,0);camera.updateProjectionMatrix()};
let down=null;canvas.addEventListener('pointerdown',e=>{down={x:e.clientX,y:e.clientY,px:camera.position.x,py:camera.position.y};canvas.setPointerCapture(e.pointerId)});canvas.addEventListener('pointermove',e=>{if(down&&e.buttons){const k= camera.top*2/canvas.clientHeight/camera.zoom;camera.position.x=THREE.MathUtils.clamp(down.px-(e.clientX-down.x)*k,-4,4);camera.position.y=THREE.MathUtils.clamp(down.py+(e.clientY-down.y)*k,-1,3);camera.lookAt(camera.position.x,1,0)}});canvas.addEventListener('pointerup',e=>{if(down&&Math.hypot(e.clientX-down.x,e.clientY-down.y)<7){const rect=canvas.getBoundingClientRect(),ndc=new THREE.Vector2((e.clientX-rect.left)/rect.width*2-1,-((e.clientY-rect.top)/rect.height)*2+1),ray=new THREE.Raycaster();ray.setFromCamera(ndc,camera);const hit=ray.intersectObjects(interactive)[0];if(hit)selectRoom(hit.object.userData.room)}down=null});canvas.addEventListener('wheel',e=>{e.preventDefault();camera.zoom=THREE.MathUtils.clamp(camera.zoom*(e.deltaY>0?.92:1.08),.8,2.2);camera.updateProjectionMatrix()},{passive:false});
function selectRoom(name){const card=document.querySelector('.room-card'),p=projects[name];card.innerHTML=`<button class="card-x" aria-label="Cerrar">×</button><h2>${name}</h2>${p?`<p>${p[0]}</p><a href="./proyecto.html?p=${p[1]}">Explorar proyecto →</a>`:name==='Contacto'?'<p>¿Construimos algo juntos?</p><a href="./sobre-mi.html#contacto">Escribime →</a>':'<p>Un espacio del universo creativo de Cata.</p>'}`;card.hidden=false;card.querySelector('.card-x').onclick=()=>card.hidden=true;const r=rooms.find(x=>x.name===name);if(r){camera.zoom=1.35;camera.position.x=r.x;camera.position.y=r.y;camera.lookAt(r.x,r.y,0);camera.updateProjectionMatrix()}}
document.querySelectorAll('[data-room]').forEach(b=>b.onclick=()=>selectRoom(b.dataset.room));
let filters=new Set();document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{const f=b.dataset.filter;if(f==='Todos')filters.clear();else filters.has(f)?filters.delete(f):filters.add(f);document.querySelectorAll('[data-filter]').forEach(x=>x.classList.toggle('active',x.dataset.filter==='Todos'?!filters.size:filters.has(x.dataset.filter)));document.querySelectorAll('[data-room]').forEach(x=>{const p=projects[x.dataset.room];x.classList.toggle('muted',filters.size>0&&(!p||!filters.has(p[2])))});interactive.forEach(o=>{const p=projects[o.userData.room];o.material.transparent=filters.size>0&&(!p||!filters.has(p[2]));o.material.opacity=o.material.transparent?.2:1})});
document.querySelector('#names').onclick=e=>{const on=e.currentTarget.getAttribute('aria-pressed')!=='true';e.currentTarget.setAttribute('aria-pressed',String(on));document.querySelectorAll('[data-room]').forEach(b=>b.classList.toggle('named',on))};
function animate(){requestAnimationFrame(animate);renderer.render(scene,camera)}animate();
