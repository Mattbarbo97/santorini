import { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, Check, ChevronDown, Clock3, Flame, MapPin, Scissors, X } from 'lucide-react';
import { whatsappUrl } from '../src/config';
import './style.css';

const root=document.getElementById('app')!;
const barber=root.dataset.site==='barbearia';
const contact=whatsappUrl('Olá, Santorini! Vi a demonstração da '+(barber?'Brasa Barbearia':'Prado & Lins Advocacia')+' e gostaria de um orçamento para um site de portfólio para meu negócio.')||'../#sob-medida';

function Quote(){
  return <a href={contact} target="_blank" rel="noreferrer">Quero um site assim <ArrowUpRight size={16}/></a>;
}
function Logo(){
  return <a href="#inicio" className="logo">{barber?<><Flame size={30} fill="currentColor"/>BRASA<small>BARBEARIA</small></>:<><span>P<span>L</span></span><div>Prado &amp; Lins<small>ADVOCACIA</small></div></>}</a>;
}

const services=[
  ['Corte','Tesoura, máquina e acabamento na navalha.',45,55],
  ['Barba','Toalha quente, desenho e hidratação.',30,40],
  ['Corte + barba','O ritual completo, do degradê à toalha quente.',75,85]
] as const;
const times=['09:00','10:30','13:00','14:30','16:00','17:30'];
function dates(){
  const d=new Date();
  const slots:string[]=[];
  while(slots.length<6){
    d.setDate(d.getDate()+1);
    if(d.getDay()>1) slots.push(d.toLocaleDateString('pt-BR',{weekday:'short',day:'2-digit',month:'2-digit'}).replace('.','').replace(',',''));
  }
  return slots;
}

