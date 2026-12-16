import * as T from 'three';
import {actor} from '../lineup/rig.js';
import {study} from '../lineup/portrait.js';
import {ids} from './battle.js';
window.portraits=async()=>{
 const canvas=document.querySelector('canvas');
 const renderer=new T.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true});
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
 const theatre={renderer,aspect:1},face={};
 for(const id of ids()){
  theatre.id=id;theatre.main=await actor(id);new T.Group().add(theatre.main.root);
  study(theatre,{kind:'portrait',turn:-.29,look:.079,zoom:.76});
  face[id]=canvas.toDataURL('image/webp',.92);
 }
 return face;
};
