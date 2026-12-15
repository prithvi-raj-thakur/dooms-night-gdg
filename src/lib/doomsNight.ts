// @ts-nocheck
/* DOOMS NIGHT interaction engine: GSAP scroll scenes, Web-Audio sound design, FX canvas, cursor, countdown.
   Imperative on purpose (it drives the DOM rendered by the section components). Called once from <DoomsNight/>. */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import Lenis from 'lenis';
import { CONFIG } from '../config';

let started = false;
export function initDoomsNight() {
  if (started) return;
  started = true;


/* =====================================================================
   CONFIG — edit this block. Everything on the page is driven from here.
   ===================================================================== */


/* ===================================================================== */

const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const COARSE=matchMedia('(pointer:coarse)').matches;
const LITE=document.documentElement.classList.contains('lite');
ScrollTrigger.config({ignoreMobileResize:true});
if(RM)document.documentElement.classList.add('rm');
gsap.registerPlugin(ScrollTrigger,ScrollToPlugin);
let lenis=null;
if(!RM&&!LITE&&typeof Lenis!=='undefined'){lenis=new Lenis({lerp:.09,wheelMultiplier:1,smoothWheel:true});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);lenis.stop();}
let entered=false;
const P={x:innerWidth/2,y:innerHeight/2,vx:0,vy:0};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const pad=n=>String(n).padStart(2,'0');

/* ---------------- toast / actions ---------------- */
let toastT;
function toast(msg){const t=$('#toast');t.textContent=msg;gsap.killTweensOf(t);gsap.timeline().to(t,{y:0,x:0,xPercent:0,opacity:1,duration:.5,ease:'expo.out'}).to(t,{opacity:0,y:40,duration:.4,delay:2.4,ease:'power2.in'});}
gsap.set('#toast',{xPercent:-50,y:40});
function act(a){
  if(a==='register'){ const u=CONFIG.registerUrl||CONFIG.googleFormUrl; if(u)window.open(u,'_blank','noopener'); else toast('Registrations opening soon — stay tuned'); }
  if(a==='form'){ if(CONFIG.googleFormUrl)window.open(CONFIG.googleFormUrl,'_blank','noopener'); else toast('Submission form opening soon — stay tuned'); }
  if(a==='sponsor'){ CONFIG.sponsorUrl?window.open(CONFIG.sponsorUrl,'_blank','noopener'):toast('Partner details coming soon'); }
  if(a==='github'){ window.open(CONFIG.githubUrl,'_blank','noopener'); }
}

/* =====================================================================
   AUDIO — synthesized (Web Audio). No external files, no copyrighted samples.
   ===================================================================== */
const Snd={ctx:null,master:null,bus:null,rev:null,noise:null,on:false,rainG:null,windG:null,drone:null,pr:1,act:0,mus:null,lastHi:0,_in:.5,_inT:.5,step:0,nextT:0,timer:0,
  init(){if(this.ctx)return;const C=window.AudioContext||window.webkitAudioContext;if(!C)return;try{if(navigator.audioSession)navigator.audioSession.type='playback';}catch(e){}const c=this.ctx=new C();const self=this;
    ['createOscillator','createBufferSource'].forEach(k=>{const f=c[k].bind(c);c[k]=function(){const n=f();self.act++;n.addEventListener('ended',()=>{self.act=Math.max(0,self.act-1);});return n;};});
    try{const ub=c.createBuffer(1,1,22050),us=c.createBufferSource();us.buffer=ub;us.connect(c.destination);us.start(0);}catch(e){}
    this.master=c.createGain();this.master.gain.value=0;const comp=c.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=6;this.master.connect(comp);comp.connect(c.destination);
    this.bus=c.createGain();this.bus.connect(this.master);this.mus=c.createGain();this.mus.connect(this.bus);
    const L=(c.sampleRate*(LITE?1.5:3))|0,b=c.createBuffer(1,L,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<L;i++)d[i]=Math.random()*2-1;this.noise=b;
    // reverb impulse
    const RL=(c.sampleRate*(LITE?1.2:2.6))|0,NC=LITE?1:2,ir=c.createBuffer(NC,RL,c.sampleRate),dk=Math.pow(.002,1/RL);for(let ch=0;ch<NC;ch++){const a=ir.getChannelData(ch);let e=1;for(let i=0;i<RL;i++){a[i]=(Math.random()*2-1)*e;e*=dk;}}
    const cv=c.createConvolver();cv.buffer=ir;const rg=c.createGain();rg.gain.value=.55;cv.connect(rg);rg.connect(this.master);this.rev=cv;
    const loop=(type,f,q,g)=>{const s=c.createBufferSource();s.buffer=this.noise;s.loop=true;const fl=c.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q;const gg=c.createGain();gg.gain.value=g;s.connect(fl);fl.connect(gg);gg.connect(this.mus);s.start();return {gg,fl};};
    this.rainG=c.createGain();this.rain2=c.createGain();
    const w=loop('lowpass',420,2,0);this.windG=w.gg;const lf=c.createOscillator();lf.frequency.value=.11;const lg=c.createGain();lg.gain.value=260;lf.connect(lg);lg.connect(w.fl.frequency);lf.start();
    const g=c.createGain();g.gain.value=0;g.connect(this.mus);const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=150;lp.Q.value=5;lp.connect(g);
    [[36.7,'sawtooth',.34],[37.3,'sawtooth',.34],[18.3,'sine',1],[73.4,'triangle',.16]].forEach(([f,t,v])=>{const o=c.createOscillator();o.type=t;o.frequency.value=f;const og=c.createGain();og.gain.value=v;o.connect(og);og.connect(lp);o.start();});
    const lfo=c.createOscillator();lfo.frequency.value=.06;const lg2=c.createGain();lg2.gain.value=90;lfo.connect(lg2);lg2.connect(lp.frequency);lfo.start();
    this.drone=g;this.lp=lp;this.act=0;},
  set(v){if(!this.ctx)return;this.on=v;if(this.ctx.state!=='running')this.ctx.resume().catch(()=>{});const t=this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(t);this.master.gain.linearRampToValueAtTime(v?(LITE?.78:.95):0,t+.6);this.drone.gain.linearRampToValueAtTime(v?.5:0,t+2);
    this.windG.gain.linearRampToValueAtTime(v?.16:0,t+3);this.setStorm(this._st==null?.6:this._st);
    clearInterval(this.timer);if(v){this.nextT=this.ctx.currentTime+.2;this.timer=setInterval(()=>this.sched(),110);}},
  setStorm(v){this._st=v;if(!this.ctx||!this.on)return;const t=this.ctx.currentTime;this.rainG.gain.linearRampToValueAtTime(0,t+.5);this.rain2.gain.linearRampToValueAtTime(0,t+.5);this.windG.gain.linearRampToValueAtTime(.08+v*.22,t+1.2);},
  setInten(v){this._inT=v;},
  env(g,t,a,d,pk){g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(pk,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d);},
  _out(e,rv,t){e.connect(this.pr===0?this.mus:this.bus);if(rv>0){const s=this.ctx.createGain();s.gain.value=rv;e.connect(s);s.connect(this.rev);}},
  burst(d,{type='lowpass',f=800,f2=0,q=1,g=.5,at=.005,delay=0,rv=.25}={}){if(!this.on||!this.ok())return;const c=this.ctx,t=c.currentTime+delay;const s=c.createBufferSource();s.buffer=this.noise;
    const fl=c.createBiquadFilter();fl.type=type;fl.Q.value=q;fl.frequency.setValueAtTime(f,t);if(f2)fl.frequency.exponentialRampToValueAtTime(f2,t+d);
    const e=c.createGain();this.env(e,t,at,d,g);s.connect(fl);fl.connect(e);this._out(e,rv);s.start(t,Math.random()*1.5);s.stop(t+d+.1);},
  tone(type,f1,f2,d,g,delay=0,rv=.2){if(!this.on||!this.ok())return;const c=this.ctx,t=c.currentTime+delay;const o=c.createOscillator();o.type=type;o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(f2,t+d);
    const e=c.createGain();this.env(e,t,.004,d,g);o.connect(e);this._out(e,rv);o.start(t);o.stop(t+d+.1);},
  hit(){this.tone('sine',150,24,1.8,1,0,.4);this.burst(1.5,{f:2400,f2:60,g:.85,rv:.5});this.tone('sawtooth',70,28,1.1,.28);},
  boom(){this.hit();this.tone('sine',46,20,3.4,1,.05,.6);this.burst(3.5,{f:400,f2:34,g:1,at:.05,rv:.7});},
  riser(d=2.4){if(!this.on)return;const c=this.ctx,t=c.currentTime;const o=c.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(50,t);o.frequency.exponentialRampToValueAtTime(900,t+d);
    const fl=c.createBiquadFilter();fl.type='lowpass';fl.frequency.setValueAtTime(200,t);fl.frequency.exponentialRampToValueAtTime(5000,t+d);const e=c.createGain();e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(.24,t+d);e.gain.linearRampToValueAtTime(0,t+d+.05);
    o.connect(fl);fl.connect(e);this._out(e,.3);o.start(t);o.stop(t+d+.1);this.burst(d,{type:'highpass',f:400,f2:6000,g:.3,at:d*.9});},
  tick(){this.tone('square',1900,1300,.04,.05,0,0);},
  blip(){},
  click(){this.tone('square',260,80,.1,.14);this.burst(.08,{type:'bandpass',f:2200,q:3,g:.2});},
  glitch(){this.burst(.1,{type:'bandpass',f:900+Math.random()*3500,q:7,g:.25});this.tone('square',300+Math.random()*900,100,.06,.04);},
  zap(){this.tone('sawtooth',2400,140,.22,.2);this.burst(.2,{type:'bandpass',f:3000,f2:700,q:2,g:.35});for(let i=0;i<4;i++)this.burst(.03,{type:'bandpass',f:1500+Math.random()*5000,q:6,g:.25,delay:i*.04});},
  whoosh(d=.8){this.burst(d,{type:'bandpass',f:260,f2:3400,q:1.2,g:.34,at:d*.4});},
  siren(){for(let i=0;i<3;i++)this.tone('square',1250,1250,.16,.075,i*.26,0);this.tone('sawtooth',90,60,.9,.12);},
  thunder(p=.7,dist=.5){if(!this.on)return;const d0=Math.min(1.5,dist*.45),near=clamp(1-dist/4,.25,1);
    for(let i=0;i<6;i++)this.burst(.05,{type:'bandpass',f:1500+Math.random()*7000,q:5,g:.35*near,delay:i*.025,rv:.1});
    this.burst(.55,{type:'highpass',f:1400,f2:260,g:1.1*near,at:.002,delay:d0,rv:.35});this.burst(.2,{type:'bandpass',f:3200,q:.8,g:.9*near,at:.001,delay:d0});
    this.burst(3.6+p*2.6,{f:520,f2:38,g:.4+p*.8,at:.18,delay:d0+.05,rv:.55});this.burst(4.2,{f:230,f2:32,g:.35+p*.5,at:.7,delay:d0+.5,rv:.6});
    this.tone('sine',52,20,3,.5+p*.6,d0,.3);this.burst(2.4,{f:300,f2:55,g:.4,at:.5,delay:d0+1.5,rv:.8});if(p>.8)this.burst(3,{f:180,f2:30,g:.7,at:1,delay:d0+2.4,rv:.8});},
  swell(){this.tone('sine',55,110,1.4,.35);this.burst(1.2,{type:'bandpass',f:300,f2:900,q:2,g:.12,at:.5});this.whoosh(.7);},
  // generative dark score
  sched(){if(!this.on||!this.ctx)return;const c=this.ctx;this._in+=(this._inT-this._in)*.18;
    if(this.nextT<c.currentTime-.12)this.nextT=c.currentTime+.05;let n=0;
    while(this.nextT<c.currentTime+(LITE?.55:.4)&&n++<4){const st=this.step++;this.pr=0;try{(this['n_'+this.m]||this.note).call(this,st,this.nextT);}finally{this.pr=1;}this.nextT+=this.dur;}},
  ok(){const cap=LITE?16:36,k=this.pr===0?.5:this.pr===2?1.5:1;return this.act<cap*k;},
  duck(){if(!this.mus)return;const t=this.ctx.currentTime,g=this.mus.gain;g.cancelScheduledValues(t);g.setTargetAtTime(.32,t,.03);g.setTargetAtTime(1,t+1,.5);},
  m:'dread',dur:.2273,
  setMode(m){if(m===this.m)return;this.m=m;this.dur={dread:.2273,war:.165,eerie:.31,cyber:.14}[m]||.2273;this.step=0;if(this.on&&!LITE){this.ping();this.whoosh(.9);this.tone('sine',90,30,1.2,.7,0,.5);}},
  _T(t,type,f,d,g,rv,lpf){if(!this.ok())return;const c=this.ctx,o=c.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t);const e=c.createGain();const a=Math.min(.015,d/3);e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(g,t+a);e.gain.exponentialRampToValueAtTime(.0001,t+d);let n=o;if(lpf){const fl=c.createBiquadFilter();fl.type='lowpass';fl.frequency.value=lpf;o.connect(fl);n=fl;}n.connect(e);this._out(e,rv);o.start(t);o.stop(t+d+.1);},
  _N(t,d,g,type,f,q,rv){if(!this.ok())return;const c=this.ctx,s=c.createBufferSource();s.buffer=this.noise;const fl=c.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q||1;const e=c.createGain();e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(g,t+.004);e.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(fl);fl.connect(e);this._out(e,rv||0);s.start(t,Math.random()*1.5);s.stop(t+d+.1);},
  n_war(st,t){const I=Math.max(.5,this._in),roots=[55,55,65.41,49],root=roots[(st>>5)&3];
    if(st%8===0){this._T(t,'sine',95,.5,.9*I,.35);this.kick(t,.6);this._N(t,.3,.3*I,'lowpass',300,1,.6);}
    if(st%8===3||st%16===14){this._T(t,'sine',120,.3,.5*I,.3);}
    if(st%4===2){this._N(t,.05,.07*I,'highpass',7000,1,0);}
    if(st%16===0){this._T(t,'sawtooth',root*2,.9,.16*I,.4,900);this._T(t,'sawtooth',root*3.003,.9,.12*I,.4,900);}
    if(st%32===0){[[2,0],[3,0],[2.378,5]].forEach(([m,dt])=>{this._T(t,'sawtooth',root*m*2,3.2,.05*I,.6,500);});}
    if(st%2===0)this._T(t,'sawtooth',root,.14,.1*I,.1,240);},
  n_eerie(st,t){const I=this._in,roots=[82.41,77.78,73.42,69.3],root=roots[(st>>5)&3];
    if(st%32===0){[1,1.5,2.378,3].forEach((m,i)=>this._T(t,'sine',root*m*2,7,.07,.8,0));this._T(t,'sawtooth',root,7,.05,.6,200);}
    if(st%3===0&&Math.random()>.45){const f=[880,1046.5,1318.5,1568,1760,2093][Math.random()*6|0];this._T(t,'sine',f,2.2,.06,.9,0);this._T(t,'sine',f*2.76,1.1,.025,.9,0);}
    if(st%16===0){this.kick(t,.45);this._T(t,'sine',48,1.5,.5,.5);}
    if(st%11===5&&Math.random()>.5)this._N(t,1.2,.08,'bandpass',1200+Math.random()*3000,6,.9);
    if(st%64===40)this._T(t,'sawtooth',root*.5,5,.14,.8,180);},
  n_cyber(st,t){const I=Math.max(.5,this._in),roots=[65.41,51.91,58.27,48.99],root=roots[(st>>5)&3],pat=[0,0,12,0,7,0,10,12];
    this._T(t,'sawtooth',root*2*Math.pow(2,pat[st%8]/12),.12,.11*I,.25,500+((st%32)/32)*2400);
    if(st%4===0)this.kick(t,.7);
    if(st%4===2)this._N(t,.06,.1*I,'highpass',8000,1,.1);
    if(st%8===4)this._N(t,.18,.2*I,'bandpass',1600,1.5,.4);
    if(st%32===0)this._T(t,'sawtooth',root,2.6,.14,.4,320);
    if(st%16===15)this._N(t,.4,.12,'bandpass',4000,3,.5);},
  ping(){this.tone('sine',1400,1380,1.8,.28,0,.9);this.tone('sine',2100,2080,1,.1,0,.9);},
  clang(){const f=300+Math.random()*500;this.tone('square',f,f*.98,.5,.08,0,.5);this.tone('sine',f*2.76,f*2.7,.7,.07,0,.6);this.burst(.12,{type:'bandpass',f:3500,q:2,g:.2});},
  geiger(){this.burst(.012,{type:'highpass',f:3000,g:.28,rv:0});},
  drop(){this.tone('sine',320,28,1.3,.9,0,.4);this.burst(.9,{type:'lowpass',f:1200,f2:60,g:.5});},
  explode(){this.burst(2,{f:3000,f2:50,g:1,at:.003,rv:.6});this.tone('sine',90,22,2.2,1,0,.5);this.zap();},
  hov(){const sc=[0,2,3,5,7,10,12,14,15,17],f=440*Math.pow(2,sc[Math.random()*sc.length|0]/12);this.tone(Math.random()>.5?'square':'triangle',f,f*1.5,.07,.05,0,.2);},
  stinger(k){[()=>{this.drop();this.ping();},()=>{this.explode();},()=>{this.clang();this.whoosh(.8);this.tone('sine',60,30,1.5,.6);},()=>{this.zap();this.riser(1.2);},()=>{this.boom();}][k%5]();},
  
  note(st,t){const I=this._in,c=this.ctx,roots=[73.42,58.27,49,55],root=roots[(st>>5)&3];
    const T=(type,f,d,g,rv,lpf)=>{const o=c.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t);const e=c.createGain();const a=Math.min(.02,d/3);e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(g,t+a);e.gain.exponentialRampToValueAtTime(.0001,t+d);
      let n=o;if(lpf){const fl=c.createBiquadFilter();fl.type='lowpass';fl.frequency.value=lpf;o.connect(fl);n=fl;}n.connect(e);this._out(e,rv);o.start(t);o.stop(t+d+.1);};
    if(st%32===0){[[2,0],[3,0],[2.378,6]].forEach(([m,dt])=>{const o=c.createOscillator();o.type='sawtooth';o.frequency.value=root*m;o.detune.value=dt;const fl=c.createBiquadFilter();fl.type='lowpass';fl.frequency.value=420+I*500;const e=c.createGain();e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(.05+I*.05,t+2.2);e.gain.linearRampToValueAtTime(0,t+7);o.connect(fl);fl.connect(e);this._out(e,.5);o.start(t);o.stop(t+7.2);});}
    if(st%4===0&&I>.2){this.kick(t,.35+I*.55);}
    if(st%16===10&&I>.5){this.burst(.25,{type:'bandpass',f:1800,q:1.2,g:.22*I,delay:t-c.currentTime,rv:.5});}
    if(I>.4&&st%2===0){T('sawtooth',root,.2,.1*I,.1,260+I*300);}
    if(I>.55&&st%2===1){this.burst(.05,{type:'highpass',f:7500,g:.05*I,delay:t-c.currentTime,rv:.05});}
    if(I>.3&&st%2===0&&Math.random()>.45){const sc=[0,3,5,7,10,12,15,17];T('sine',root*4*Math.pow(2,sc[Math.random()*sc.length|0]/12),.7,.05*I+.015,.7);}
    if(st%128===0&&I>.65){T('sawtooth',root*.5,3.4,.2,.6,300);T('sawtooth',root*.5*1.007,3.4,.2,.6,300);}},
  kick(t,g){if(!this.ok())return;const c=this.ctx,o=c.createOscillator();o.type='sine';o.frequency.setValueAtTime(110,t);o.frequency.exponentialRampToValueAtTime(34,t+.25);const e=c.createGain();e.gain.setValueAtTime(g,t);e.gain.exponentialRampToValueAtTime(.0001,t+.45);o.connect(e);this._out(e,.1);o.start(t);o.stop(t+.5);}
};
(function(){
  ['thunder','hit','boom','explode','stinger','riser','drop'].forEach(k=>{const f=Snd[k];Snd[k]=function(...a){if(!this.on||!this.ctx)return;const n=performance.now();if(LITE&&n-this.lastHi<260)return;this.lastHi=n;const o=this.pr;this.pr=2;this.duck();try{f.apply(this,a);}finally{this.pr=o;}};});
  const gap=LITE?{tick:140,blip:170,hov:320,glitch:240,geiger:110,click:80,zap:160,whoosh:160,clang:220,siren:500,swell:300,ping:300,siren_:0}:{tick:70,blip:60,hov:70,glitch:80,zap:50,whoosh:60,clang:100};
  Object.keys(gap).forEach(k=>{const f=Snd[k],g=gap[k];if(!f||!g)return;let last=0;Snd[k]=function(...a){const n=performance.now();if(n-last<g||!this.on)return;last=n;return f.apply(this,a);};});
  const wake=()=>{const c=Snd.ctx;if(Snd.on&&c&&c.state!=='running')c.resume().catch(()=>{});};
  ['pointerdown','touchend','keydown'].forEach(ev=>addEventListener(ev,wake,{passive:true}));
  document.addEventListener('visibilitychange',()=>{const c=Snd.ctx;if(!c||!Snd.on)return;clearInterval(Snd.timer);if(document.hidden){c.suspend().catch(()=>{});}else{c.resume().catch(()=>{}).then(()=>{Snd.act=0;Snd.nextT=c.currentTime+.2;clearInterval(Snd.timer);Snd.timer=setInterval(()=>Snd.sched(),110);});}});
})();
let lastTick=0;const tick=()=>{const n=performance.now();if(n-lastTick>70){lastTick=n;Snd.tick();}};
const sndBtn=$('#snd'),sndl=$('#sndl');
function setSound(v){sndBtn.classList.toggle('on',v);sndl.textContent=v?'Sound on':'Sound off';Snd.init();Snd.set(v);if(v)Snd.setInten(storm?storm.inten:.5);}
sndBtn.addEventListener('click',()=>{setSound(!Snd.on);if(Snd.on)Snd.click();});

