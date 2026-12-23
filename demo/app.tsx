import React, {useEffect, useRef, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {ArrowLeft, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Check, X, Clock3, CalendarDays, ArrowDown, Menu, CircleCheck} from 'lucide-react';
import {whatsappUrl} from '../src/config';
import {Pulse} from './pulse';
import './style.css';

const sessions = [
  {id:'funcional', name:'Funcional', title:['Treine no','seu ritmo.'], duration:45, coach:'Nina Reis', alt:'Atleta treinando com cordas navais',
    text:'Força, agilidade e resistência em circuitos que acompanham o seu nível, do primeiro treino ao próximo desafio.'},
  {id:'forca', name:'Musculação', title:['Construa','sua força.'], duration:60, coach:'Davi Lima', alt:'Atleta fazendo remada com halter',
    text:'Aprenda a executar cada movimento e aumente a carga com orientação em uma turma pequena.'},
  {id:'bike', name:'Bike indoor', title:['Sinta a','batida.'], duration:50, coach:'Lia Nunes', alt:'Atleta pedalando em uma aula de bike indoor',
    text:'Pedale ao som da música. Alterne subidas, sprints e pausas no ritmo da turma, com a resistência que funciona para você.'},
];
const plans=[
  {name:'Base',price:99, benefits:['2 aulas por semana','Uma modalidade à escolha']},
  {name:'Movimento',price:149, benefits:['4 aulas por semana','Todas as modalidades']},
  {name:'Livre',price:199, benefits:['Aulas ilimitadas','Todas as modalidades','Um convidado por mês']},
];
const contact=whatsappUrl('Olá, Santorini! Vi a demonstração da academia Pulso e gostaria de um orçamento para um site com agendamento para minha empresa.') || '../#sob-medida';

function nextDays(){
  const now=new Date();
  return Array.from({length:7},(_,i)=>{
    const date=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1+i);
    const weekday=date.toLocaleDateString('pt-BR',{weekday:'short'}).replace('.','');
    const short=date.toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'});
    const times=date.getDay()===0||date.getDay()===6
      ? ['08:00','09:00','10:00','11:00'] : ['06:30','08:00','12:00','17:30','18:30','19:30'];
    return {weekday,short,times:times.map((time,index)=>({time,mode:(index+date.getDay())%3}))};
  });
}
type Slot={mode:number;time:string;date:string};
function Signature(){
  return <a href="#inicio" className="signature" aria-label="Pulso, início">
    <svg viewBox="0 0 54 38" width="48" aria-hidden="true"><path d="M1 21h10L20 6l-2 28L36 4l-3 27 9-14h11" fill="none" stroke="currentColor" strokeWidth="5" strokeLinejoin="bevel"/></svg>
    PULSO<span>.</span>
  </a>
}
function Demo(){
  const [index,select]=useState(0);
  const [menu,toggle]=useState(false);
  const [day,setDay]=useState(0);
  const [filter,setFilter]=useState(-1);
  const [days]=useState(nextDays);
  const [slot,pick]=useState<Slot|null>(null);
  const [confirmed,confirm]=useState(false);
  const [annual,changeCycle]=useState(false);
  const [plan,setPlan]=useState('');
  const ref=useRef<HTMLDialogElement>(null);
  const current=sessions[index];
  const date=days[day];
  const touch=useRef<number|null>(null);
  const rotate=(step:number)=>select(prev=>(prev+step+sessions.length)%sessions.length);
  function showSchedule(mode:number,selectedPlan=''){
    setPlan(selectedPlan);
    setFilter(mode);
    toggle(false);
  }
  function preview(choice:Slot){
    pick(choice);
    confirm(false);
    ref.current?.showModal();
  }
  useEffect(()=>{
    const close=(e:KeyboardEvent)=>{if(e.key==='Escape')toggle(false)};
    window.addEventListener('keydown',close);
    return ()=>window.removeEventListener('keydown',close);
  },[]);
  return <>
    <div className="demo-strip">
      <div className="wrap"><a href="../#sites"><ArrowLeft size={15}/> Santorini</a><span>Site demonstrativo</span>
      <a href={contact} target="_blank" rel="noreferrer">Quero um site assim <ArrowUpRight size={16}/></a></div>
    </div>
    <header id="inicio"><div className="wrap">
      <Signature/>
      <nav id="links" className={menu?'open':''} onClick={()=>toggle(false)}>
        <a href="#modalidades">Modalidades</a>
        <a href="#horarios" onClick={()=>showSchedule(-1)}>Horários</a>
        <a href="#planos">Planos</a>
      </nav>
      <a className="button dark" href="#horarios" onClick={()=>showSchedule(-1)}>Aula experimental <ArrowUpRight/></a>
      <button className="menu" aria-controls="links" aria-expanded={menu} aria-label={menu?'Fechar menu':'Abrir menu'} onClick={()=>toggle(!menu)}>{menu?<X/>:<Menu/>}</button>
    </div></header>
    <main>
      <section id="modalidades" className="stage" aria-label="Modalidades"
        onTouchStart={e=>{touch.current=e.touches[0].clientX}}
        onTouchEnd={e=>{if(touch.current!==null){const dx=e.changedTouches[0].clientX-touch.current;if(Math.abs(dx)>65)rotate(dx<0?1:-1)}touch.current=null}}>
        {sessions.map((s,i)=><img key={s.id} className={i===index?'scene visible':'scene'} src={'/demo/'+s.id+'.webp'} alt={i===index?s.alt:''} aria-hidden={i!==index}/>)}
        <Pulse/>
        <div className="wrap stage-content">
          <div aria-live="polite" aria-atomic="true" key={current.id} className="headline">
            <div className="kicker"><i/> {current.name} <b>/</b> {current.duration} min</div>
            <h1>{current.title[0]}<br/><em>{current.title[1]}</em></h1>
            <p>{current.text}</p>
          </div>
          <a className="button lime" href="#horarios" onClick={()=>showSchedule(index)}>Agendar aula grátis <ArrowDown/></a>
          <div className="switcher">
            <div className="modes">{sessions.map((s,i)=><button aria-pressed={index===i} onClick={()=>select(i)} key={s.id}><span>0{i+1}</span>{s.name}</button>)}</div>
            <div className="arrows">
              <button onClick={()=>rotate(-1)} aria-label="Modalidade anterior"><ChevronLeft/></button>
              <button onClick={()=>rotate(1)} aria-label="Próxima modalidade"><ChevronRight/></button>
            </div>
          </div>
        </div>
      </section>
      <section className="schedule section" id="horarios">
        <div className="wrap">
          <div className="kicker"><i/> Aula experimental</div>
          <div className="row">
            <h2>Escolha seu horário<span>.</span></h2>
            <div className="filters" aria-label="Filtrar modalidade" role="group">
              {['Todas',...sessions.map(s=>s.name)].map((s,i)=><button key={s} aria-pressed={filter===i-1} onClick={()=>setFilter(i-1)}>{s}</button>)}
            </div>
          </div>
          <p>Simule uma aula grátis{plan?' no plano '+plan:''}. Os horários são fictícios e nenhuma vaga será reservada.</p>
          <div className="days" role="group" aria-label="Dias de treino">
            {days.map((d,i)=><button key={d.short} aria-pressed={day===i} onClick={()=>setDay(i)}><span>{d.weekday}</span>{d.short}</button>)}
          </div>
          <div className="slots" aria-live="polite">
            {date.times.filter(t=>filter===-1||t.mode===filter).map(t=>{
              const s=sessions[t.mode];
              return <button className="slot" key={t.time} onClick={()=>preview({...t,date:date.weekday+' · '+date.short})}>
                <strong>{t.time}</strong><span className="type">{s.name}<small>{s.coach}</small></span>
                <span className="time"><Clock3 size={17}/>{s.duration} min</span>
                <span className="choose">Simular <ArrowUpRight size={18}/></span>
              </button>
            })}
          </div>
        </div>
      </section>
      <section className="section plans" id="planos"><div className="wrap">
        <div className="kicker"><i/> Planos ilustrativos</div>
        <div className="row"><h2>Quanto você quer treinar<span>?</span></h2>
          <div className="filters">{['Mensal','Anual'].map((s,i)=><button key={s} aria-pressed={annual===!!i} onClick={()=>changeCycle(!!i)}>{s}</button>)}</div>
        </div>
        <div className="rates">{plans.map((p,i)=><article key={p.name}>
          <h3>{p.name}</h3>
          <p>R$ <strong>{annual?p.price-20:p.price}</strong> /mês</p>
          <small>{annual?'12 parcelas · R$ '+((p.price-20)*12).toLocaleString('pt-BR')+' por ano':'Renovação mensal'}</small>
          <ul>{p.benefits.map(b=><li key={b}><Check size={17}/>{b}</li>)}</ul>
          <a className="button" href="#horarios" onClick={()=>showSchedule(-1,p.name+(annual?' anual':' mensal'))}>Experimentar <ArrowRight/></a>
        </article>)}</div>
      </div></section>
    </main>
    <footer><div className="wrap"><Signature/><p>Academia fictícia criada pela Santorini Sistemas de Informação.</p><a href={contact} target="_blank" rel="noreferrer">Quero um site assim <ArrowUpRight size={18}/></a></div></footer>
    <dialog ref={ref} aria-labelledby="modal-title" onClick={e=>{if(e.target===ref.current)ref.current.close()}}>
      {slot&&<div className="modal">
        <button className="close" aria-label="Fechar" onClick={()=>ref.current?.close()}><X/></button>
        <div className="kicker"><i/> Demonstração</div>
        <h2 id="modal-title" aria-live="polite">{confirmed?'Simulação concluída':'Confirme sua aula'}<span>.</span></h2>
        <strong>{sessions[slot.mode].name} com {sessions[slot.mode].coach}</strong>
        <p className="date"><CalendarDays size={18}/>{slot.date} às {slot.time} · {sessions[slot.mode].duration} min</p>
        {plan&&<p>Plano {plan}</p>}
        <p>{confirmed?'Este é um exemplo de agendamento. Nenhuma reserva ou cobrança foi feita.':'Esta aula é fictícia. Experimente o agendamento sem informar dados pessoais.'}</p>
        {confirmed?<a href={contact} className="button lime" target="_blank" rel="noreferrer">Falar com a Santorini <ArrowUpRight/></a>:
          <button className="button lime" onClick={()=>confirm(true)}>Confirmar simulação <CircleCheck/></button>}
        <button className="return" onClick={()=>ref.current?.close()}>{confirmed?'Voltar à demonstração':'Trocar horário'}</button>
      </div>}
    </dialog>
  </>
}
createRoot(document.getElementById('pulso')!).render(<Demo/>);
