const menu=document.querySelector('.menu-panel'),toggle=document.querySelector('.menu-toggle');toggle?.addEventListener('click',()=>{menu.hidden=false;toggle.setAttribute('aria-expanded','true')});document.querySelector('.menu-close')?.addEventListener('click',()=>{menu.hidden=true;toggle.setAttribute('aria-expanded','false');toggle.focus()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu&&!menu.hidden)document.querySelector('.menu-close').click()});
import * as THREE from 'three';
const projects={
 'Música':['Brutal','brutal'],Biblioteca:['MNAD','mnad'],Despacho:['MNF','mnf'],Cocina:['Ocampo','ocampo'],Garaje:['Velocidad & supervivencia','f1'],Living:['El gran dictador','dictador'],Sótano:['Laboratorio','laboratorio']
};
const canvas=document.querySelector('#house');
if(canvas){
 const scene=new THREE.Scene();scene.background=new THREE.Color('#e7e2cb');scene.fog=new THREE.Fog('#e7e2cb',15,35);
 const camera=new THREE.PerspectiveCamera(33,1,.1,100);camera.position.set(0,1.3,18);camera.lookAt(0,1.5,0);
 let renderer;try{renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false});renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;}catch(e){document.querySelector('#fallback').style.display='block';}
 if(renderer){scene.add(new THREE.HemisphereLight('#fff8e9','#65745b',2));const sun=new THREE.DirectionalLight('#fff0c7',3);sun.position.set(-5,9,10);sun.castShadow=true;scene.add(sun);
 const paper=(color,rough=.95)=>new THREE.MeshStandardMaterial({color,roughness:rough});const group=new THREE.Group();scene.add(group);
 const slab=(x,y,z,w,h,d,c)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),paper(c));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;group.add(m);return m};
 // Irregular cutaway silhouette, with actual offset rooms and a below-ground basement.
 const rooms=[['Ático',-.35,6.1,3.8,1.55,'#fffaf0'],['Biblioteca',-1.6,4.35,2.7,1.5,'#e8c4cc'],['Despacho',1.25,4.35,2.5,1.5,'#d7d4ee'],['Atelier',-1.8,2.55,2.45,1.6,'#ead6a4'],['Música',.85,2.55,2.55,1.6,'#c7b5dc'],['Living',-.1,.72,3.3,1.55,'#e7b6ac'],['Baño',2.05,.72,1.2,1.55,'#c4d9dc'],['Cocina',-1.55,-1.05,2.6,1.5,'#d4dfba'],['Taller',1.35,-1.05,2.4,1.5,'#efcfaa'],['Garaje',-.85,-2.85,4.1,1.65,'#d5d3c7'],['Sótano',.25,-4.55,3.5,1.55,'#b7b1d1']];
 rooms.forEach(([n,x,y,w,h,c],i)=>{slab(x,y,0,w,h,.45,c);slab(x,y-h/2,0,w,.08,.56,'#bd946b');if(i!==10){slab(x-w/2,y,0,.09,h,.5,'#f8f2e7');slab(x+w/2,y,0,.09,h,.5,'#f8f2e7')}const tag=new THREE.Object3D();tag.name=n;tag.position.set(x,y,0);group.add(tag);});
 // Distinct roof and lateral construction wing, paper-like layered landscape.
 const roof=new THREE.Mesh(new THREE.ConeGeometry(2.35,1.15,4),paper('#c34d3c'));roof.rotation.y=Math.PI/4;roof.position.set(-.35,7.45,0);roof.scale.set(1.3,1,1);group.add(roof);
 slab(2.65,4.6,0,.5,2.8,.4,'#bd946b');slab(2.95,5.95,0,1.2,.12,.55,'#bd946b');slab(3.35,5.25,0,.12,1.5,.4,'#bd946b');
 // basement earth line, lawn, path and mailbox
 slab(0,-3.75,-.3,8.5,.12,1,'#78975a');for(let i=0;i<5;i++)slab(-3.2+i*.55,-3.93+i*.33,.5,.5,.1,.2,'#f2e6d0');
 const mailbox=slab(-3.1,-2.9,.35,.48,.48,.28,'#c34d3c');slab(-3.1,-3.25,.35,.08,.3,.1,'#bd946b');mailbox.name='Contacto';
 // Paper artwork thumbnails live inside their corresponding rooms.
 const maps={Música:'assets/proyectos/brutal/frame-03.webp',Biblioteca:'assets/proyectos/mnad/portada-001.webp',Despacho:'assets/proyectos/mnf/mockup-17.webp',Cocina:'assets/proyectos/ocampo/tres-botellas.webp',Garaje:'assets/proyectos/f1/infografia-001.webp',Living:'assets/proyectos/dictador/pieza-001.webp',Sótano:'assets/proyectos/laboratorio/escena.webp'};
 const loader=new THREE.TextureLoader();Object.entries(maps).forEach(([room,path])=>{loader.load(path,t=>{t.colorSpace=THREE.SRGBColorSpace;const idx=rooms.find(r=>r[0]===room);const pic=new THREE.Mesh(new THREE.PlaneGeometry(.8,.52),new THREE.MeshBasicMaterial({map:t}));pic.position.set(idx[1],idx[2],.27);group.add(pic);},undefined,()=>{});});
 // Sun, with direct day/night interaction.
 const sunMesh=new THREE.Mesh(new THREE.CircleGeometry(.38,32),new THREE.MeshBasicMaterial({color:'#ebc348'}));sunMesh.position.set(4.1,6.3,.15);group.add(sunMesh);let night=false;
 const resize=()=>{const r=canvas.parentElement.getBoundingClientRect();renderer.setSize(r.width,r.height,false);camera.aspect=r.width/r.height;camera.updateProjectionMatrix();};new ResizeObserver(resize).observe(canvas.parentElement);resize();
 document.querySelector('#light').onclick=()=>{night=!night;scene.background.set(night?'#20283f':'#e7e2cb');scene.fog.color.copy(scene.background);sun.intensity=night?1.1:3;sunMesh.material.color.set(night?'#e7e6ff':'#ebc348');document.querySelector('#light').textContent=night?'☾':'☀';};
 document.querySelector('#reset').onclick=()=>{camera.position.set(0,1.3,18);camera.lookAt(0,1.5,0);};
 function animate(){requestAnimationFrame(animate);renderer.render(scene,camera)}animate();
 document.querySelectorAll('[data-room]').forEach(b=>b.onclick=()=>{const name=b.dataset.room;const data=projects[name];const card=document.querySelector('.room-card');if(data){card.innerHTML=`<h2>${name}</h2><p>${data[0]}</p><a href="./proyecto.html?p=${data[1]}">Explorar proyecto →</a>`;}else if(name==='Contacto'){card.innerHTML='<h2>Contacto</h2><p>¿Construimos algo juntos?</p><a href="./sobre-mi.html#contacto">Escribime →</a>';}else card.innerHTML=`<h2>${name}</h2><p>Explora este espacio del universo creativo de Cata.</p>`;card.hidden=false;});
 }
}