/* =====================================================================
   FX CANVAS — ash, rain, THUNDERSTORM (strikes, danger zones, charge)
   ===================================================================== */
const cv=$('#fx'),cx=cv.getContext('2d');let W,H,DPR,em=[],rain=[],bolts=[],impacts=[],sparks=[],warns=[];
const storm={lvl:.7,tgt:.7,heat:0,strikes:0,charge:0,charging:false,inten:.6};
const amb={v:.0};
function fxSize(){DPR=LITE?1:Math.min(devicePixelRatio||1,1.5);W=cv.width=Math.floor(innerWidth*DPR);H=cv.height=Math.floor(innerHeight*DPR);
  const n=LITE||RM?0:150;em=Array.from({length:n},()=>mkE(true));
  const rn=0;rain=Array.from({length:rn},()=>mkR(true));}
function mkE(init){return{x:Math.random()*W,y:init?Math.random()*H:H+10,vx:(Math.random()-.5)*.3*DPR,vy:-(.15+Math.random()*.7)*DPR,r:(.6+Math.random()*1.6)*DPR,a:.15+Math.random()*.6,tw:Math.random()*6.28};}
function mkR(init){return{x:Math.random()*(W+300*DPR),y:init?Math.random()*H:-40,l:(10+Math.random()*26)*DPR,v:(18+Math.random()*20)*DPR,a:.1+Math.random()*.22};}
function gen(x1,y1,x2,y2,disp,out){if(disp<4*DPR){out.push([x1,y1,x2,y2]);return;}const mx=(x1+x2)/2+(Math.random()-.5)*disp,my=(y1+y2)/2+(Math.random()-.5)*disp*.3;gen(x1,y1,mx,my,disp/2,out);gen(mx,my,x2,y2,disp/2,out);}
const shakeEls=[];let shakeO={v:0};
function shake(p){if(RM||LITE)return;if(!shakeEls.length)$$('#hbg,#hc,.shud,.h2,.psghost,#netc,.fmega').forEach(e=>shakeEls.push(e));
  gsap.killTweensOf(shakeO);shakeO.v=Math.max(shakeO.v,p);
  gsap.to(shakeO,{v:0,duration:.5+p*1.1,ease:'power3.out',onUpdate(){const v=shakeO.v;for(const e of shakeEls)e.style.translate=`${((Math.random()-.5)*34*v).toFixed(1)}px ${((Math.random()-.5)*24*v).toFixed(1)}px`;},onComplete(){for(const e of shakeEls)e.style.translate='';}});}
function ambFlash(p){gsap.killTweensOf(amb);gsap.timeline().to(amb,{v:.55+p*.45,duration:.04}).to(amb,{v:.12,duration:.06}).to(amb,{v:.5+p*.4,duration:.05}).to(amb,{v:0,duration:.9+p*.8,ease:'power2.out'});}
function shock(p){const m=$('#mega');if(LITE||!m||scrollY>innerHeight)return;const d=$('#smapd');m.classList.add('shock');const o={v:60+p*90};gsap.to(o,{v:0,duration:.7,ease:'power3.out',onUpdate:()=>d.setAttribute('scale',o.v),onComplete:()=>m.classList.remove('shock')});}
const kmEl=$('#sdist'),stkEl=$('#stk'),thEl=$('#sthreat');
function strike(o={}){
  if(RM)return;const p=o.power==null?.6:o.power;
  const x=(o.x!=null?o.x*DPR:W*(.06+Math.random()*.88)),gy=(o.y!=null?o.y*DPR:H*(.5+Math.random()*.4)),out=[],x2=o.x!=null?x:x+(Math.random()-.5)*W*.22;
  gen(x,-10,x2,gy,W*(.1+p*.1),out);
  const n=out.length,nb=LITE?1+Math.floor(p*2):3+Math.floor(p*7);
  for(let i=0;i<nb;i++){const s=out[Math.floor(n*(.08+Math.random()*.8))],b=[];gen(s[2],s[3],s[2]+(Math.random()-.5)*W*.34,s[3]+H*(.08+Math.random()*.34),W*.07,b);b.forEach(q=>q.push(1));out.push(...b);}
  bolts.push({s:out,l:1,w:.7+p*1.5,ix:x2});impacts.push({x:x2,y:gy,l:1,p});
  const nsp=LITE?6+p*8:14+p*30;
  for(let i=0;i<nsp;i++){const a=Math.random()*Math.PI,v=(2+Math.random()*9)*DPR*(.5+p);sparks.push({x:x2,y:gy,vx:Math.cos(a)*v*(Math.random()<.5?-1:1),vy:-Math.sin(a)*v,l:1});}
  const fl=.3+p*.65;gsap.timeline().fromTo('#flash',{opacity:fl},{opacity:0,duration:.06}).to('#flash',{opacity:fl*.85,duration:.04}).to('#flash',{opacity:0,duration:.35,ease:'none'}).to('#flash',{opacity:fl*.5,duration:.03}).to('#flash',{opacity:0,duration:.8+p*.8,ease:'power3.out'});
  ambFlash(p);shake(p);shock(p);
  const dist=o.dist!=null?o.dist:.2+Math.random()*2.8;if(!LITE||o.loud)Snd.thunder(p,dist);
  storm.strikes++;storm.heat=Math.min(4,storm.heat+.5+p);if(stkEl)stkEl.textContent=String(storm.strikes).padStart(4,'0');if(kmEl)kmEl.textContent=dist.toFixed(1)+' KM';
  return dist;}