const fields=[
  ['Direito empresarial','Planejamento societário, acordos entre sócios e organização jurídica da empresa.'],
  ['Contratos','Elaboração e revisão de contratos comerciais, termos de prestação de serviços e acordos de fornecimento.'],
  ['Direito de família','Orientação em questões de convivência, divórcio e organização patrimonial familiar.'],
  ['Direito imobiliário','Análise de documentos, contratos de locação e operações de compra e venda de imóveis.']
];
function Showcase(){
  const [index,setIndex]=useState(0);
  const [day,setDay]=useState(0);
  const [time,setTime]=useState('');
  const [days,setDays]=useState(dates);
  const [mode,setMode]=useState('Por vídeo');
  const [done,setDone]=useState(false);
  const dialog=useRef<HTMLDialogElement>(null);
  function open(n:number){
    setIndex(n);setTime('');setDay(0);setDays(dates());setDone(false);
    dialog.current?.showModal();
  }
  const summary=barber?services[index][0]+' · '+days[day]+' às '+time+' · R$ '+services[index][3]:fields[index][0]+' · '+mode;
  const choose=<button className="cta" onClick={()=>open(index)}>{barber?'Agendar horário':'Contato'} <ArrowUpRight size={17}/></button>;
  return <>
    <aside><div className="wrap"><a href="../#sites"><ArrowLeft size={15}/> Santorini</a><span>Demo <em>· Marca fictícia</em></span><Quote/></div></aside>
    <header id="inicio"><div className="wrap"><Logo/>
      <nav>{barber?<><a href="#servicos">Serviços</a><a href="#casa">A barbearia</a></>:<><a href="#areas">Áreas de atuação</a><a href="#equipe">O escritório</a></>}</nav>
      {choose}
    </div></header>
    <main>
    {barber?<><section className="hero">
      <div className="wrap">
        <div className="label"><Scissors size={19}/> Jacareí · SP</div>
        <h1>Seu corte.<br/><i>Sua marca.</i></h1>
        <p>Do clássico na tesoura ao degradê na régua. Um tempo só seu na cadeira da Brasa.</p>
        <div className="row"><button className="cta" onClick={()=>open(0)}><CalendarDays size={18}/> Escolher horário</button>
          <a href="#servicos">Ver serviços <ChevronDown size={16}/></a></div>
      </div>
    </section>
    <section className="wrap lower" id="servicos">
      <div className="label">01 / Serviços</div>
      <h2>Na cadeira</h2>
      {services.map(([name,desc,minutes,price],i)=><button className="cut" key={name} onClick={()=>open(i)}>
        <span><b>{name}</b><small>{desc}</small></span><span>{minutes} min</span><strong>R$ {price}</strong><ArrowUpRight/>
      </button>)}
    </section>
    <section id="casa"><div className="wrap info">
      <div><div className="label">02 / A barbearia</div><h2>Casa Brasa</h2></div>
      <div><p><MapPin size={18}/> Centro · Jacareí, SP</p><p><Clock3 size={18}/> Terça a sábado, das 9h às 19h</p></div>
      {choose}
    </div></section></>:<>
    <section className="lawHero wrap">
      <div>
        <div className="label">Jacareí · São Paulo</div>
        <h1>Advocacia para<br/><i>pessoas e empresas.</i></h1>
        <p>Orientação jurídica em decisões que envolvem sua família, seu patrimônio ou sua empresa.</p>
        <a href="#areas" className="cta">Áreas de atuação <ChevronDown size={17}/></a>
      </div>
      <figure><img src="/advocacia/equipe.webp" alt="Retrato ilustrativo dos dois sócios fictícios do escritório"/><figcaption>Helena Prado &amp; Rafael Lins</figcaption></figure>
    </section>
    <section id="areas"><div className="wrap practice">
      <div><div className="label">Atuação</div><h2>Como podemos<br/>orientar você?</h2></div>
      <div>{fields.map(([name,text],i)=><div className="field" key={name}>
        <button aria-expanded={index===i} onClick={()=>setIndex(i)}><small>0{i+1}</small> {name}<ChevronDown/></button>
        {index===i&&<div><p>{text}</p><button className="talk" onClick={()=>open(i)}>Ver opções de contato <ArrowRight size={16}/></button></div>}
      </div>)}</div>
    </div></section>
    <section id="equipe" className="wrap lower"><div className="label">O escritório</div><h2>Prado &amp; Lins</h2>
      <div className="team"><article><h3>Helena Prado</h3><p>Dedica-se a contratos e direito empresarial, com foco nas relações entre sócios, clientes e fornecedores.</p></article>
      <article><h3>Rafael Lins</h3><p>Atua nas áreas de família e direito imobiliário, com ênfase nas relações patrimoniais.</p></article></div>
      {choose}
    </section></>}
    </main>
    <footer><div className="wrap"><Logo/><p>Site demonstrativo da Santorini. Marca, pessoas e informações fictícias.</p><Quote/></div></footer>
    <dialog ref={dialog} aria-labelledby="dialog-title">
      <button className="close" aria-label="Fechar" onClick={()=>dialog.current?.close()}><X/></button>
      <div className="label">Simulação · Santorini</div>
      <h2 id="dialog-title">{done?'Simulação concluída':barber?'Seu horário':'Contato'}</h2>
      {done?<div role="status"><strong><Check size={19}/> {summary}</strong><p>{barber?'Nenhum horário foi reservado.':'Nenhuma mensagem foi enviada.'} Esta é uma demonstração de site da Santorini.</p><Quote/></div>:<>
        <label>{barber?'Serviço':'Área de interesse'}
          <select value={index} onChange={e=>{setIndex(Number(e.target.value));setTime('')}}>
          {barber?services.map(([name,,duration,price],i)=><option key={name} value={i}>{name} · {duration} min · R$ {price}</option>):
            fields.map(([name],i)=><option key={name} value={i}>{name}</option>)}</select>
        </label>
        {barber?<><fieldset><legend>Dia</legend>{days.map((d,i)=><button key={d} aria-pressed={day===i} onClick={()=>{setDay(i);setTime('')}}>{d}</button>)}</fieldset>
          <fieldset><legend>Horário</legend>{times.map((t,i)=><button key={t} disabled={i===(day+index+1)%6} aria-pressed={time===t} onClick={()=>setTime(t)}>{t}</button>)}</fieldset></>:
          <fieldset><legend>Formato de atendimento</legend>{['Por vídeo','Presencial'].map(m=><button key={m} aria-pressed={mode===m} onClick={()=>setMode(m)}>{m}</button>)}</fieldset>}
        <p>{barber?'Datas e valores fictícios. Nenhuma reserva será feita.':'Escritório fictício. Nenhuma informação será enviada.'}</p>
        <button className="cta" disabled={barber&&!time} onClick={()=>setDone(true)}>{barber?'Simular agendamento':'Simular contato'} <ArrowRight size={18}/></button>
      </>}
    </dialog>
  </>;
}
document.body.className=barber?'brasa':'prado';
createRoot(root).render(<Showcase/>);
