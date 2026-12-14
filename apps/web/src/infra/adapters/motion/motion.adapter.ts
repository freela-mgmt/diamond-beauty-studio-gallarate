import {animate} from 'motion';
import type {MotionPort} from '../../../domain/ports/motion/motion.port';
export class MotionAdapter implements MotionPort {
 constructor(private readonly duration:number,private readonly bounce:number){}
 mount(root:HTMLElement){
 const media=matchMedia('(prefers-reduced-motion: reduce)'),desktop=matchMedia('(min-width:810px)');let controls:ReturnType<typeof animate>[]=[],frame=0,swapped=false,stopped=false;
 const items=[...root.querySelectorAll<HTMLElement>('[data-hero-photo]')],stage=root.querySelector<HTMLElement>('[data-hero-stage]'),copy=root.querySelector<HTMLElement>('[data-intro-copy]'),navigation=document.querySelector<HTMLElement>('[data-desktop-nav]');
 const stop=()=>{controls.forEach(c=>c.stop());controls=[]};
 const update=()=>{frame=0;const reduced=media.matches||stopped;const y=Math.max(0,-root.getBoundingClientRect().top),vh=innerHeight;const next=desktop.matches?y>vh*.3:y>vh*1.25;
 if(next!==swapped){const before=items.map(e=>e.getBoundingClientRect());stage?.setAttribute('data-shifted',String(next));swapped=next;items.forEach((e,i)=>{const after=e.getBoundingClientRect(),beforeRect=before[i];if(!reduced&&after.width&&beforeRect.width){const dx=beforeRect.x-after.x,dy=beforeRect.y-after.y;controls.push(animate(e,{transform:[`translate(${dx}px,${dy}px) scale(${beforeRect.width/after.width},${beforeRect.height/after.height})`,'translate(0px,0px) scale(1,1)']},{type:'spring',duration:this.duration,bounce:this.bounce}));}})}
 if(copy)copy.style.opacity=String(reduced?1:Math.max(0,1-y/(desktop.matches?vh*.9:vh*1.2)));
 if(navigation)navigation.style.top=y>vh*.8?'8px':'50%';
 };
 const schedule=()=>{if(!frame)frame=requestAnimationFrame(update)};
 const preference=()=>{stop();root.querySelectorAll<HTMLElement>('[data-appear]').forEach(e=>{e.style.opacity='1'});schedule()};const pause=(event:Event)=>{stopped=(event as CustomEvent<boolean>).detail;preference()};
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);addEventListener('diamond-motion',pause);media.addEventListener('change',preference);desktop.addEventListener('change',preference);
 if(!media.matches)root.querySelectorAll<HTMLElement>('[data-appear]').forEach((e,i)=>controls.push(animate(e,{opacity:[.001,1]},{duration:.4,delay:1.5+i*.2,ease:'linear'})));
 update();return()=>{stop();cancelAnimationFrame(frame);removeEventListener('scroll',schedule);removeEventListener('resize',schedule);removeEventListener('diamond-motion',pause);media.removeEventListener('change',preference);desktop.removeEventListener('change',preference);items.forEach(e=>{e.style.removeProperty('transform')});copy?.style.removeProperty('opacity');navigation?.style.removeProperty('top')};
 }
}