function bolt(strong){strike({power:strong?1:.45});}
function hudThreat(){if(!thEl)return;const h=storm.heat;thEl.textContent=h>2.6?'CATASTROPHIC':h>1.4?'EXTREME':h>.5?'SEVERE':'ELEVATED';}
setInterval(()=>{storm.heat=Math.max(0,storm.heat-.25);hudThreat();},1000);
let fxOn=true,lastT=performance.now(),wind=0;
const trail=[];const TN=22;
function fxLoop(){requestAnimationFrame(fxLoop);if(document.hidden||!fxOn)return;if(LITE&&!bolts.length&&!impacts.length&&!sparks.length&&!storm.charging){if(fxLoop._d){cx.clearRect(0,0,W,H);fxLoop._d=false;}lastT=performance.now();return;}fxLoop._d=true;const now=performance.now(),dt=Math.min(50,now-lastT)/16.7;lastT=now;cx.clearRect(0,0,W,H);
  storm.lvl+=(storm.tgt-storm.lvl)*.03;wind=-.28+Math.sin(now*.00035)*.18+Math.sin(now*.0011)*.06;
  const mx=P.x*DPR,my=P.y*DPR;
  // rain
  if(rain.length){const act=Math.floor(rain.length*(.25+storm.lvl*.75));cx.strokeStyle='rgba(205,215,235,.30)';cx.lineWidth=1*DPR;cx.beginPath();
    for(let i=0;i<act;i++){const r=rain[i];r.y+=r.v*dt;r.x+=r.v*wind*dt;if(r.y>H||r.x<-60){r.x=Math.random()*(W+300*DPR);r.y=-40;}cx.moveTo(r.x,r.y);cx.lineTo(r.x-r.l*wind,r.y-r.l);}cx.stroke();}
  // ash
  for(const p of em){p.x+=p.vx+Math.sin(p.tw+=.01)*.15*DPR;p.y+=p.vy;const dx=p.x-mx,dy=p.y-my,d2=dx*dx+dy*dy,R=140*DPR;
    if(d2<R*R){const d=Math.sqrt(d2)||1,f=(1-d/R)*2.2*DPR;p.x+=dx/d*f;p.y+=dy/d*f;}
    if(p.y<-10||p.x<-10||p.x>W+10)Object.assign(p,mkE(false));
    cx.fillStyle=`rgba(225,228,235,${p.a*(.5+.5*Math.sin(p.tw*3))})`;cx.fillRect(p.x,p.y,p.r,p.r);}
  // pointer trail
  if(!COARSE&&entered){const last=trail[trail.length-1];trail.push({x:last?last.x+(mx-last.x)*.5:mx,y:last?last.y+(my-last.y)*.5:my});if(trail.length>TN)trail.shift();
    cx.lineCap='round';cx.lineJoin='round';for(let i=1;i<trail.length;i++){const a=i/trail.length;cx.strokeStyle=`rgba(255,255,255,${a*.45})`;cx.lineWidth=a*2.6*DPR;cx.beginPath();cx.moveTo(trail[i-1].x,trail[i-1].y);cx.lineTo(trail[i].x,trail[i].y);cx.stroke();}}
  // tesla arcs from cursor
  if(!COARSE&&entered&&!RM){const spd=Math.hypot(mx-(fxLoop._px==null?mx:fxLoop._px),my-(fxLoop._py==null?my:fxLoop._py));fxLoop._px=mx;fxLoop._py=my;const na=1+Math.min(5,spd/(10*DPR)|0)+(storm.charging?3:0);
    cx.globalCompositeOperation='lighter';cx.lineCap='round';cx.lineJoin='round';
    for(let i=0;i<na;i++){const a=Math.random()*6.283,r=(30+Math.random()*(70+spd))*DPR,o=[];gen(mx,my,mx+Math.cos(a)*r,my+Math.sin(a)*r,34*DPR,o);
      cx.strokeStyle='rgba(160,190,255,.22)';cx.lineWidth=5*DPR;cx.beginPath();for(const q of o){cx.moveTo(q[0],q[1]);cx.lineTo(q[2],q[3]);}cx.stroke();
      cx.strokeStyle='rgba(255,255,255,.85)';cx.lineWidth=1*DPR;cx.beginPath();for(const q of o){cx.moveTo(q[0],q[1]);cx.lineTo(q[2],q[3]);}cx.stroke();}
    cx.globalCompositeOperation='source-over';}
  // danger warnings
  for(let i=warns.length-1;i>=0;i--){const w=warns[i];w.t+=dt/60;const k=Math.min(1,w.t/w.dur),R=(150-110*k)*DPR,blink=Math.sin(now*.04)>0;
    cx.strokeStyle=`rgba(255,255,255,${.35+.5*k})`;cx.lineWidth=1.4*DPR;cx.setLineDash([6*DPR,6*DPR]);cx.beginPath();cx.arc(w.x,w.y,R,0,6.283);cx.stroke();cx.setLineDash([]);
    cx.beginPath();cx.moveTo(w.x-R-14*DPR,w.y);cx.lineTo(w.x+R+14*DPR,w.y);cx.moveTo(w.x,w.y-R-14*DPR);cx.lineTo(w.x,w.y+R+14*DPR);cx.stroke();
    if(blink){cx.fillStyle='#fff';cx.font=`700 ${11*DPR}px monospace`;cx.textAlign='center';cx.fillText('! IMPACT ZONE — MOVE !',w.x,w.y-R-22*DPR);}
    if(k>=1){warns.splice(i,1);const d=Math.hypot(P.x*DPR-w.x,P.y*DPR-w.y)/DPR;strike({x:w.x/DPR,y:w.y/DPR,power:.95,dist:.1});if(d<120&&!COARSE){shake(1.4);Snd.zap();toast('DIRECT HIT — GRID UNSTABLE');gsap.fromTo('.vig',{opacity:1},{opacity:1,filter:'brightness(3)',duration:.1,yoyo:true,repeat:3});}}}
  // charge ring
  if(storm.charging){storm.charge=Math.min(1,storm.charge+dt/80);const R=(14+storm.charge*70)*DPR+Math.sin(now*.05)*3*DPR;cx.strokeStyle=`rgba(255,255,255,${.4+storm.charge*.6})`;cx.lineWidth=(1+storm.charge*3)*DPR;cx.beginPath();cx.arc(mx,my,R,0,6.283);cx.stroke();
    for(let i=0;i<3;i++){const a=Math.random()*6.283,r2=R*(.4+Math.random()*.7);cx.beginPath();cx.moveTo(mx+Math.cos(a)*R,my+Math.sin(a)*R);cx.lineTo(mx+Math.cos(a)*r2+(Math.random()-.5)*20*DPR,my+Math.sin(a)*r2+(Math.random()-.5)*20*DPR);cx.stroke();}
    const sc=$('#schg');if(sc)sc.style.transform=`scaleX(${storm.charge})`;}
  // bolts
  cx.globalCompositeOperation='lighter';
  for(let i=bolts.length-1;i>=0;i--){const b=bolts[i];const a=b.l*(Math.random()>.2?1:.3),w=b.w*DPR;
    cx.lineCap='round';cx.lineJoin='round';
    cx.strokeStyle=`rgba(120,150,255,${.07*a})`;cx.lineWidth=46*w;cx.beginPath();for(const s of b.s){if(s[4])continue;cx.moveTo(s[0],s[1]);cx.lineTo(s[2],s[3]);}cx.stroke();
    cx.strokeStyle=`rgba(170,195,255,${.2*a})`;cx.lineWidth=18*w;cx.beginPath();for(const s of b.s){cx.moveTo(s[0],s[1]);cx.lineTo(s[2],s[3]);}cx.stroke();
    cx.strokeStyle=`rgba(235,242,255,${.7*a})`;cx.lineWidth=6*w;cx.beginPath();for(const s of b.s){if(s[4])continue;cx.moveTo(s[0],s[1]);cx.lineTo(s[2],s[3]);}cx.stroke();
    cx.strokeStyle=`rgba(255,255,255,${a})`;cx.lineWidth=2.6*w;cx.beginPath();for(const s of b.s){cx.moveTo(s[0],s[1]);cx.lineTo(s[2],s[3]);}cx.stroke();
    b.l-=.022*dt;if(b.l<=0)bolts.splice(i,1);}
  for(let i=impacts.length-1;i>=0;i--){const m=impacts[i],r=(1-m.l)*(260+m.p*340)*DPR;cx.strokeStyle=`rgba(255,255,255,${m.l*.8})`;cx.lineWidth=(2+m.l*5)*DPR;cx.beginPath();cx.ellipse(m.x,m.y,r,r*.28,0,0,6.283);cx.stroke();
    const g=cx.createRadialGradient(m.x,m.y,0,m.x,m.y,r*.7+10);g.addColorStop(0,`rgba(255,255,255,${m.l*.7})`);g.addColorStop(1,'rgba(255,255,255,0)');cx.fillStyle=g;cx.beginPath();cx.arc(m.x,m.y,r*.7+10,0,6.283);cx.fill();m.l-=.035*dt;if(m.l<=0)impacts.splice(i,1);}
  cx.globalCompositeOperation='source-over';
  for(let i=sparks.length-1;i>=0;i--){const q=sparks[i];q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=.35*DPR*dt;q.l-=.025*dt;cx.fillStyle=`rgba(255,255,255,${Math.max(0,q.l)})`;cx.fillRect(q.x,q.y,2*DPR,2*DPR);if(q.l<=0)sparks.splice(i,1);}
  // hero torch
  const hd=$('#hdark');if(hd&&!LITE&&scrollY<innerHeight*1.1){const hero=hd.parentElement,top=hero.getBoundingClientRect().top;let tx=P.x,ty=P.y-top;
    if(COARSE||!entered){tx=innerWidth*(.5+.3*Math.sin(now*.0004));ty=innerHeight*(.45+.18*Math.cos(now*.00057));}
    hd._x=(hd._x==null?tx:hd._x+(tx-hd._x)*.12);hd._y=(hd._y==null?ty:hd._y+(ty-hd._y)*.12);
    hd.style.setProperty('--hx',hd._x+'px');hd.style.setProperty('--hy',hd._y+'px');hd.style.setProperty('--hr',(COARSE?210:340)+Math.sin(now*.003)*14+storm.heat*22+'px');hd.style.setProperty('--amb',(.07+amb.v).toFixed(3));}
}
fxSize();let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(fxSize,150);});fxLoop();
// ambient strikes + danger strikes aimed at the visitor
(function randomBolts(){setTimeout(()=>{if(entered&&!document.hidden)strike({power:.25+Math.random()*.5});randomBolts();},(LITE?8500:4200)+Math.random()*(LITE?9000:5200));})();
(function danger(){setTimeout(()=>{if(entered&&!document.hidden&&!RM&&!LITE&&warns.length<1){const a=Math.random()*6.283,r=(COARSE?0:70+Math.random()*190);const x=clamp((COARSE?Math.random()*innerWidth:P.x+Math.cos(a)*r),40,innerWidth-40),y=clamp((COARSE?innerHeight*(.4+Math.random()*.4):P.y+Math.sin(a)*r*.6),120,innerHeight-40);
  warns.push({x:x*DPR,y:y*DPR,t:0,dur:1.15});Snd.siren();}danger();},11000+Math.random()*9000);})();
// hold to charge, release to call a strike where you point (desktop only; touch uses scroll)
if(!COARSE&&!LITE){
  addEventListener('pointerdown',e=>{if(!entered||e.button>0||e.target.closest('a,button,input,textarea,[data-act],#snd,#menu,.term,#netc'))return;storm.charging=true;storm.charge=0;Snd.riser(1.4);const c=$('#callstorm');if(c&&!c._h){c._h=1;gsap.to(c,{opacity:0,duration:.6});}});
  addEventListener('pointerup',e=>{if(!storm.charging)return;storm.charging=false;const ch=storm.charge;storm.charge=0;const sc=$('#schg');if(sc)sc.style.transform='scaleX(0)';strike({x:e.clientX,y:e.clientY,power:.3+ch*.7,dist:.1+(1-ch)*.8});});
  addEventListener('pointercancel',()=>{storm.charging=false;});
}

/* ---------------- pointer / cursor ---------------- */
let lpx=P.x,lpy=P.y;
addEventListener('pointermove',e=>{P.x=e.clientX;P.y=e.clientY;},{passive:true});
if(!COARSE){
  const cxq=gsap.quickTo('#cur','x',{duration:.08}),cyq=gsap.quickTo('#cur','y',{duration:.08});
  const rxq=gsap.quickTo('#ring','x',{duration:.45,ease:'power3'}),ryq=gsap.quickTo('#ring','y',{duration:.45,ease:'power3'});
  const gxq=gsap.quickTo('#glow','x',{duration:1,ease:'power3'}),gyq=gsap.quickTo('#glow','y',{duration:1,ease:'power3'});
  let firstMove=true;
  addEventListener('pointermove',e=>{if(firstMove){firstMove=false;document.body.classList.add('hascur');gsap.set(['#cur','#ring','#glow'],{x:e.clientX,y:e.clientY});gsap.to(['#cur','#ring','#glow'],{opacity:1,duration:.3});}cxq(e.clientX);cyq(e.clientY);rxq(e.clientX);ryq(e.clientY);gxq(e.clientX);gyq(e.clientY);},{passive:true});
  const ringl=$('#ringl');
  document.addEventListener('pointerover',e=>{const t=e.target.closest('a,button,[data-cursor],.nd,.ck li');if(!t)return;document.body.classList.add('hov');
    ringl.textContent=t.dataset.cursor||(t.matches('.btn,#burger,#snd')?'GO':t.matches('.nd')?'LINK':t.matches('.ck li')?'CHECK':'OPEN');});
  document.addEventListener('pointerout',e=>{const t=e.target.closest('a,button,[data-cursor],.nd,.ck li');if(t&&!t.contains(e.relatedTarget))document.body.classList.remove('hov');});
}
document.addEventListener('pointerover',e=>{if(e.target.closest('[data-snd],.btn,.pc,.sp,.ev,.nd'))tick();});
document.addEventListener('click',e=>{if(e.target.closest('a,button,.nd,.ck li'))Snd.click();});

/* magnetic */
function magnetic(el){if(COARSE||RM)return;const xq=gsap.quickTo(el,'x',{duration:.6,ease:'elastic.out(1,.45)'}),yq=gsap.quickTo(el,'y',{duration:.6,ease:'elastic.out(1,.45)'});
  el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();xq((e.clientX-r.left-r.width/2)*.35);yq((e.clientY-r.top-r.height/2)*.45);});
  el.addEventListener('pointerleave',()=>{xq(0);yq(0);});}

/* tilt + spotlight */
function tilt(el,max=9){if(COARSE||RM)return;gsap.set(el,{transformPerspective:900});const rx=gsap.quickTo(el,'rotationX',{duration:.5,ease:'power3'}),ry=gsap.quickTo(el,'rotationY',{duration:.5,ease:'power3'});
  el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;
    el.style.setProperty('--mx',px*100+'%');el.style.setProperty('--my',py*100+'%');ry((px-.5)*max*2);rx((.5-py)*max*2);});
  el.addEventListener('pointerleave',()=>{rx(0);ry(0);});}

/* scramble */
const GL='▓▒░█<>/\\|{}[]#$%&*+=-_';
function scramble(el,final,dur=.7){if(el._sc)el._sc.kill();const o={p:0};el._sc=gsap.to(o,{p:1,duration:dur,ease:'none',onUpdate(){let s='';for(let i=0;i<final.length;i++)s+=final[i]===' '||final[i]==='\n'?final[i]:(i<o.p*final.length?final[i]:GL[Math.random()*GL.length|0]);el.textContent=s;},onComplete(){el.textContent=final;}});}

/* split text into masked words/chars */
function split(el,chars=true){const html=el.innerHTML;const walk=(node,out)=>{node.childNodes.forEach(n=>{if(n.nodeType===3){n.textContent.split(/(\s+)/).forEach(tk=>{if(!tk)return;if(/^\s+$/.test(tk)){out.appendChild(document.createTextNode(' '));return;}
      const w=document.createElement('span');w.className='w';if(chars){[...tk].forEach(ch=>{const c=document.createElement('span');c.className='c';c.textContent=ch;w.appendChild(c);});}else{const c=document.createElement('span');c.className='c';c.textContent=tk;w.appendChild(c);}out.appendChild(w);});}
    else if(n.nodeName==='BR'){out.appendChild(n.cloneNode());}else{const cl=n.cloneNode(false);walk(n,cl);out.appendChild(cl);}});};
  const holder=document.createElement('div');walk(el,holder);el.innerHTML=holder.innerHTML;el.setAttribute('aria-label',el.textContent);return $$('.c',el);}

/* =====================================================================
   BUILD DYNAMIC CONTENT
   ===================================================================== */
// marquee
const MQ=['The world isn\'t ending','It\'s being rebuilt','DoomsNight 2026','GDG on Campus NSEC','14—20 December'];
$$('[data-mq]').forEach((m,k)=>{const row=MQ.map((t,i)=>`<span class="${(i+k)%2?'o':''}">${t}</span>`).join('');m.innerHTML=row+row+row+row;});

// archive
const arcg=$('#arcg');
CONFIG.archive.forEach((a,i)=>{const el=document.createElement('article');el.className='ac';el.dataset.cursor='PLAY';
  el.innerHTML=`<div class="duo rev"><video muted loop playsinline preload="none" poster="${a.poster}" data-src="${a.src}"></video></div><div class="meta"><span>ARCHIVE_${pad(i+1)}</span><span class="rec">● REC</span></div>`;arcg.appendChild(el);});
// chronicle
const chp=$('#chpanels');
CONFIG.chapters.forEach((c,i)=>{const el=document.createElement('article');el.className='ch';
  el.innerHTML=`<div class="duo"><img src="${c.img}" alt="" ${i?'loading="lazy"':''}></div><div class="num">${pad(i+1)}</div><div class="tx"><div class="k">CHAPTER ${pad(i+1)} / ${pad(CONFIG.chapters.length)}</div><h3>${c.t}</h3><p>${c.d}</p></div>`;chp.appendChild(el);});
// timeline
const tlt=$('#tltrack');
CONFIG.timeline.forEach((t,i)=>{const n=t.date.split(' ')[0];const el=document.createElement('article');el.className='tli'+(t.key?' key':'')+(!t.key?' alt':'');el.dataset.i=pad(i+1);
  el.innerHTML=`${t.img?`<div class="tbg duo"><img loading="lazy" src="${t.img}" alt=""></div>`:''}<div class="st">${t.st||'Phase '+pad(i+1)}</div><div class="num">${n}</div><div class="mo">${t.date} 2026</div><h3>${t.lab}</h3><p>${t.d}</p>`;tlt.appendChild(el);});
const rail=$('#rail');CONFIG.timeline.forEach((t,i)=>{const m=document.createElement('div');m.className='mk';m.style.left=(i/(CONFIG.timeline.length-1)*100)+'%';m.innerHTML=`<span>${t.date.split(' ')[0]}</span>`;rail.appendChild(m);});

// ---- Doomscript: original Latveria-style cipher alphabet (fan-made, procedural) ----
const DSG={};
function dsGlyph(ch){if(DSG[ch])return DSG[ch];let seed=ch.charCodeAt(0)*7919+104729;const r=()=>{seed=(seed*9301+49297)%233280;return seed/233280;};
  const px=[0,1,2].flatMap(x=>[0,1,2,3].map(y=>[3+x*7,9+y*6]));let a=Math.floor(r()*3);let d=`M0 3H20M${px[a*4][0]} 3L${px[a*4][0]} ${px[a*4][1]}`;let cur=a*4;const n=2+Math.floor(r()*3);
  for(let i=0;i<n;i++){let nx;do{nx=Math.floor(r()*12);}while(nx===cur);d+=`L${px[nx][0]} ${px[nx][1]}`;cur=nx;}
  const t=r();const extra=t>.66?`<circle cx="${px[Math.floor(r()*12)][0]}" cy="${28}" r="1.5"/>`:t>.33?`<path pathLength="1" d="M${px[11][0]-4} 28H${px[11][0]+4}"/>`:'';
  return DSG[ch]=`<svg class="dsg" viewBox="-1 0 22 30" aria-hidden="true"><path pathLength="1" d="${d}"/>${extra}</svg>`;}
function DS(txt){return '<span class="ds" aria-hidden="true">'+String(txt).toUpperCase().split(' ').map(w=>`<span class="dsw">${[...w].map(dsGlyph).join('')}</span>`).join('')+'</span>';}
if($('#dsleg'))$('#dsleg').innerHTML=DS('The vault opens')+'<em>Doomscript · translation: the vault opens 13 Dec</em>';

