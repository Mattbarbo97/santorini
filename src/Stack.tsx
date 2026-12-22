import { useEffect, useRef } from 'react';
import { MousePointerClick } from 'lucide-react';

// The paths follow the illuminated edges and traces in the 550-unit illustration.
const tracks = [
  'M274 218 Q264 218 252 211 L128 142 Q107 128 130 114 L254 45 Q264 40 274 40',
  'M274 218 Q285 218 297 211 L420 142 Q441 128 417 114 L294 45 Q284 40 274 40',
  'M274 270 Q264 270 252 263 L130 193 Q110 181 134 170',
  'M274 270 Q284 270 296 263 L418 193 Q438 181 414 170',
  'M274 314 Q264 314 252 307 L130 236 Q112 224 133 214',
  'M274 314 Q284 314 296 307 L418 236 Q436 224 415 214',
  'M122 199 H94 L22 158', 'M427 202 H453 L481 185 H522 L550 169',
  'M130 211 H107 L26 257', 'M429 157 L487 123 V110 L540 78',
  'M187 269 L151 289 H87 L36 318', 'M407 245 L470 281 V295 L540 335',
  'M119 146 L57 110 H18', 'M407 217 L467 252 V265 L525 298'
];

export function Stack({src}:{src:string}){
  const stage = useRef<HTMLDivElement>(null);

  function emit(){
    const el = stage.current;
    if(!el || typeof el.getAnimations!=="function") return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    for(const a of el.getAnimations({subtree:true})) {
      if(a.id==='pulse') a.cancel();
    }
    el.querySelectorAll('path.trace').forEach((path,i)=>{
      const timing = {id:'pulse',duration:reduced?400:i<6?830:610,delay:reduced?0:i<6?Math.floor(i/2)*120:430+(i%4)*75};
      path.animate(reduced ? [{opacity:0.65},{opacity:0}] : [
        {strokeDashoffset:'25', opacity:0},
        {opacity:1,offset:0.16},
        {opacity:1,offset:0.76},
        {strokeDashoffset:'-100',opacity:0}
      ],timing);
    });
    if(reduced) return;
    el.querySelector('img')?.animate([
      {filter:'brightness(1)'},{filter:'brightness(1.38) saturate(1.25)',offset:0.24},{filter:'brightness(1)'}
    ],{duration:800,id:'pulse'});
    el.querySelectorAll('.echo').forEach((ring,i)=>ring.animate([
      {transform:'scale(.92)',opacity:0},{opacity:.85,offset:.18},{transform:'scale(1.69)',opacity:0}
    ],{duration:1050,delay:240+i*165,easing:'ease-out',id:'pulse'}));
  }

  useEffect(()=>{
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
      const timer = window.setTimeout(emit,550);
      return ()=>clearTimeout(timer);
    }
  },[]);

  function tilt(x=0,y=0){
    if(stage.current) stage.current.style.transform =
      `perspective(850px) rotateX(${-y*8}deg) rotateY(${x*10}deg) translate3d(${x*7}px,${y*5}px,0)`;
  }
  return <div className="hero-image">
    <div className="stack-stage" ref={stage}>
      <img src={src} alt="" width="1440" height="960" draggable={false}/>
      <svg viewBox="0 0 550 367" aria-hidden="true">
        {tracks.map((d,i)=><path className="trace" key={d} d={d} pathLength="100" stroke={i%2?'#ffbdff':'#abffff'}/>)}
        {[0,1].map(i=><path className="echo" key={i} stroke={i?'#b378ff':'#3ee6ff'} d="M132 210 Q111 222 132 235 L253 304 Q274 316 295 304 L416 235 Q437 222 416 210"/> )}
      </svg>
    </div>
    <button className="stack-trigger" type="button" aria-label="Ativar efeito de luz na marca SSI"
      onPointerMove={e=>{
        if(e.pointerType==='touch') return;
        const r=e.currentTarget.getBoundingClientRect();
        tilt(2*(e.clientX-r.left)/r.width-1,2*(e.clientY-r.top)/r.height-1);
      }} onPointerLeave={()=>tilt()} onPointerCancel={()=>tilt()} onClick={emit}>
      <span><MousePointerClick size={16}/> Ativar SSI</span>
    </button>
  </div>;
}
