import { cp, mkdir } from 'node:fs/promises';
const base='assets';
const groups={
 'proyectos':['brutal','dictador','f1','laboratorio','mnad','mnf','ocampo'],
 'fotografias':['cata-retrato.webp'],
 'pinturas':['lienzo-azul.webp','figura-violeta.webp','retrato-amarillo.webp'],
 'ilustraciones':['iconos-argentina.webp','nada-es-mio.webp','infoxicacion-001.webp']
};
await mkdir('dist/assets',{recursive:true});
for(const [group,items] of Object.entries(groups))for(const item of items){const from=group==='proyectos'?`${base}/${group}/${item}`:`${base}/${group}/${item}`;const to=`dist/${from}`;await mkdir(to.slice(0,to.lastIndexOf('/')),{recursive:true});await cp(from,to,{recursive:true});}