// ---- Incursion: castles ----
function castleSVG(id){const rnd=(()=>{let q=id.length*77+5;return()=>{q=(q*9301+49297)%233280;return q/233280;};})();
  let p='';const R=(x,y,w,h)=>`<path d="M${x} ${y}h${w}v${h}h${-w}z"/>`,T=(x,y,w,h)=>R(x,y,w,h);
  p+=R(0,400,1600,120);for(let x=0;x<1600;x+=40)p+=R(x,386,22,14);
  p+=R(200,330,1200,190);for(let x=200;x<1400;x+=36)p+=R(x,316,20,14);
  const tw=(cx,w,top,apex)=>{p+=R(cx-w/2,top,w,520-top)+R(cx-w/2-7,top-8,w+14,8)+`<path d="M${cx-w/2-9} ${top-8}L${cx} ${apex}L${cx+w/2+9} ${top-8}z"/>`;p+=R(cx-3,apex-44,6,46)+`<path d="M${cx+3} ${apex-44}l22 7l-22 7z"/>`;};
  tw(800,200,150,50);tw(560,124,225,128);tw(1040,124,225,128);tw(330,104,272,196);tw(1270,104,272,196);tw(110,92,332,262);tw(1490,92,332,262);tw(690,54,110,70);tw(910,54,110,70);
  let win='';[[800,[190,250,310]],[560,[260,320]],[1040,[260,320]],[330,[310,370]],[1270,[310,370]],[110,[370,430]],[1490,[370,430]],[690,[150]],[910,[150]]].forEach(([cx,ys])=>ys.forEach(y=>{win+=`<path class="wn" style="animation-delay:${(-rnd()*4).toFixed(2)}s" d="M${cx-4} ${y+22}v-16q4-8 8 0v16z"/>`;}));
  for(let x=260;x<1360;x+=96)if(Math.abs(x-800)>140)win+=`<path class="wn" style="animation-delay:${(-rnd()*4).toFixed(2)}s" d="M${x-3} 372v-16q3-6 6 0v16z"/>`;
  return `<svg viewBox="0 0 1600 520" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><g id="${id}">${p}</g><linearGradient id="gtg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity=".1"/></linearGradient></defs><use class="o" href="#${id}"/><use class="f" href="#${id}"/><path class="gt" d="M752 520V452Q800 396 848 452V520z" opacity=".85"/>${win}</svg>`;}

$('#incds').innerHTML=DS('Incursion');
$('#inccap').innerHTML=DS('Latveria')+'<span>Latveria · Castle Doom — another world tears through our sky</span>';

// ---- Incursion: scene canvas (rift, shards, shockwave) ----
const INC=(function(){const sec=$('#incursion'),c=$('#incv'),x=c.getContext('2d');let w=0,h=0,dp=1,p=RM?.72:0,vis=false,lastGen=0,fr=0,segs=[];
  const stars=Array.from({length:LITE?60:150},()=>({x:Math.random(),y:Math.random(),r:Math.random()*1.3+.2,a:Math.random()}));
  const NS=LITE?20:42,shards=Array.from({length:NS},()=>({a:Math.random()*6.283,s:.3+Math.random()*1.3,r:10+Math.random()*50,rot:Math.random()*6.283,rs:(Math.random()-.5)*4,pts:Array.from({length:5},(_,i)=>[Math.cos(i/5*6.283)*(.6+Math.random()*.7),Math.sin(i/5*6.283)*(.6+Math.random()*.7)])}));
  const cracks=Array.from({length:LITE?6:12},(_,i)=>({a:(i%2?0:Math.PI)+(Math.random()-.5)*.9,l:.35+Math.random()*.65,t:i/12*.28}));
  function size(){dp=LITE?1:Math.min(devicePixelRatio||1,1.5);w=c.width=Math.floor(sec.clientWidth*dp);h=c.height=Math.floor(sec.clientHeight*dp);}
  function gen(x1,y1,x2,y2,d,o){if(d<5*dp){o.push([x1,y1,x2,y2]);return;}const mx=(x1+x2)/2+(Math.random()-.5)*d,my=(y1+y2)/2+(Math.random()-.5)*d*.8;gen(x1,y1,mx,my,d/2,o);gen(mx,my,x2,y2,d/2,o);}
  function draw(now){x.clearRect(0,0,w,h);const cx=w/2,cy=h*.4;
    for(const s of stars){x.fillStyle=`rgba(255,255,255,${s.a*(.3+p*.5)*(.6+.4*Math.sin(now*.002+s.x*40))})`;x.fillRect(s.x*w,s.y*h,s.r*dp,s.r*dp);}
    const pre=Math.min(1,p/.55);
    x.globalCompositeOperation='lighter';
    // rift glow band
    const ry=(6+pre*70+(p>.55?(p-.55)*300:0))*dp,rx=w*.55*Math.min(1,.15+pre);const g=x.createRadialGradient(0,0,0,0,0,rx);g.addColorStop(0,`rgba(255,255,255,${.12+pre*.45})`);g.addColorStop(1,'rgba(255,255,255,0)');
    x.save();x.translate(cx,cy);x.scale(1,ry/rx);x.fillStyle=g;x.beginPath();x.arc(0,0,rx,0,6.283);x.fill();x.restore();
    // cracks
    if(p>.12){if(now-lastGen>85){lastGen=now;segs=cracks.map(k=>{const L=Math.max(0,Math.min(1,(pre-k.t)/(1-k.t)))*w*.5*k.l,o=[];if(L>10*dp)gen(cx,cy,cx+Math.cos(k.a)*L,cy+Math.sin(k.a)*L*.55,L*.35,o);return o;});}
      x.lineCap='round';x.lineJoin='round';const al=Math.min(1,pre*1.4)*(p>.8?.5:1);
      for(const o of segs){if(!o.length)continue;x.strokeStyle=`rgba(150,180,255,${.1*al})`;x.lineWidth=16*dp;x.beginPath();for(const q of o){x.moveTo(q[0],q[1]);x.lineTo(q[2],q[3]);}x.stroke();
        x.strokeStyle=`rgba(255,255,255,${.95*al})`;x.lineWidth=(1.2+pre*1.6)*dp;x.beginPath();for(const q of o){x.moveTo(q[0],q[1]);x.lineTo(q[2],q[3]);}x.stroke();}}
    // impact: shockwave + shards
    if(p>.55){const k=p-.55,fade=Math.max(0,1-k/.32);x.strokeStyle=`rgba(255,255,255,${fade})`;x.lineWidth=(2+fade*8)*dp;x.beginPath();x.ellipse(cx,cy,k*w*1.6,k*w*.5,0,0,6.283);x.stroke();
      if(!LITE){x.strokeStyle=`rgba(180,200,255,${fade*.5})`;x.lineWidth=2*dp;x.beginPath();x.ellipse(cx,cy,k*w*2.4,k*w*.8,0,0,6.283);x.stroke();}
      x.globalCompositeOperation='source-over';
      for(const sh of shards){const d=k*w*.85*sh.s,px=cx+Math.cos(sh.a)*d,py=cy+Math.sin(sh.a)*d*.7,al=Math.max(0,1-k/.45);if(al<=0)continue;x.save();x.translate(px,py);x.rotate(sh.rot+sh.rs*k*3);x.beginPath();sh.pts.forEach((q,i)=>i?x.lineTo(q[0]*sh.r*dp,q[1]*sh.r*dp):x.moveTo(q[0]*sh.r*dp,q[1]*sh.r*dp));x.closePath();x.fillStyle=`rgba(255,255,255,${.08*al})`;x.fill();x.strokeStyle=`rgba(255,255,255,${.7*al})`;x.lineWidth=1*dp;x.stroke();x.restore();}}
    x.globalCompositeOperation='source-over';}
  size();addEventListener('resize',size);new IntersectionObserver(e=>{vis=e[0].isIntersecting;}).observe(sec);
  gsap.ticker.add(()=>{if(!vis||document.hidden)return;if(LITE&&(fr++&1))return;draw(performance.now());});
  if(RM){setTimeout(()=>draw(performance.now()),300);}
  return{set(v){p=v;},hit:false,get vis(){return vis;},get p(){return p;}};})();

// ---- Incursion: THE FINAL CLOCK — black sun, vortex, tick ring, rolling giant digits ----
(function finalClock(){const g=$('#cdxg'),cv=$('#cdv'),x=cv.getContext('2d'),keys=[['d','Days'],['h','Hours'],['m','Minutes'],['s','Seconds']],ro={},prev={},cu={};
  $('#cdxds').innerHTML=DS('The final clock');
  const digs='<span class="dg"><span class="ro">'+[0,1,2,3,4,5,6,7,8,9].map(n=>`<span>${n}</span>`).join('')+'</span></span>';
  keys.forEach(([k,l],i)=>{if(i)g.insertAdjacentHTML('beforeend','<div class="csep">:</div>');const u=document.createElement('div');u.className='cu';u.innerHTML=`<div class="cnum">${digs}${digs}</div><div class="clb">${DS(l)}<span>${l}</span></div>`;g.appendChild(u);cu[k]=u;ro[k]=$$('.ro',u);prev[k]=[-1,-1];});
  $('#cdxs').textContent=new Date(CONFIG.start).toLocaleString('en-IN',{day:'2-digit',month:'long',year:'numeric',hour:'2-digit',minute:'2-digit',timeZone:'Asia/Kolkata'})+' IST';
  const t0=new Date(CONFIG.start).getTime();let lastS=-1,lastM=-1,S=0,dp=1,fr=0,waves=[];
  const NP=LITE?70:220,parts=Array.from({length:NP},()=>({a:Math.random()*6.283,r:1.05+Math.random()*1.6,w:.004+Math.random()*.012,v:.0016+Math.random()*.004}));
  function size(){dp=LITE?1:Math.min(devicePixelRatio||1,1.5);S=cv.width=cv.height=Math.floor(cv.clientWidth*dp);}size();addEventListener('resize',size);
  function digits(v,k,now){const dd=[Math.floor(v/10),v%10];dd.forEach((n,i)=>{if(prev[k][i]!==n){const first=prev[k][i]===-1;prev[k][i]=n;if(first||RM)gsap.set(ro[k][i],{yPercent:-n*10});else{gsap.to(ro[k][i],{yPercent:-n*10,duration:.7,ease:'expo.out'});if(!LITE){cu[k].classList.add('glt');setTimeout(()=>cu[k].classList.remove('glt'),320);}}}});}
  function tick(){const ms=Math.max(0,t0-Date.now());const v={d:Math.min(99,Math.floor(ms/864e5)),h:Math.floor(ms/36e5)%24,m:Math.floor(ms/6e4)%60,s:Math.floor(ms/1e3)%60};
    for(const k in v)digits(v[k],k);
    if(v.s!==lastS){const first=lastS===-1;lastS=v.s;const u=cu.s;u.classList.remove('pulse');void u.offsetWidth;u.classList.add('pulse');waves.push({t:performance.now(),big:v.s===0});
      if(!first&&entered&&INC.vis&&INC.p>.5&&!LITE){if(Snd.on){Snd.tick();if(v.s===0)Snd.hit();if(ms<10000&&ms>0){Snd.zap();Snd.siren();}}
        if(v.s===0&&!LITE)strike({power:.9,dist:.2});else if(ms<10000&&!LITE&&ms>0)strike({power:.5,dist:.3});}}
    if(ms===0)$('#cdxt').textContent='The incursion has begun';return ms;}
  let ms=tick();setInterval(()=>{if(!INC.vis&&lastS!==-1)return;ms=tick();},LITE?500:250);
  function frame(now){const c=S/2,R0=S*.2;x.clearRect(0,0,S,S);const msn=Math.max(0,t0-Date.now());
    x.globalCompositeOperation='lighter';
    // corona
    let gr=x.createRadialGradient(c,c,R0*.96,c,c,R0*2.3);gr.addColorStop(0,'rgba(255,255,255,.8)');gr.addColorStop(.07,'rgba(215,226,255,.34)');gr.addColorStop(.4,'rgba(150,170,230,.07)');gr.addColorStop(1,'rgba(150,170,230,0)');x.fillStyle=gr;x.beginPath();x.arc(c,c,R0*2.3,0,6.283);x.fill();
    // rays
    const NR=LITE?14:30;for(let i=0;i<NR;i++){const an=i/NR*6.283+now*.00011*(i%2?1:-1),ln=R0*(1.35+.85*(.5+.5*Math.sin(i*7.3+now*.0006))),wd=.018+.01*(i%3);x.fillStyle=`rgba(255,255,255,${.05+.05*(i%3===0)})`;x.beginPath();x.moveTo(c+Math.cos(an-wd)*R0,c+Math.sin(an-wd)*R0);x.lineTo(c+Math.cos(an)*ln,c+Math.sin(an)*ln);x.lineTo(c+Math.cos(an+wd)*R0,c+Math.sin(an+wd)*R0);x.fill();}
    // vortex streaks
    x.lineCap='round';for(const q of parts){q.r-=q.v*(1+(2.6-q.r)*.6);q.a+=q.w/q.r;if(q.r<1.04){q.r=2.5+Math.random()*.4;q.a=Math.random()*6.283;}
      const al=Math.min(1,(2.7-q.r)/1.2)*.8,r1=q.r*R0,r2=(q.r+q.v*10)*R0,a2=q.a-q.w*8/q.r;x.strokeStyle=`rgba(255,255,255,${al})`;x.lineWidth=(.6+(2.6-q.r))*dp;x.beginPath();x.moveTo(c+Math.cos(q.a)*r1,c+Math.sin(q.a)*r1);x.lineTo(c+Math.cos(a2)*r2,c+Math.sin(a2)*r2);x.stroke();}
    // shock waves on every tick
    for(let i=waves.length-1;i>=0;i--){const w=waves[i],k=(now-w.t)/(w.big?1400:900);if(k>=1){waves.splice(i,1);continue;}x.strokeStyle=`rgba(255,255,255,${(1-k)*(w.big?.9:.35)})`;x.lineWidth=(w.big?6:2)*dp*(1-k)+1;x.beginPath();x.arc(c,c,R0*(1.05+k*(w.big?2.4:1.3)),0,6.283);x.stroke();}
    x.globalCompositeOperation='source-over';
    // black sun
    x.fillStyle='#000';x.beginPath();x.arc(c,c,R0,0,6.283);x.fill();
    x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=2.2*dp;x.beginPath();x.arc(c,c,R0,0,6.283);x.stroke();
    // second tick ring (counts down)
    const rs=(msn/1e3)%60;for(let k=0;k<60;k++){const an=-Math.PI/2+k/60*6.283,lit=k<=rs,big=k%5===0,r1=R0*1.1,r2=r1+(big?R0*.16:R0*.08)+(k===Math.floor(rs)?R0*.1:0);x.strokeStyle=lit?(k===Math.floor(rs)?'#fff':`rgba(255,255,255,${.55})`):'rgba(255,255,255,.12)';x.lineWidth=(big?2.6:1.4)*dp;x.beginPath();x.moveTo(c+Math.cos(an)*r1,c+Math.sin(an)*r1);x.lineTo(c+Math.cos(an)*r2,c+Math.sin(an)*r2);x.stroke();}
    // minute dots
    const rm=(msn/6e4)%60;for(let k=0;k<60;k++){const an=-Math.PI/2+k/60*6.283,lit=k<=rm;x.fillStyle=lit?'rgba(255,255,255,.85)':'rgba(255,255,255,.14)';x.beginPath();x.arc(c+Math.cos(an)*R0*1.42,c+Math.sin(an)*R0*1.42,(lit?2.2:1.4)*dp,0,6.283);x.fill();}
    // orbiting runic arc
    x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=1*dp;x.setLineDash([4*dp,10*dp]);x.beginPath();x.arc(c,c,R0*1.62,now*.0002,now*.0002+6.283*.72);x.stroke();x.setLineDash([]);}
  gsap.ticker.add(()=>{if(!INC.vis||document.hidden||INC.p<.5)return;if(LITE&&(fr++&1))return;frame(performance.now());});
  if(RM)setTimeout(()=>frame(performance.now()),400);
})();

