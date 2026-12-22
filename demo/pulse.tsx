import {useEffect,useRef} from 'react';

// A faixa de partículas acompanha o ponteiro e volta à sua forma de onda.
export function Pulse(){
  const ref=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const canvas=ref.current!;
    const host=canvas.parentElement!;
    const ctx=canvas.getContext('2d');
    if(!ctx)return;
    const media=matchMedia('(prefers-reduced-motion: reduce)');
    const points=Array.from({length:86},(_,i)=>({u:i/85,y:0,v:0}));
    let frame=0,w=0,h=0,x=-1000,y=0,until=0;
    function draw(t:number){
      if(!ctx)return;
      ctx.clearRect(0,0,w,h);
      const mobile=w<741;
      const start=mobile?w*.52:w*.59, width=w-start;
      const line=h*(mobile?.33:.71);
      const active=t<until&&!media.matches;
      let moving=false;
      ctx.fillStyle='#d1fc43';
      for(const p of points){
        const u=p.u,px=start+u*width;
        const py=line+Math.sin(u*21)*Math.sin(u*3.14)*width*.055;
        const d=Math.abs(x-px)/width;
        const target=active?Math.exp(-42*d*d)*Math.max(-110,Math.min(y-py,110)):0;
        p.v=(p.v+(target-p.y)*.085)*.81;
        p.y+=p.v;
        moving ||= Math.abs(p.v)+Math.abs(p.y)>.1;
        ctx.globalAlpha=(.15+.7*Math.sin(u*3.14))*(active?1:.68);
        ctx.beginPath();ctx.arc(px,py+p.y,(mobile?.85:1.2)+Math.abs(p.v)*.1,0,Math.PI*2);ctx.fill();
      }
      frame=(active||moving)&&!media.matches?requestAnimationFrame(draw):0;
    }
    function resize(){
      w=host.clientWidth;h=host.clientHeight;
      const scale=Math.min(devicePixelRatio,2);
      canvas.width=w*scale;canvas.height=h*scale;
      ctx?.setTransform(scale,0,0,scale,0,0);
      if(!frame)draw(performance.now());
    }
    function react(e:PointerEvent){
      if(media.matches)return;
      const rect=canvas.getBoundingClientRect();
      x=e.clientX-rect.left;y=e.clientY-rect.top;
      until=performance.now()+650;
      if(!frame)frame=requestAnimationFrame(draw);
    }
    const observer=new ResizeObserver(resize);
    observer.observe(host);
    host.addEventListener('pointermove',react);
    host.addEventListener('pointerdown',react);
    return ()=>{observer.disconnect();cancelAnimationFrame(frame);host.removeEventListener('pointermove',react);host.removeEventListener('pointerdown',react)};
  },[]);
  return <canvas ref={ref} aria-hidden="true"/>;
}