// problems — rotating 3D vault
const ring=$('#ring3d');const nPS=CONFIG.problems.length||CONFIG.problemSlots;const MOBV=LITE&&innerWidth<820;if(MOBV){$('#problems').classList.add('mob');}
const CW=innerWidth<700?240:clamp(innerWidth*.21,260,320),CH=CW*1.32,RR=Math.max(CW*1.12/(2*Math.tan(Math.PI/nPS)),CW*1.3);
$('#problems').style.setProperty('--cw',CW+'px');$('#problems').style.setProperty('--ch',CH+'px');$('#pstot').textContent=pad(nPS);
for(let i=0;i<nPS;i++){const p=CONFIG.problems[i];const w=document.createElement('div');w.className='pw';if(!RM&&!MOBV)w.style.transform=`rotateY(${i*360/nPS}deg) translateZ(${RR}px)`;
  const c=document.createElement('article');c.className='pc';c.dataset.tilt='';
  c.innerHTML=p?`<div class="top"><span>PS-${pad(i+1)}</span><b>${p.track||'DECLASSIFIED'}</b></div><div><div class="ttl" data-final="${p.title}">${p.title}</div><p class="desc">${p.desc||''}</p></div><div class="foot"><span>Mission ${pad(i+1)}</span><span>Declassified</span></div>`
   :`<div class="top"><span>PS-${pad(i+1)}</span><span class="lock">Encrypted</span></div><div><div class="dsl">${DS('Classified')}</div><div class="ttl" data-final="CLASSIFIED">CLASSIFIED</div><div class="red"><i></i><i></i><i></i></div></div><div class="foot"><span>Unveils 13 Dec</span><span>Locked</span></div><div class="stamp">TOP SECRET</div>`;
  w.appendChild(c);ring.appendChild(w);
  const ttl=$('.ttl',c);
  if(p){c.addEventListener('pointerenter',()=>{if(ttl)scramble(ttl,p.title,.55);});}
  else{c.addEventListener('pointerenter',()=>{scramble(ttl,'DECRYPTING…',.6);Snd.glitch();});c.addEventListener('pointerleave',()=>scramble(ttl,'CLASSIFIED',.5));c.addEventListener('click',()=>{Snd.zap();strike({power:.4,dist:.3});});}}

// speakers
const spl=$('#spl');const nSp=CONFIG.speakers.length||CONFIG.speakerSlots;const spData=[];
const SIL=`<svg viewBox="0 0 100 130" fill="none" stroke="#39ff14" stroke-width=".6"><circle cx="50" cy="46" r="18" opacity=".7"/><path d="M14 130c2-34 18-50 36-50s34 16 36 50" opacity=".7"/><path d="M0 65h100M50 0v130" opacity=".2"/></svg>`;
for(let i=0;i<nSp;i++){const s=CONFIG.speakers[i]||{name:'To Be Revealed',role:'Classified',img:''};spData.push(s);
  const row=document.createElement('article');row.className='sp';row.dataset.i=i;
  const pic=`<div class="pic">${s.img?`<img loading="lazy" src="${s.img}" alt="${s.name}">`:`<div class="ph">${SIL}</div>`}<div class="cap"><span>SPK-${pad(i+1)}</span><span>${s.img?'ID OK':'PENDING'}</span></div></div>`;
  row.innerHTML=`<span class="ix">${pad(i+1)}</span><div><div class="nm">${[...s.name.toUpperCase()].map(ch=>`<span>${ch===' '?'&nbsp;':ch}</span>`).join('')}</div><div class="inl">${pic}</div></div><div class="rl"><b>${s.role}</b>${s.url?'LinkedIn ↗':'Speaker '+pad(i+1)}</div>`;
  if(s.url){row.style.cursor='pointer';row.addEventListener('click',()=>window.open(s.url,'_blank','noopener,noreferrer'));}
  spl.appendChild(row);row._pic=pic;}

// judges / prizes / sponsors
(function(){const jgl=$('#jgl'),nJ=CONFIG.judges.length||CONFIG.judgeSlots;
  for(let i=0;i<nJ;i++){const j=CONFIG.judges[i]||{name:'To Be Announced',role:'Panel · Classified',org:'',img:''};
    const a=document.createElement('article');a.className='jg';
    a.innerHTML=`<div class="jp">${j.img?`<img loading="lazy" src="${j.img}" alt="${j.name}">`:SIL}<i class="scanl"></i></div><div class="jn">${j.name}</div><div class="jr">${j.role}${j.org?' · '+j.org:''}${j.url?' · LinkedIn ↗':''}</div>`;
    if(j.url){a.style.cursor='pointer';a.addEventListener('click',()=>window.open(j.url,'_blank','noopener,noreferrer'));}
    jgl.appendChild(a);}
  const pz=CONFIG.prizes;$('#pzpool').textContent=pz.pool;let t=pz.tiers.slice();if(t.length===3)t=[t[1],t[0],t[2]];
  t.forEach(x=>{const e=document.createElement('article');e.className='pt'+(x.rank==='01'?' big':'');e.innerHTML=`<span class="rk">${x.rank}</span><h3>${x.title}</h3><div class="rw">${x.reward}</div><ul>${(x.perks&&x.perks.length?x.perks:['Details revealed soon']).map(p=>`<li>— ${p}</li>`).join('')}</ul>`;$('#pzg').appendChild(e);});
  $('#pzx').innerHTML=`<span>${pz.extra||''}</span><span>14—20 Dec 2026</span>`;
  const st=$('#stiers');[['Organizers','org','t1'],['Platform Partner','platform','t1'],['Sponsors','title','t2'],['Community Partners','comm','t3']].forEach(([lab,k,cls])=>{
    const n=Math.max((CONFIG.sponsors[k]||[]).length,CONFIG.sponsorSlots[k]||0);if(!n)return;const w=document.createElement('div');
    w.innerHTML=`<div class="stl">${lab}</div><div class="sgrid ${cls}"></div>`;const g=$('.sgrid',w);
    for(let i=0;i<n;i++){const sp=(CONFIG.sponsors[k]||[])[i];const d=document.createElement(sp&&sp.url?'a':'div');d.className='slot'+(k==='org'?' org':'')+(sp&&sp.showName?' named':'')+(sp&&sp.compact?' compact':'');if(sp&&sp.url){d.href=sp.url;d.target='_blank';d.rel='noopener';}
      d.innerHTML=sp?(sp.logo?`<img loading="lazy" src="${sp.logo}" alt="${sp.name||''}">${sp.showName&&sp.name?`<span class="sname">${sp.name}</span>`:''}`:sp.name):'To Be Announced';g.appendChild(d);}
    st.appendChild(w);});
  const jh=()=>{const p=$('.jp');if(p)p.style.setProperty('--jh',p.clientHeight+'px');};jh();addEventListener('resize',jh);})();

// evaluation
const dsvg=$('#dsvg'),evl=$('#evl'),R=96,C=2*Math.PI*R,GREENS=['#39ff14','#2dcc10','#1f9a0b','#a9b8a7','#e8efe6','#6f7d6e'];
const segs=[];let acc=0;
CONFIG.evaluation.forEach((e,i)=>{const c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('class','sg');c.setAttribute('cx',120);c.setAttribute('cy',120);c.setAttribute('r',R);c.setAttribute('stroke',GREENS[i%GREENS.length]);dsvg.appendChild(c);segs.push({c,start:acc,w:e.w});acc+=e.w;
  const row=document.createElement('div');row.className='ev';row.dataset.i=i;row.innerHTML=`<span class="i">${pad(i+1)}</span><span class="nm">${e.name}</span><span class="pc2" data-n="${e.w}">0%</span><p class="ds">${e.d||''}</p><div class="bar"><i></i></div>`;evl.appendChild(row);});
function drawSegs(p){segs.forEach(s=>{const len=Math.max(0,(s.w/100)*C*p-2.5),off=-(s.start/100)*C;s.c.setAttribute('stroke-dasharray',`${len} ${C}`);s.c.setAttribute('stroke-dashoffset',off);});}
drawSegs(0);
function hotEv(i){const hot=i!=null;segs.forEach((s,k)=>{s.c.classList.toggle('hot',hot&&k===i);s.c.classList.toggle('dim',hot&&k!==i);});
  $$('.ev').forEach((r,k)=>r.classList.toggle('hot',hot&&k===i));
  $('#dmid').innerHTML=hot?`${CONFIG.evaluation[i].w}<sup>%</sup>`:'100<sup>%</sup>';$('#dlab').textContent=hot?CONFIG.evaluation[i].name:'Total judging weight';}
$$('.ev').forEach(r=>{r.addEventListener('pointerenter',()=>hotEv(+r.dataset.i));r.addEventListener('pointerleave',()=>hotEv(null));});

// submission
$('#steps').innerHTML=CONFIG.steps.map((s,i)=>`<div class="step"><div class="sn">${pad(i+1)}</div><div><h4>${s.t}</h4><p>${s.d}</p></div></div>`).join('');
$('#ck').innerHTML=CONFIG.requirements.map(r=>`<li><button><i></i><span>${r}</span></button></li>`).join('');
$$('#ck li').forEach(li=>li.addEventListener('click',()=>{li.classList.toggle('d');const n=$$('#ck li.d').length;if(n===CONFIG.requirements.length){Snd.hit();toast('All requirements locked — ready to submit');gsap.fromTo('#flash',{opacity:.2},{opacity:0,duration:.6});}}));

// faq
const fql=$('#fql');
if(fql&&CONFIG.faqs){
  CONFIG.faqs.forEach((f,i)=>{
    const item=document.createElement('article');
    item.className='fqi'+(i===0?' open':'');
    item.innerHTML=`<button type="button" class="fqq" aria-expanded="${i===0?'true':'false'}"><span class="ix">${pad(i+1)}</span><span class="qt">${f.q}</span><span class="fqp" aria-hidden="true"><i></i><i></i></span></button><div class="fqa"><div class="fqa-in"><p>${f.a}</p></div></div>`;
    const btn=$('.fqq',item);
    btn.addEventListener('click',()=>{
      const was=item.classList.contains('open');
      $$('.fqi',fql).forEach(x=>{x.classList.remove('open');$('.fqq',x)?.setAttribute('aria-expanded','false');});
      if(!was){item.classList.add('open');btn.setAttribute('aria-expanded','true');if(!LITE)Snd.glitch();}
    });
    fql.appendChild(item);
  });
}
// act links
document.addEventListener('click',e=>{const a=e.target.closest('[data-act]');if(a){e.preventDefault();act(a.dataset.act);}});

// mentor network — electric graph, draggable physics nodes
(function net(){const box=$('#net'),cvn=$('#netc'),c=cvn.getContext('2d'),term=$('#termout');let w=0,h=0,dpr=1,vis=false,hot=-1,drag=-1,tfl=0;
  const M=CONFIG.mentors,D=CONFIG.domains,n=M.length,N=[];
  N.push({id:'core',label:'YOUR TEAM',t:'core',r:30});M.forEach((m,i)=>N.push({id:'m'+i,label:m,t:'m',r:15,a:-Math.PI/2+i/n*Math.PI*2}));D.slice(0,n).forEach((d,i)=>N.push({id:'d'+i,label:d,t:'d',r:8,a:-Math.PI/2+i/n*Math.PI*2}));
  const E=[];const mi=i=>1+i,di=i=>1+n+i;for(let i=0;i<n;i++){E.push([0,mi(i),1]);if(N[di(i)])E.push([mi(i),di(i),0]);E.push([mi(i),mi((i+1)%n),0]);}
  function layout(){const R=box.getBoundingClientRect();if(R.width<10)return;w=R.width;h=R.height;dpr=LITE?1:Math.min(devicePixelRatio||1,1.5);cvn.width=w*dpr;cvn.height=h*dpr;
    const k=Math.min(w/1000,h/620);N.forEach(o=>{if(o.t==='core'){o.hx=w/2;o.hy=h/2;}else if(o.t==='m'){o.hx=w/2+Math.cos(o.a)*Math.min(w*.2,190)*(w<600?1.15:1.2);o.hy=h/2+Math.sin(o.a)*h*.27;}else{o.hx=w/2+Math.cos(o.a)*Math.min(w*.4,420);o.hy=h/2+Math.sin(o.a)*h*.4;}
      if(o.x==null||!isFinite(o.x)){o.x=o.hx;o.y=o.hy;o.vx=o.vy=0;}});}
  layout();addEventListener('resize',layout);if(window.ResizeObserver)new ResizeObserver(()=>layout()).observe(box);
  function arc(a,b,amp){const dx=b.x-a.x,dy=b.y-a.y,L=Math.hypot(dx,dy),seg=Math.max(3,Math.floor(L/(LITE?38:22))),nx=-dy/L,ny=dx/L;c.moveTo(a.x,a.y);for(let i=1;i<seg;i++){const t=i/seg,o=(Math.random()-.5)*amp*Math.sin(t*Math.PI);c.lineTo(a.x+dx*t+nx*o,a.y+dy*t+ny*o);}c.lineTo(b.x,b.y);}
  function pos(e){const R=cvn.getBoundingClientRect();return[e.clientX-R.left,e.clientY-R.top];}
  function pick(x,y){let b=-1,bd=1e9;N.forEach((o,i)=>{const d=Math.hypot(o.x-x,o.y-y);if(d<Math.max(o.r+14,26)&&d<bd){bd=d;b=i;}});return b;}
  function say(i){if(i<0){term.innerHTML=`<b>$</b> mentor.link --status\n<em>7-day build window</em>\n<b>></b> drag a node. hover to arc.\n<b>></b> mentors: <em>${n}</em>  domains: <em>${Math.min(D.length,n)}</em>\n\n<b>NOTE</b> mentor names are being finalised.`;return;}
    const o=N[i],l=E.filter(e=>e[0]===i||e[1]===i).length;term.innerHTML=`<b>$</b> inspect ${o.id}\n<em>${o.label}</em>\ntype: ${o.t==='core'?'your team':o.t==='m'?'mentor':'domain'}\nlinks: ${l}\n<b>></b> ${o.t==='core'?'connected to all mentors':o.t==='m'?'available for guidance':'covered by mentor network'}`;}
  say(-1);
  cvn.addEventListener('pointermove',e=>{const[x,y]=pos(e);if(drag>=0){const o=N[drag];o.x=x;o.y=y;o.vx=o.vy=0;return;}const k=pick(x,y);if(k!==hot){hot=k;say(k);if(k>=0){Snd.zap();tfl=1;}}cvn.style.cursor=k>=0?'grab':'';});
  cvn.addEventListener('pointerdown',e=>{const[x,y]=pos(e);const k=pick(x,y);if(k>=0){drag=k;cvn.setPointerCapture(e.pointerId);cvn.style.cursor='grabbing';Snd.click();e.stopPropagation();}});
  const up=()=>{if(drag>=0){tfl=1.5;Snd.zap();}drag=-1;};cvn.addEventListener('pointerup',up);cvn.addEventListener('pointercancel',up);
  cvn.addEventListener('pointerleave',()=>{if(drag<0){hot=-1;say(-1);}});
  new IntersectionObserver(es=>{vis=es[0].isIntersecting;}).observe(box);
  let pr=0;
  let nfr=0;gsap.ticker.add(()=>{if(!vis||document.hidden)return;if(LITE&&(nfr++&1))return;c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,w,h);const now=performance.now();pr=(pr+.006)%1;
    // physics
    N.forEach((o,i)=>{if(i===drag)return;o.vx=(o.vx+(o.hx-o.x)*.035)*.86;o.vy=(o.vy+(o.hy-o.y)*.035)*.86;o.x+=o.vx;o.y+=o.vy;});
    for(let i=0;i<N.length;i++)for(let j=i+1;j<N.length;j++){const a=N[i],b=N[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,m=a.r+b.r+16;if(d<m){const f=(m-d)*.02;if(i!==drag){a.vx-=dx/d*f;a.vy-=dy/d*f;}if(j!==drag){b.vx+=dx/d*f;b.vy+=dy/d*f;}}}
    const act=hot>=0?hot:drag;
    c.lineCap='round';c.lineJoin='round';c.globalCompositeOperation='lighter';
    E.forEach(([a,b,main])=>{const A=N[a],B=N[b],on=act>=0&&(a===act||b===act),amp=on?26:main?10:5;
      if(!LITE){c.strokeStyle=`rgba(150,175,255,${on?.25:.06})`;c.lineWidth=on?8:3;c.beginPath();arc(A,B,amp);c.stroke();}
      c.strokeStyle=`rgba(255,255,255,${on?.95:main?.38:.2})`;c.lineWidth=on?1.8:1;c.beginPath();arc(A,B,amp);c.stroke();});
    // packets
    E.forEach(([a,b,main],k)=>{if(!main&&k%2)return;const A=N[a],B=N[b],t=(pr+k*.137)%1;c.fillStyle='rgba(255,255,255,.9)';c.beginPath();c.arc(A.x+(B.x-A.x)*t,A.y+(B.y-A.y)*t,2.2,0,6.283);c.fill();});
    c.globalCompositeOperation='source-over';
    N.forEach((o,i)=>{const on=i===act,connected=act>=0&&E.some(e=>(e[0]===act&&e[1]===i)||(e[1]===act&&e[0]===i));
      if(o.t==='core'){const r=o.r+4*Math.sin(now*.004);c.strokeStyle='rgba(255,255,255,.6)';c.setLineDash([3,6]);c.lineWidth=1;c.beginPath();c.arc(o.x,o.y,o.r+12+Math.sin(now*.002)*3,0,6.283);c.stroke();c.setLineDash([]);
        const g=c.createRadialGradient(o.x,o.y,0,o.x,o.y,o.r*2.4);g.addColorStop(0,`rgba(255,255,255,${.35+tfl*.3})`);g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.beginPath();c.arc(o.x,o.y,o.r*2.4,0,6.283);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(o.x,o.y,o.r*.55+r*.1,0,6.283);c.fill();}
      else{c.fillStyle=on||connected?'#fff':'#000';c.strokeStyle=on||connected?'#fff':'rgba(255,255,255,.7)';c.lineWidth=1.4;c.beginPath();c.arc(o.x,o.y,o.r+(on?4:0),0,6.283);c.fill();c.stroke();}
      c.font='700 10px "JetBrains Mono",ui-monospace,monospace';c.textAlign='center';c.fillStyle=on||connected||o.t==='core'?'#fff':'rgba(220,225,230,.7)';c.fillText(o.label,o.x,o.t==='core'?o.y+o.r+26:o.y+o.r+18);});
    tfl=Math.max(0,tfl-.03);});
})();

/* =====================================================================
   COUNTDOWNS
   ===================================================================== */
const tStart=new Date(CONFIG.start).getTime(),tUnv=new Date(CONFIG.unveil).getTime();
function parts(ms){ms=Math.max(0,ms);const s=Math.floor(ms/1000);return[Math.floor(s/86400),Math.floor(s%86400/3600),Math.floor(s%3600/60),s%60];}
function cd(){const a=parts(tStart-Date.now());$('#cdhero').textContent=a.map(pad).join(':');
  const b=parts(tUnv-Date.now());const L=['DAYS','HRS','MIN','SEC'];const box=$('#cdps');
  if(tUnv-Date.now()<=0){
    const sm=box.closest('.cdbox')?.querySelector('small');if(sm)sm.textContent='Vault Status';
    if(box._k!=='done'){box._k='done';box.innerHTML='<div style="font-size:1.6rem;color:var(--g);align-items:flex-start">DECLASSIFIED<br><span style="font:400 10px var(--mono);letter-spacing:.2em;color:var(--mut)">12 PROBLEMS LIVE · PICK YOUR TIER</span></div>';}
    return;
  }
  if(box._k===undefined){box.innerHTML=b.map((v,i)=>`<div><span>${pad(v)}</span><em>${L[i]}</em></div>`).join('<span class="s">:</span>');box._k=1;}
  $$(':scope > div > span',box).forEach((s,i)=>s.textContent=pad(b[i]));}
cd();setInterval(cd,1000);

/* =====================================================================
   NAV
   ===================================================================== */
const nav=$('#nav'),links=$$('#links a'),ind=$('#ind');let activeLink=null;
function moveInd(a,instant){if(!a){gsap.to(ind,{opacity:0,duration:.3});return;}const pr=$('#links').getBoundingClientRect(),r=a.getBoundingClientRect();gsap.to(ind,{x:r.left-pr.left+14,width:r.width-28,opacity:1,duration:instant?0:.55,ease:'expo.out'});}
links.forEach(a=>{a.addEventListener('pointerenter',()=>{moveInd(a);scramble(a,a.textContent,.35);});a.addEventListener('pointerleave',()=>moveInd(activeLink));});
function setActive(id){activeLink=links.find(a=>a.dataset.go==='#'+id)||null;links.forEach(a=>a.classList.toggle('on',a===activeLink));moveInd(activeLink);}
gsap.set(ind,{opacity:0});
ScrollTrigger.create({start:60,end:'max',onUpdate:s=>nav.classList.toggle('solid',scrollY>60)});
gsap.to('#progress',{scaleX:1,ease:'none',scrollTrigger:{start:0,end:'max',scrub:.2}});
// smooth anchor scroll
let wiping=false;
function jump(el){if(lenis){lenis.scrollTo(el,{immediate:true,force:true});}else{window.scrollTo(0,el.getBoundingClientRect().top+scrollY);}ScrollTrigger.update();}
function goto(sel){const el=$(sel);if(!el||wiping)return;
  if(RM){jump(el);return;}
  wiping=true;Snd.riser(.9);const bars=$$('#wipe i');
  gsap.timeline({onComplete:()=>{wiping=false;}})
    .set('#wipe',{display:'flex'})
    .fromTo(bars,{scaleY:0,transformOrigin:'50% 0%'},{scaleY:1,duration:.5,stagger:{each:.045,from:'random'},ease:'expo.in'})
    .add(()=>{jump(el);Snd.hit();bolt(false);})
    .set(bars,{transformOrigin:'50% 100%'},'+=.12')
    .to(bars,{scaleY:0,duration:.7,stagger:{each:.045,from:'random'},ease:'expo.out'})
    .set('#wipe',{display:'none'});}
document.addEventListener('click',e=>{const a=e.target.closest('[data-go]');if(!a)return;e.preventDefault();closeMenu();goto(a.dataset.go);});
// mobile menu
const menu=$('#menu'),burger=$('#burger');let menuOpen=false;
function openMenu(){lenis&&lenis.stop();menuOpen=true;burger.classList.add('x');menu.classList.add('open');document.body.classList.add('locked');gsap.to(menu,{clipPath:'circle(160% at calc(100% - 40px) 40px)',duration:.9,ease:'expo.inOut'});gsap.fromTo('#menu .ml span',{yPercent:110},{yPercent:0,duration:.8,stagger:.05,delay:.3,ease:'expo.out'});}
function closeMenu(){if(!menuOpen)return;lenis&&lenis.start();menuOpen=false;burger.classList.remove('x');menu.classList.remove('open');document.body.classList.remove('locked');gsap.to(menu,{clipPath:'circle(0px at calc(100% - 40px) 40px)',duration:.7,ease:'expo.inOut'});}
burger.addEventListener('click',()=>menuOpen?closeMenu():openMenu());
addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});

/* =====================================================================
   SCROLL ANIMATIONS (each section has its own sequence)
   ===================================================================== */
function buildScroll(){
  if(RM){ $$('[data-count]').forEach(n=>n.textContent=(n.dataset.pre||'')+n.dataset.count); $$('.ev .pc2').forEach(n=>n.textContent=n.dataset.n+'%'); $$('.ev .bar i').forEach(b=>b.style.transform='scaleX('+(parseFloat(b.closest('.ev').querySelector('.pc2').dataset.n)/Math.max(...CONFIG.evaluation.map(e=>e.w)))+')'); drawSegs(1); $$('.tli').forEach(t=>t.classList.add('on')); return; }

  // headings: masked char rise with skew
  $$('[data-split]').forEach(h=>{const cs=split(h);gsap.from(cs,{yPercent:115,rotate:6,duration:1.1,stagger:{each:.025,from:'start'},ease:'expo.out',scrollTrigger:{trigger:h,start:'top 85%',once:true,onEnter:()=>{if(entered&&!LITE){Snd.whoosh(.5);glitchBars(2,.3);}}}});});
  $$('.tag').forEach(t=>gsap.from(t,{x:-40,opacity:0,duration:1,ease:'expo.out',scrollTrigger:{trigger:t,start:'top 90%',once:true}}));

  // fog parallax + section numerals + velocity skew (skip on LITE where hidden/no-lenis)
  if(!LITE){
    $$('.fog i').forEach((f,i)=>gsap.to(f,{yPercent:(i%2?-1:1)*(25+i*10),xPercent:(i%2?1:-1)*12,ease:'none',scrollTrigger:{start:0,end:'max',scrub:1.2}}));
    $$('main section').forEach((sec,i)=>{if(['hero','chronicle','incursion','timeline','finale'].includes(sec.id))return;const n=document.createElement('div');n.className='bgnum';n.setAttribute('aria-hidden','true');n.textContent=pad(i+1);
      n.style.top=(i%2?'6%':'14%');n.style[i%2?'left':'right']='-4vw';sec.prepend(n);
      gsap.fromTo(n,{yPercent:-22},{yPercent:22,ease:'none',scrollTrigger:{trigger:sec,start:'top bottom',end:'bottom top',scrub:true}});});
    (function skew(){const hs=$$('.h2');if(!hs.length)return;const set=gsap.quickSetter(hs,'skewY','deg');let cur=0;
      gsap.ticker.add(()=>{const v=lenis?lenis.velocity:0;const tgt=clamp(-v*.06,-5,5);cur+=(tgt-cur)*.14;if(Math.abs(cur)<.01&&Math.abs(tgt)<.01){if(cur!==0){cur=0;set(0);}return;}set(cur);});})();
  }
  // about: layered frames parallax (scroll + pointer)
  gsap.fromTo('#afa',{yPercent:40,clipPath:'inset(100% 0 0 0)'},{yPercent:-40,clipPath:'inset(0% 0 0 0)',ease:'none',scrollTrigger:{trigger:'#about',start:'top 85%',end:'bottom 20%',scrub:true}});
  // hero scrub-out
  gsap.timeline({scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom top',scrub:true}})
    .to('#hc',{scale:1.18,opacity:0,yPercent:-8,ease:'none'},0).to('.hc',{xPercent:i=>(i%5-2)*70,yPercent:i=>(i%2?-1:1)*40,rotation:i=>(i%5-2)*9,ease:'none'},0).to('#hbg',{scale:1.35,yPercent:16,ease:'none'},0).to('.cue,.clock',{opacity:0,ease:'none'},0);
  // marquees reacting to scroll velocity
  $$('[data-mq]').forEach(m=>{const dir=+m.dataset.mq,half=m.scrollWidth/4;const tw=gsap.to(m,{x:dir>0?-half:0,duration:28,ease:'none',repeat:-1,startAt:{x:dir>0?0:-half}});
    ScrollTrigger.create({trigger:m,start:'top bottom',end:'bottom top',onUpdate:s=>{const v=clamp(Math.abs(s.getVelocity())/400,1,6);gsap.to(tw,{timeScale:v*(1),duration:.3,overwrite:true});gsap.to(tw,{timeScale:1,duration:1.2,delay:.2,overwrite:'auto'});}});});

  // about: oversized words clip-slide, ring spin, counters, frame parallax
  $$('#abig .l').forEach((l,i)=>gsap.from(l,{xPercent:i%2?30:-30,opacity:0,duration:1.4,ease:'expo.out',scrollTrigger:{trigger:l,start:'top 88%',once:true}}));
  gsap.to('#abig .l:nth-child(1)',{xPercent:-8,ease:'none',scrollTrigger:{trigger:'#abig',start:'top bottom',end:'bottom top',scrub:true}});
  gsap.to('#abig .l:nth-child(2)',{xPercent:10,ease:'none',scrollTrigger:{trigger:'#abig',start:'top bottom',end:'bottom top',scrub:true}});
  gsap.to('#abring',{rotation:180,ease:'none',scrollTrigger:{trigger:'#about',start:'top bottom',end:'bottom top',scrub:true}});
  gsap.fromTo('#aframe',{yPercent:30,clipPath:'inset(100% 0 0 0)'},{yPercent:-20,clipPath:'inset(0% 0 0 0)',ease:'none',scrollTrigger:{trigger:'#about',start:'top 80%',end:'center 30%',scrub:true}});
  gsap.from('#abrief',{clipPath:'inset(0 100% 0 0)',x:-30,duration:1.3,ease:'expo.out',scrollTrigger:{trigger:'#abrief',start:'top 85%',once:true}});
  $$('.stat').forEach((s,i)=>{gsap.from(s,{yPercent:60,opacity:0,duration:1.2,delay:i*.12,ease:'expo.out',scrollTrigger:{trigger:'#astats',start:'top 85%',once:true}});
    const n=$('.n',s);if(n.dataset.count==null)return;const to=+n.dataset.count,pre=n.dataset.pre||'',sup=$('sup',n);const o={v:0};
    ScrollTrigger.create({trigger:s,start:'top 85%',once:true,onEnter:()=>gsap.to(o,{v:to,duration:2.2,ease:'power3.out',onUpdate(){const t=pre+Math.round(o.v);n.firstChild.textContent=t;}})});});

  // archive: clipped reveal + inner parallax + hover playback
  $$('.ac').forEach((ac,i)=>{const v=$('video',ac);
    gsap.from(ac,{clipPath:'inset(100% 0 0 0)',y:60,duration:1.3,delay:(i%3)*.12,ease:'expo.out',scrollTrigger:{trigger:ac,start:'top 90%',once:true}});
    gsap.fromTo(v,{yPercent:-9},{yPercent:9,ease:'none',scrollTrigger:{trigger:ac,start:'top bottom',end:'bottom top',scrub:true}});});
  // chronicle: pinned stack — each chapter wipes up over the last
  (function(){$$('.ch h3').forEach(h=>split(h));const panels=$$('.ch');gsap.set(panels.slice(1),{clipPath:'inset(100% 0 0 0)'});
    const tl=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:'#chronicle',start:'top top',end:()=>'+='+(panels.length-1)*85+'%',pin:true,scrub:.6,anticipatePin:1,invalidateOnRefresh:true,onUpdate:s=>gsap.set('#chbari',{scaleX:s.progress})}});
    gsap.from($$('.c',$('h3',panels[0])),{yPercent:115,rotate:5,stagger:.035,duration:1.1,ease:'expo.out',scrollTrigger:{trigger:'#chronicle',start:'top 60%',once:true}});
    panels.forEach((p,i)=>{if(i===0){tl.fromTo($('img',p),{scale:1.1},{scale:1.3,duration:1},0);return;}
      tl.to(p,{clipPath:'inset(0% 0 0 0)',duration:1,ease:'power2.inOut'},i-1)
        .to(panels[i-1],{yPercent:-12,duration:1},i-1)
        .fromTo($('img',p),{scale:1.5},{scale:1.1,duration:1},i-1)
        .from($('.num',p),{xPercent:40,opacity:0,duration:.8},i-1+.15)
        
        .from($$('.c',$('h3',p)),{yPercent:115,rotate:5,stagger:.03,duration:.7},i-1+.3).from($$('.k,p',p),{y:30,opacity:0,stagger:.08,duration:.6},i-1+.45);
      if(i<panels.length-1)tl.to($('img',p),{scale:1.3,duration:1},i);
    });})();
  // media: hover playback / lazy source / pause when offscreen
  $$('.ac video').forEach(v=>{const ac=v.closest('.ac');
    ScrollTrigger.create({trigger:ac,start:'top 150%',once:true,onEnter:()=>{if(LITE)return;v.src=v.dataset.src;v.preload='metadata';}});
    if(COARSE){ScrollTrigger.create({trigger:ac,start:'top 85%',end:'bottom 15%',onToggle:s=>s.isActive?v.play().catch(()=>{}):v.pause()});}
    if(!COARSE&&!RM){ac.addEventListener('pointermove',e=>{const r=ac.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;gsap.to(v,{x:-px*34,y:-py*34,duration:.8,ease:'power3.out',overwrite:'auto'});});ac.addEventListener('pointerleave',()=>gsap.to(v,{x:0,y:0,duration:1,ease:'power3.out'}));}
    if(COARSE){}else{ac.addEventListener('pointerenter',()=>{if(!v.src){v.src=v.dataset.src;}v.play().catch(()=>{});Snd.glitch();});ac.addEventListener('pointerleave',()=>v.pause());}});
  const av=$('#aboutv');if(av&&!LITE)av.src=av.dataset.src;if(av&&!LITE)ScrollTrigger.create({trigger:'#about',start:'top bottom',end:'bottom top',onToggle:s=>s.isActive?av.play().catch(()=>{}):av.pause()});
  const fv=$('#fv');if(fv){ScrollTrigger.create({trigger:'#finale',start:'top 160%',once:true,onEnter:()=>{if(LITE)return;fv.src='/videos/finale-seq.mp4';fv.preload='auto';}});
    ScrollTrigger.create({trigger:'#finale',start:'top bottom',end:'bottom top',onToggle:s=>s.isActive&&fv.src?fv.play().catch(()=>{}):fv.pause()});}

  // incursion: pinned scrub — two worlds fall toward each other, collide, countdown emerges
  (function incursion(){const tl=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:'#incursion',start:'top top',end:'+='+(LITE?210:280)+'%',pin:true,scrub:LITE?.35:.8,anticipatePin:1,
      onUpdate:self=>{const p=self.progress;INC.set(p);$('#incb').textContent=Math.max(0,Math.round((1-Math.min(1,p/.55))*100));
        if(p>.55&&!INC.hit){INC.hit=true;if(entered&&!LITE){Snd.explode();Snd.boom();strike({power:1,dist:.1});shake(1);}}else if(p<.45)INC.hit=false;},
      onToggle:s=>{if(s.isActive&&entered&&!LITE){Snd.riser(2);}}}});
    tl.fromTo('#lSky',{scale:1},{scale:1.06,duration:1},0)
      .fromTo('#lPeaks',{yPercent:22,scale:1},{yPercent:0,scale:1.1,duration:1},0)
      .fromTo('#lCastle',{yPercent:46,scale:1},{yPercent:0,scale:1.18,duration:1},0)
      .fromTo('#lMist',{yPercent:30,scale:1,opacity:1},{yPercent:0,scale:1.5,opacity:.2,duration:1},0)
      .fromTo('#inchead',{opacity:0,y:40},{opacity:1,y:0,duration:.12},.03)
      .fromTo('#cdx',{opacity:0,scale:.8},{opacity:1,scale:1,duration:.16,ease:'power2.out'},.66)
      .fromTo('#cdv',{opacity:0,scale:.7},{opacity:1,scale:1,duration:.2,ease:'power2.out'},.6)
      .to('#inchead',{opacity:0,y:-30,duration:.1},.6)
      .fromTo('#incw',{opacity:0},{opacity:1,duration:.025},.55).to('#incw',{opacity:0,duration:.13},.58)
      .to('#lCastle',{xPercent:1.2,duration:.012,repeat:7,yoyo:true},.56).to('#lPeaks',{xPercent:-1.6,duration:.012,repeat:7,yoyo:true},.56);
    if(!COARSE){const L=[['#lSky',8],['#lPeaks',18],['#lCastle',34],['#lMist',60]].map(([sel,f])=>({q:gsap.quickTo(sel,'x',{duration:.9,ease:'power3'}),f}));
      addEventListener('pointermove',e=>{if(!INC.vis)return;const nx=e.clientX/innerWidth-.5;L.forEach(l=>l.q(-nx*l.f));},{passive:true});}
    gsap.from('#inccap',{opacity:0,duration:1,scrollTrigger:{trigger:'#incursion',start:'top 60%',once:true}});
  })();

  // timeline: pinned horizontal (desktop) / stacked reveals (mobile)
  const mm=gsap.matchMedia();
  mm.add('(min-width:901px)',()=>{
    const track=$('#tltrack'),mks=$$('.rail .mk');const dist=()=>track.scrollWidth-innerWidth;
    const tw=gsap.to(track,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:'#timeline',pin:true,scrub:.7,end:()=>'+='+dist(),invalidateOnRefresh:true,anticipatePin:1,
      onUpdate:self=>{gsap.set('#rf',{scaleX:self.progress});mks.forEach((m,i)=>m.classList.toggle('on',self.progress>=i/(mks.length-1)-.001));}}});
    $$('.tli').forEach(t=>{ScrollTrigger.create({trigger:t,containerAnimation:tw,start:'left 72%',end:'right 28%',toggleClass:{targets:t,className:'on'},onEnter:()=>Snd.glitch()});
      gsap.from($('.num',t),{yPercent:30,scale:.85,transformOrigin:'0 100%',ease:'none',scrollTrigger:{trigger:t,containerAnimation:tw,start:'left 100%',end:'left 55%',scrub:true}});
      gsap.from(t,{rotateY:-18,opacity:.2,transformPerspective:900,ease:'none',scrollTrigger:{trigger:t,containerAnimation:tw,start:'left 105%',end:'left 60%',scrub:true}});});
    gsap.to('.tlhead',{opacity:.12,ease:'none',scrollTrigger:{trigger:'#timeline',start:'top top',end:'+=900',scrub:true}});
    return()=>{mks.forEach(m=>m.classList.remove('on'));gsap.set('#rf',{scaleX:0});};
  });
  mm.add('(max-width:900px)',()=>{$$('.tli').forEach(t=>{gsap.from(t,{y:80,opacity:0,duration:1,ease:'expo.out',scrollTrigger:{trigger:t,start:'top 88%',once:true}});ScrollTrigger.create({trigger:t,start:'top 65%',end:'bottom 35%',toggleClass:{targets:t,className:'on'}});});});

  // problems: staggered unlock from random order + tilt
  if(MOBV)(function vaultMob(){const N=nPS,r=$('#ring3d'),prev=$('#psPrev'),next=$('#psNext');let cur=-1,raf=0;const cards=$$('.pw');
    const setI=i=>{if(i===cur)return;cur=i;cards.forEach((p,k)=>p.classList.toggle('front',k===i));$('#psidx').textContent=pad(i+1);const t=CONFIG.problems[i]?CONFIG.problems[i].title:'Classified';$('#psen').textContent=t;const ttl=$('.ttl',cards[i]);if(ttl&&!RM)scramble(ttl,ttl.dataset.final||t,.55);if(prev)prev.disabled=i<=0;if(next)next.disabled=i>=N-1;};
    const go=i=>{const c=cards[clamp(i,0,N-1)];if(!c)return;r.scrollTo({left:c.offsetLeft-(r.clientWidth-c.offsetWidth)/2,behavior:'smooth'});};
    prev?.addEventListener('click',()=>go(cur-1));
    next?.addEventListener('click',()=>go(cur+1));
    const upd=()=>{raf=0;const mid=r.scrollLeft+r.clientWidth/2;let b=0,bd=1e9;cards.forEach((c,k)=>{const d=Math.abs(c.offsetLeft+c.offsetWidth/2-mid);if(d<bd){bd=d;b=k;}});setI(b);};
    r.addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(upd);},{passive:true});setI(0);
    ScrollTrigger.create({trigger:'#problems',start:'top 60%',end:'bottom 30%',onToggle:s=>{if(s.isActive&&entered){storm.tgt=1;strike({power:.6,dist:.3});}else storm.tgt=.7;}});
  })();
  else (function vault(){const N=nPS,st={i:-1};const tl=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:'#problems',start:'top top',end:'+='+(N*55)+'%',pin:true,scrub:LITE?.35:.9,anticipatePin:1,
      onUpdate:self=>{const i=Math.round(self.progress*(N-1));if(i!==st.i){st.i=i;const pws=$$('.pw');pws.forEach((p,k)=>p.classList.toggle('front',k===i));$('#psidx').textContent=pad(i+1);const t=CONFIG.problems[i]?CONFIG.problems[i].title:'Classified';$('#psen').textContent=t;const ttl=$('.ttl',pws[i]);if(ttl&&!RM)scramble(ttl,ttl.dataset.final||t,.6);if(entered){Snd.zap();Snd.whoosh(.5);}}},
      onToggle:s=>{if(s.isActive&&entered){Snd.setStorm(1);storm.tgt=1;strike({power:.8,dist:.3});}else{storm.tgt=.7;}}}});
    gsap.set('#ring3d',{z:-RR,rotationX:-7,rotationY:0});
    tl.fromTo('#ring3d',{rotationY:0},{rotationY:-360*(N-1)/N,duration:1},0).fromTo('.psghost',{xPercent:-58},{xPercent:-42,duration:1},0);
    gsap.from('.pw',{opacity:0,duration:1,stagger:.05,scrollTrigger:{trigger:'#problems',start:'top 70%',once:true}});
    $$('.pw')[0].classList.add('front');})();
  gsap.from('.cdbox',{clipPath:'inset(0 100% 0 0)',duration:1.2,ease:'expo.out',scrollTrigger:{trigger:'.cdbox',start:'top 90%',once:true}});

  // speakers: rows slide with clip
  $$('.sp').forEach((r,i)=>gsap.from(r,{yPercent:40,opacity:0,clipPath:'inset(0 0 100% 0)',duration:1.1,ease:'expo.out',scrollTrigger:{trigger:r,start:'top 92%',once:true}}));
  if(!LITE&&!COARSE) $$('.sp .nm').forEach(n=>gsap.fromTo(n,{xPercent:-4},{xPercent:4,ease:'none',scrollTrigger:{trigger:n,start:'top bottom',end:'bottom top',scrub:true}}));

  // evaluation: donut draw, counters, bars
  const dp={p:0};ScrollTrigger.create({trigger:'#donut',start:'top 80%',once:true,onEnter:()=>{gsap.to(dp,{p:1,duration:2,ease:'power3.inOut',onUpdate:()=>drawSegs(dp.p)});if(!LITE)Snd.riser(1.6);}});
  const maxW=Math.max(...CONFIG.evaluation.map(e=>e.w));
  $$('.ev').forEach((r,i)=>{const n=$('.pc2',r),v=+n.dataset.n,o={v:0};ScrollTrigger.create({trigger:r,start:'top 90%',once:true,onEnter:()=>{gsap.from(r,{x:60,opacity:0,duration:1,ease:'expo.out'});gsap.to($('.bar i',r),{scaleX:v/maxW,duration:1.6,delay:.2,ease:'expo.out'});gsap.to(o,{v,duration:1.6,ease:'power3.out',onUpdate(){n.textContent=Math.round(o.v)+'%';}});}});});
  gsap.to('.donut .tk',{rotation:360,duration:80,repeat:-1,ease:'none'});

  // judges / prizes / partners
  gsap.from('.jg',{y:80,opacity:0,clipPath:'inset(100% 0 0 0)',duration:1.1,stagger:.1,ease:'expo.out',scrollTrigger:{trigger:'#jgl',start:'top 88%',once:true,onEnter:()=>{if(entered&&!LITE){Snd.whoosh(.6);}}}});
  gsap.from('#pzpool',{yPercent:105,duration:1.4,ease:'expo.out',scrollTrigger:{trigger:'#pzpool',start:'top 92%',once:true,onEnter:()=>{if(entered&&!LITE){Snd.boom();strike({power:.8,dist:.2});}}}});
  gsap.from('.pt',{y:90,opacity:0,duration:1.1,stagger:.15,ease:'expo.out',scrollTrigger:{trigger:'#pzg',start:'top 88%',once:true}});
  gsap.from('.slot',{scale:.92,opacity:0,duration:.8,stagger:.05,ease:'expo.out',scrollTrigger:{trigger:'#stiers',start:'top 88%',once:true}});
  if(!LITE)$$('.pzmain').forEach(m=>gsap.to('#pzpool',{xPercent:-6,ease:'none',scrollTrigger:{trigger:m,start:'top bottom',end:'bottom top',scrub:true}}));

  // submission: steps cascade + terminal typing
  gsap.from('.step',{x:-60,opacity:0,duration:1,stagger:.12,ease:'expo.out',scrollTrigger:{trigger:'#steps',start:'top 85%',once:true}});
  ScrollTrigger.create({trigger:'#subterm',start:'top 85%',once:true,onEnter:()=>typeLines('#subterm',['$ mission.init --event "DOOMSNIGHT"','> window ........ 14–20 DEC 2026','> status ......... AWAITING UPLOAD','> verifying requirements below...','',''],'#subterm')});
  gsap.from('#ck li',{opacity:0,x:30,stagger:.08,duration:.8,ease:'expo.out',scrollTrigger:{trigger:'#ck',start:'top 90%',once:true}});

  // faq: staggered reveal
  gsap.from('.fqi',{y:40,opacity:0,duration:.9,stagger:.08,ease:'expo.out',scrollTrigger:{trigger:'#fql',start:'top 88%',once:true}});

  // finale: lines clip, rings scrub, transition bolt
  gsap.from('#fh .ln',{yPercent:100,opacity:0,rotate:3,duration:1.3,stagger:.14,ease:'expo.out',scrollTrigger:{trigger:'#fh',start:'top 80%',once:true,onEnter:()=>{if(!LITE){bolt(true);Snd.hit();}}}});
  gsap.to('#frings',{rotation:120,scale:1.25,ease:'none',scrollTrigger:{trigger:'#finale',start:'top bottom',end:'bottom top',scrub:true}});
  gsap.fromTo('.fin .core',{scale:.5,opacity:.2},{scale:1.3,opacity:1,ease:'none',scrollTrigger:{trigger:'#finale',start:'top 80%',end:'center center',scrub:true}});
  // footer: DOOMS NIGHT slam
  (function foot(){const fm=$('#fmega');
    $$('.fln').forEach(l=>{const word=$('.o',l).dataset.t;[$('.o',l),$('.f',l)].forEach(el=>{el.innerHTML=[...word].map(ch=>`<b>${ch}</b>`).join('');});});
    const fit=()=>{$$('.fln').forEach(l=>{const o=$('.o',l);o.style.transform='';o.style.width='';$('.f',l).style.transform='';$('.f',l).style.width='';l.style.fontSize='100px';o.style.display='inline-block';const ww=o.getBoundingClientRect().width;o.style.display='block';const full=100*(fm.clientWidth/ww)*.995,sz=Math.min(full,innerHeight*.42),k=full/sz;l.style.fontSize=sz+'px';l._k=k;[o,$('.f',l)].forEach(e=>{e.style.transformOrigin='0 0';e.style.transform=`scaleX(${k})`;e.style.width=(100/k)+'%';});});};fit();addEventListener('resize',fit);document.fonts&&document.fonts.ready.then(fit);
    $$('.fln b').forEach(b=>{b.style.display='inline-block';});
    gsap.set('.fln b',{yPercent:110});
    ScrollTrigger.create({trigger:'#fmega',start:'top 88%',once:true,onEnter:()=>{const tl=gsap.timeline();
      tl.add(()=>{if(!LITE){strike({power:1,dist:.1});Snd.boom();Snd.setInten(1);}},0).to('.fln:nth-child(1) b',{yPercent:0,duration:1.1,stagger:.07,ease:'expo.out'},.12).to('.fln:nth-child(2) b',{yPercent:0,duration:1.1,stagger:.07,ease:'expo.out'},.45)
        .add(()=>{if(!LITE){shake(1);Snd.hit();}},.5);}});
    // spotlight follows pointer; idle sweep on touch / when not hovering
    const ln=$$('.fln');const sp={x:.2};let over=false;
    fm.addEventListener('pointermove',e=>{over=true;ln.forEach(l=>{const r=l.getBoundingClientRect();l.style.setProperty('--mx',((e.clientX-r.left)/(l._k||1))+'px');l.style.setProperty('--my',(e.clientY-r.top)+'px');});},{passive:true});
    fm.addEventListener('pointerleave',()=>{over=false;});
    fm.addEventListener('click',()=>{strike({power:.7,dist:.2});});
    gsap.ticker.add(()=>{if(over||RM||LITE)return;const t=performance.now()*.00028,x=(.5+.5*Math.sin(t))*fm.clientWidth;ln.forEach((l,i)=>{l.style.setProperty('--mx',x+'px');l.style.setProperty('--my',(l.clientHeight*(.5+.3*Math.sin(t*2.3+i*2)))+'px');});});
  })();
  gsap.from('.fg > div',{y:40,opacity:0,stagger:.1,duration:1,ease:'expo.out',scrollTrigger:{trigger:'footer',start:'top 85%',once:true}});
}

function typeLines(sel,lines,target){const el=$(target);let txt='';const tl=gsap.timeline();lines.forEach(l=>{tl.to({},{duration:.01,onComplete(){}}).to({},{duration:Math.max(.05,l.length*.018),onStart(){const base=txt,o={i:0};gsap.to(o,{i:l.length,duration:Math.max(.05,l.length*.018),ease:'none',onUpdate(){el.innerHTML=base+l.slice(0,Math.round(o.i)).replace(/</g,'&lt;')+'<i style="display:inline-block;width:.6em;height:1em;background:#39ff14;vertical-align:-2px;animation:blink 1s steps(2) infinite"></i>';},onComplete(){txt=base+l+'\n';el.innerHTML=txt;}});}});tl.to({},{duration:.15});});}

/* hover interactions that depend on built DOM */
$$('[data-magnetic]').forEach(magnetic);
$$('.pc').forEach(c=>tilt(c,8));
$$('.ac').forEach(c=>tilt(c,6));
// speakers hover reveal
(function speakers(){const f=$('#spf'),fp=$('#spfp'),dm=$('#dmap');let cur=-1;
  if(!COARSE&&innerWidth>900){const fx=gsap.quickTo(f,'x',{duration:.6,ease:'power3'}),fy=gsap.quickTo(f,'y',{duration:.6,ease:'power3'}),fr=gsap.quickTo(f,'rotation',{duration:.8,ease:'power3'});
    addEventListener('pointermove',e=>{if(cur<0)return;fx(e.clientX+40);fy(e.clientY-f.offsetHeight/2);fr(clamp(e.movementX*.4,-8,8));},{passive:true});}
  $$('.sp').forEach(r=>{r.addEventListener('pointerenter',e=>{if(COARSE||innerWidth<=900)return;cur=+r.dataset.i;fp.innerHTML=r._pic;
      gsap.set(f,{x:e.clientX+40,y:e.clientY-f.offsetHeight/2});
      gsap.killTweensOf([f,dm]);gsap.to(f,{opacity:1,duration:.3});gsap.fromTo(f,{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0% 0)',duration:.7,ease:'expo.out'});gsap.fromTo(dm,{attr:{scale:90}},{attr:{scale:0},duration:1,ease:'expo.out'});
      gsap.fromTo($$('.nm span',r),{yPercent:0},{yPercent:-12,duration:.3,stagger:{each:.02,yoyo:true,repeat:1},ease:'power2.out'});Snd.glitch();});
    r.addEventListener('pointermove',e=>{if(cur<0)return;const rect=r.getBoundingClientRect(),px=(e.clientX-rect.left)/rect.width;$$('.nm span',r).forEach((s,i,a)=>{const d=Math.abs(i/a.length-px);gsap.to(s,{y:-Math.max(0,(.12-d))*220,duration:.35,overwrite:'auto'});});});
    r.addEventListener('pointerleave',()=>{cur=-1;gsap.to(f,{opacity:0,duration:.3});gsap.to($$('.nm span',r),{y:0,duration:.5,ease:'power3.out'});});});})();

/* hero: split chars for proximity displacement, reveal layer, 3D tilt */
$$('[data-chars]').forEach(el=>{const t=el.textContent;el.textContent='';[...t].forEach(ch=>{const c=document.createElement('span');c.className='hc';c.textContent=ch;el.appendChild(c);});});
(function heroFX(){
  const hr=$('#hreveal'),rows=[];const words=['THE WORLD ISN\'T ENDING','IT\'S BEING REBUILT','DOOMSNIGHT 2026','GDG ON CAMPUS NSEC','SIGNAL 0.78','GRID OFFLINE','REBOOT SEQUENCE','14-20 DEC'];
  for(let i=0;i<46;i++){let line='';const off=(i*7)%words.length;for(let k=0;k<9;k++)line+=words[(off+k)%words.length]+'   //   ';rows.push(`<div style="margin-left:${-((i*53)%260)}px">${line}</div>`);}
  hr.innerHTML=rows.join('');
  if(RM||COARSE)return;
  const hero=$('#hero'),hcs=$$('.hc'),q=hcs.map(c=>({x:gsap.quickTo(c,'x',{duration:.7,ease:'power3'}),y:gsap.quickTo(c,'y',{duration:.7,ease:'power3'}),k:gsap.quickTo(c,'skewX',{duration:.7,ease:'power3'})}));
  const tx=gsap.quickTo('#hc','rotationY',{duration:1.1,ease:'power3'}),ty=gsap.quickTo('#hc','rotationX',{duration:1.1,ease:'power3'});
  let active=false;
  addEventListener('pointermove',e=>{if(scrollY>innerHeight*.9)return;const r=hero.getBoundingClientRect();
    hr.style.setProperty('--rx',(e.clientX-r.left)+'px');hr.style.setProperty('--ry',(e.clientY-r.top)+'px');
    tx((e.clientX/innerWidth-.5)*7);ty((.5-e.clientY/innerHeight)*5);
    hcs.forEach((c,i)=>{const b=c.getBoundingClientRect(),cx0=b.left+b.width/2,cy0=b.top+b.height/2,dx=e.clientX-cx0,dy=e.clientY-cy0,d=Math.hypot(dx,dy),R=260;
      if(d<R){const f=(1-d/R);q[i].x(-dx*f*.35);q[i].y(-dy*f*.25);q[i].k(clamp(dx*f*.05,-12,12));}else{q[i].x(0);q[i].y(0);q[i].k(0);}});},{passive:true});
})();

/* hero parallax w/ pointer */
if(!RM&&!COARSE){$$('#hbg [data-depth]').forEach(el=>{const d=+el.dataset.depth,xq=gsap.quickTo(el,'x',{duration:1.4,ease:'power3'}),yq=gsap.quickTo(el,'y',{duration:1.4,ease:'power3'});
  addEventListener('pointermove',e=>{xq((e.clientX/innerWidth-.5)*-d*2);yq((e.clientY/innerHeight-.5)*-d*2);},{passive:true});});
  const hx=gsap.quickTo('#mega','x',{duration:1.2,ease:'power3'}),hy=gsap.quickTo('#mega','y',{duration:1.2,ease:'power3'});
  addEventListener('pointermove',e=>{if(scrollY<innerHeight){hx((e.clientX/innerWidth-.5)*18);hy((e.clientY/innerHeight-.5)*10);}},{passive:true});}

/* =====================================================================
   LOADER → GATE → INTRO
   ===================================================================== */
const boot=$('#boot');
const lines=['> INITIALISING DOOMS_NIGHT.SYS','> SCANNING FOR SURVIVORS ......... 0 FOUND','> POWER GRID ................... OFFLINE','> REROUTING TO BACKUP REACTOR','> COMMUNITY LINK ............... ESTABLISHED','> GDG ON CAMPUS NSEC ........... ONLINE','> THE WORLD ISN\'T ENDING.','> IT\'S BEING REBUILT.'];
function runBoot(){const tl=gsap.timeline();const out=[];const pc={v:0};
  tl.to(pc,{v:100,duration:RM?.4:3.2,ease:'power1.inOut',onUpdate(){$('#lpct').textContent=String(Math.round(pc.v)).padStart(3,'0')+'%';gsap.set('#lbar',{scaleX:pc.v/100});}},0);
  lines.forEach((l,i)=>tl.add(()=>{out.push(l);boot.innerHTML=out.map((x,k)=>`<div class="${k<out.length-2?'dim':''}">${x}</div>`).join('')+'<i></i>';},RM?0:i*.4));
  tl.to('#gate',{opacity:1,y:0,duration:.8,ease:'expo.out',onStart:()=>$('#gate')?.classList.add('on')},RM?.4:3.3);
  gsap.set('#gate',{y:20});}
// initial hidden states for hero (set before reveal)
if(!RM){gsap.set('#mega .sp1',{yPercent:120,rotateX:-60,transformOrigin:'50% 100%'});gsap.set('#htop span',{opacity:0,y:-14});gsap.set('#hh',{opacity:0});gsap.set('#hcta .btn',{opacity:0,y:30,scale:.9});gsap.set('#hbg',{scale:1.5,filter:'brightness(.2)'});gsap.set(['.clock','.cue'],{opacity:0});gsap.set('#hud',{opacity:0});}

function enter(sound){
  if(entered)return;entered=true;
  if(sound)setSound(true);
  Snd.hit();Snd.riser(1.8);Snd.setMode('war');
  const tl=gsap.timeline();
  tl.to('#flash',{opacity:.9,duration:.12,ease:'power4.out'}).to('#flash',{opacity:0,duration:.8,ease:'power2.out'},'>');
  tl.to('#loader',{clipPath:'inset(0 0 100% 0)',duration:1.1,ease:'expo.inOut',onComplete:()=>{$('#loader')?.remove();document.body.classList.remove('locked');lenis&&lenis.start();ScrollTrigger.refresh();}},.15);
  if(RM){gsap.set(['#nav','#hud'],{y:0,opacity:1});$('#mega')?.classList.add('live');return;}
  const split_hh=split($('#hh'),false);gsap.set(split_hh,{yPercent:115});gsap.set('#hh',{opacity:1});
  tl.to('#hbg',{scale:1,filter:'brightness(1)',duration:2.8,ease:'expo.out'},.4)
    .add(()=>{setTimeout(()=>strike({power:.6,dist:.5}),700);setTimeout(()=>strike({power:.9,dist:.2}),1500);},.9)
    .from(['.shud','.callstorm'],{opacity:0,duration:1,stagger:.2},2.4)
    .to('#htop span',{opacity:1,y:0,duration:1,stagger:.15,ease:'expo.out'},.9)
    .to('#mega .ln:nth-child(1) .sp1',{yPercent:0,rotateX:0,duration:1.3,ease:'expo.out',onStart:()=>{strike({power:1,dist:.1});Snd.boom();}},.8)
    .to('#mega .ln:nth-child(2) .sp1',{yPercent:0,rotateX:0,duration:1.3,ease:'expo.out',onStart:()=>Snd.hit()},1.05)
    .add(()=>{$('#mega')?.classList.add('live');},2.1)
    .to(split_hh,{yPercent:0,duration:1.1,stagger:.06,ease:'expo.out'},1.7)
    .to('#hcta .btn',{opacity:1,y:0,scale:1,duration:1,stagger:.12,ease:'back.out(1.6)'},2.1)
    .to(['.clock','.cue','#hud'],{opacity:1,duration:1,ease:'power2.out'},2.3)
    .to('#nav',{y:0,duration:1.1,ease:'expo.out'},2)
    .add(()=>{if(CONFIG.heroVideo&&!LITE){const v=$('#hv');v.preload='auto';v.src=CONFIG.heroVideo;v.play().catch(()=>{});}$('#hvw').classList.add('on');},1);
  // glitch RGB split on title scroll hover
  const mega=$('#mega');if(RM)$('#hvw').classList.add('on');mega.addEventListener('pointerenter',()=>{Snd.glitch();gsap.fromTo(mega,{skewX:0},{skewX:-6,duration:.08,yoyo:true,repeat:3,ease:'none',onComplete:()=>gsap.set(mega,{skewX:0})});});
}
$('#enterS')?.addEventListener('click',()=>enter(true));
$('#enterQ')?.addEventListener('click',()=>enter(false));
if(RM){gsap.set('#nav',{y:0});}

// hero video: pause when offscreen
ScrollTrigger.create({trigger:'#hero',start:'top top',end:'bottom top',onToggle:s=>{const v=$('#hv');if(!v.src)return;s.isActive?v.play().catch(()=>{}):v.pause();fxOn=true;}});


/* =====================================================================
   v5 — SOUND EVERYWHERE + GLITCH FX
   ===================================================================== */
const gb=$$('#gbars i');
function glitchBars(n=4,power=1){if(RM||LITE)return;gb.slice(0,n).forEach(b=>{const h=4+Math.random()*(14+power*18);b.style.top=Math.random()*(innerHeight-h)+'px';b.style.height=h+'px';b.style.transform=`translateX(${(Math.random()-.5)*60}px)`;b.style.opacity=.22;setTimeout(()=>{b.style.opacity=0;},40+Math.random()*90);});}
function chroma(p){const m=$('#mega');if(LITE||!m||RM||scrollY>innerHeight)return;m.classList.add('chroma');gsap.fromTo(m,{'--ch':10+p*22},{'--ch':0,duration:.7,ease:'steps(7)',onComplete:()=>m.classList.remove('chroma')});}
const _strike=strike;strike=function(o){const d=_strike(o);const p=(o&&o.power!=null)?o.power:.6;if(p>.45){glitchBars(2+Math.round(p*3),p);chroma(p);if(p>.85){setTimeout(()=>glitchBars(3,1),160);}}return d;};
// hover / click / move sounds on everything
const HOV='a,.btn,.pc,.ac,.sp,.tli,.step,.fqq,#snd,.ev,#ck li,.ch';let lastHov=null;
document.addEventListener('pointerover',e=>{if(!entered)return;const t=e.target.closest(HOV);if(t&&t!==lastHov){lastHov=t;if(!COARSE)Snd.hov();if(t.matches('.btn,.pc'))glitchBars(1,.2);}else if(!t)lastHov=null;},{passive:true});
document.addEventListener('pointerdown',e=>{if(!entered)return;if(COARSE||LITE){if(e.target.closest('.btn,a,#snd,#burger'))Snd.click();return;}const r=Math.random();if(e.target.closest('.btn,a'))Snd.zap();else r<.5?Snd.clang():Snd.click();},{passive:true});
// geiger counter tied to pointer speed, whoosh tied to scroll distance
let gpx=P.x,gpy=P.y,gAcc=0,sAcc=0,lsy=scrollY;
if(!COARSE){
  gsap.ticker.add(()=>{if(!entered||!Snd.on)return;const sp=Math.hypot(P.x-gpx,P.y-gpy);gpx=P.x;gpy=P.y;if(sp>6&&Math.random()<Math.min(.9,sp/40))Snd.geiger();
    const dy=Math.abs(scrollY-lsy);lsy=scrollY;sAcc+=dy;if(sAcc>1600){sAcc=0;Snd.whoosh(.5);}});
}
// hero crosshair
(function xh(){const x=$('#xh'),l=$('#xhl');if(!x||COARSE||RM)return;const [h,v]=$$('i',x);gsap.ticker.add(()=>{const hd=$('#hdark');if(!hd||hd._x==null||scrollY>innerHeight)return;h.style.transform=`translateY(${hd._y}px)`;v.style.transform=`translateX(${hd._x}px)`;l.style.transform=`translate(${hd._x}px,${hd._y}px)`;l.textContent=`X ${String(Math.round(hd._x)).padStart(4,'0')} · Y ${String(Math.round(hd._y)).padStart(4,'0')} · THREAT ${(storm.heat*25|0)}%`;});})();

buildScroll();
(function initHud(){
// section hud + active
const SECS=$$('main section');const hudn=$('#hudn'),hudl=$('#hudl');
$('#hudt').textContent=pad(SECS.length);
SECS.forEach((s,i)=>ScrollTrigger.create({trigger:s,start:'top 55%',end:'bottom 55%',onToggle:self=>{if(!self.isActive)return;hudn.textContent=pad(i+1);scramble(hudl,s.dataset.name.toUpperCase(),.5);setActive(s.id==='hero'?'':s.id);if(entered&&i>0&&!LITE)Snd.swell();const lv={hero:.8,about:.45,archive:.5,chronicle:.6,timeline:.6,problems:.85,speakers:.5,mentorship:.55,evaluation:.65,submission:.75,judges:.55,prizes:.85,sponsors:.5,faq:.55,'id-card':.7,incursion:.9,finale:1}[s.id]||.5;Snd.setInten(lv);if(entered){Snd.setMode({hero:'war',about:'eerie',archive:'eerie',chronicle:'dread',timeline:'cyber',problems:'war',speakers:'eerie',mentorship:'cyber',evaluation:'dread',submission:'cyber',judges:'dread',prizes:'war',sponsors:'eerie',faq:'cyber','id-card':'cyber',incursion:'war',finale:'war'}[s.id]||'dread');if(!LITE){Snd.stinger(i);glitchBars(3,.6);shake(.35);}}storm.inten=lv;storm.tgt=Math.max(.5,lv);Snd.setStorm(.4+lv*.6);}}));
gsap.to('#hudv',{scaleY:1,ease:'none',scrollTrigger:{start:0,end:'max',scrub:true}});
})();
const deepTarget=location.hash&&$(location.hash);
if(deepTarget){
  entered=true;
  $('#loader')?.remove();
  document.body.classList.remove('locked');
  gsap.set(['#nav','#hud'],{y:0,opacity:1});
  gsap.set('#hbg',{scale:1,filter:'brightness(1)'});
  $('#mega')?.classList.add('live');
  lenis&&lenis.start();
  ScrollTrigger.refresh();
  setTimeout(()=>{lenis?lenis.scrollTo(deepTarget,{immediate:true}):deepTarget.scrollIntoView({behavior:'auto'});},80);
}else if($('#boot'))runBoot();
document.fonts&&document.fonts.ready.then(()=>ScrollTrigger.refresh());
addEventListener('load',()=>ScrollTrigger.refresh());
let rzt;addEventListener('resize',()=>{clearTimeout(rzt);rzt=setTimeout(()=>{ScrollTrigger.refresh();},200);});

}
