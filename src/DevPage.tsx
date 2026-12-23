import { useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, BarChart3, Check, ChevronRight, CodeXml, FileSpreadsheet, Layers3, MessageCircle, PlugZap, Plus, RotateCcw, Workflow, X } from 'lucide-react';
import { whatsappUrl, whatsappReady } from './config';
import './dev.css';

const plans = [
  ['Essencial','5h','Para ajustes pontuais, como incluir filtros em relatórios ou atualizar formulários.'],
  ['Profissional','15h','Para quem tem melhorias frequentes, como automatizar o fechamento de vendas.'],
  ['Empresarial','30h','Para evoluir vários processos, da integração de pedidos à gestão do estoque.'],
  ['Personalizado','','Para uma rotina com demandas variáveis ou um projeto que precisa de mais horas.']
];
const examples = [
  {name:'Alerta de estoque baixo', icon:Workflow, hours:2, result:'Quando um produto atingir o limite mínimo, avisar o responsável pelas compras.'},
  {name:'Painel de vendas', icon:BarChart3, hours:4, result:'Exibir o total vendido por período, categoria e forma de pagamento.'},
  {name:'Exportação para Excel', icon:FileSpreadsheet, hours:3, result:'Gerar uma planilha com as vendas do mês e os valores pendentes.'},
  {name:'Integração de pedidos', icon:PlugZap, hours:5, result:'Trazer os pedidos da loja para o sistema de gestão sem redigitar cada item.'}
];
type Task = {example:number; stage:number; id:number};
const initial:Task[] = [{example:0,stage:2,id:3},{example:1,stage:1,id:2},{example:2,stage:3,id:1}];
const states = ['Em análise','Em desenvolvimento','Para aprovar','Concluída'];
const next = ['Aprovar estimativa','Simular entrega','Aprovar entrega'];
const allowance = 15;

function Proposal({plan,children}:{plan?:string;children:string}){
  const msg='Olá, Santorini! Gostaria de uma proposta de Dev sob demanda'+(plan?' para o plano '+plan:'')+'.';
  return <a className={plan?'dev-link':'btn primary'} href={whatsappUrl(msg)||'../#contato'} target={whatsappReady?'_blank':undefined} rel="noreferrer">
    {!plan && <MessageCircle size={18}/>}{children}{plan && <ArrowUpRight size={17}/>}
  </a>;
}

export function DevPage(){
  const [tasks,setTasks]=useState(initial);
  const [selected,setSelected]=useState<Task|null>(null);
  const [choice,setChoice]=useState(3);
  const [reset,setReset]=useState(false);
  const dialog=useRef<HTMLDialogElement>(null);
  const used=tasks.reduce((sum,t)=>sum+(t.stage===3?examples[t.example].hours:0),0);
  const pending=tasks.reduce((sum,t)=>sum+([1,2].includes(t.stage)?examples[t.example].hours:0),0);
  const remaining=allowance-used-pending;
  const item=examples[selected?.example??choice];
  function show(task:Task|null,confirmReset=false){
    setSelected(task);
    setReset(confirmReset);
    dialog.current?.showModal();
  }
  function advance(){
    if(!selected){
      const task={id:tasks.length+1,example:choice,stage:0};
      setTasks([task,...tasks]);
      setSelected(task);
    }else if(selected.stage<3){
      if(selected.stage===0 && remaining<item.hours)return;
      const task={...selected,stage:selected.stage+1};
      setTasks(tasks.map(t=>t.id===task.id?task:t));
      setSelected(task);
    }else dialog.current?.close();
  }
  const low=selected?.stage===0 && remaining<item.hours;
  const steps=[
    'A estimativa é de '+item.hours+'h. Ao aprovar, você reserva essas horas do saldo livre.',
    'A equipe está trabalhando nesta solicitação. Avance para ver a etapa de revisão.',
    'Confira a melhoria descrita acima. Ao aprovar, as horas reservadas passam para o total utilizado.',
    'Entrega aprovada. As '+item.hours+'h já estão no total utilizado e o pedido ficou registrado no histórico desta simulação.'
  ];
  return <>
    <section className="dev-top">
      <div className="wrap dev-grid">
        <div className="dev-copy">
          <div className="dev-kicker"><CodeXml size={19}/> Desenvolvimento mensal</div>
          <h1>Dev sob <br/><span>demanda.</span></h1>
          <p>Reserve horas por mês para automatizar tarefas e integrar sistemas. Você define a prioridade e aprova a estimativa antes de começarmos cada melhoria.</p>
          <div className="actions"><a className="btn primary" href="#planos">Conhecer planos <ArrowDown size={17}/></a>
            <button className="btn ghost" onClick={()=>show(null)}>Testar o portal <ChevronRight size={17}/></button>
          </div>
        </div>
        <section className="dev-panel" aria-label="Demonstração do portal do cliente">
          <div className="dev-toolbar">
            <span className="dev-icon"><Layers3 size={20}/></span>
            <h2>Portal do cliente</h2><span className="dev-badge">Demo</span>
            <button className="dev-reset" aria-label="Reiniciar demonstração" title="Reiniciar demonstração" onClick={()=>show(null,true)}><RotateCcw size={17}/></button>
          </div>
          <div className="dev-meter" aria-live="polite">
            <svg width="106" height="106" viewBox="0 0 106 106" aria-hidden="true">
              <circle cx="53" cy="53" r="45" stroke="#e2e8fa"/>
              {[used+pending,used].map((value,i)=><circle key={i} cx="53" cy="53" r="45" pathLength="15" stroke={i?'#315df6':'#9a71f5'} strokeDasharray={value+' 15'} transform="rotate(-90 53 53)"/>)}
            </svg>
            <div className="dev-total"><b>{remaining}h</b> livres</div>
            <div className="dev-key"><b>Profissional · 15h/mês</b><span>Utilizadas <strong>{used}h</strong></span><span>Reservadas <strong>{pending}h</strong></span></div>
          </div>
          <div className="dev-tools"><h3>Solicitações</h3><button onClick={()=>show(null)}><Plus size={16}/> Nova solicitação</button></div>
          <div className="dev-list" key={tasks.length}>
            {tasks.map(t=>{
              const {name,icon:Icon,hours}=examples[t.example];
              return <button key={t.id} onClick={()=>show(t)}>
                <span className={'dev-type type-'+t.example}><Icon size={18}/></span>
                <span className="dev-title">{name}<small>#{String(t.id).padStart(3,'0')} · {hours}h</small></span>
                <span className={'dev-status state-'+t.stage}>{states[t.stage]}</span><ChevronRight size={15}/>
              </button>;
            })}
          </div>
          <p className="dev-note">Explore os pedidos ou crie um exemplo. A simulação não salva dados.</p>
        </section>
      </div>
    </section>
    <section id="planos" className="wrap dev-plans">
      <span className="eyebrow">Planos mensais</span>
      <h2>Quantas horas sua empresa precisa?</h2>
      <p>Valores sob consulta. Confirmamos o escopo, os prazos e as condições de uso das horas na proposta.</p>
      <div className="dev-options">
        {plans.map(([name,hours,description])=><article key={name}>
          <h3>{name}</h3>
          <div>{hours||'A combinar'}{hours && <small> / mês</small>}</div>
          <p>{description}</p><Proposal plan={name}>Pedir proposta</Proposal>
        </article>)}
      </div>
      <div className="dev-help"><div><h3>Por onde começar?</h3><p>Conte qual tarefa toma mais tempo da sua equipe. Vamos avaliar juntos a primeira melhoria.</p></div><Proposal>Falar com a Santorini</Proposal></div>
    </section>
    <dialog ref={dialog} className="dev-dialog" aria-labelledby="dev-dialog-title">
      <button className="dev-close" aria-label="Fechar" onClick={()=>dialog.current?.close()}><X size={19}/></button>
      <span className="eyebrow">Portal · Simulação</span>
      {reset?<><h2 id="dev-dialog-title">Reiniciar demonstração?</h2><p>As solicitações e horas voltarão ao exemplo inicial.</p>
        <button className="btn primary" onClick={()=>{setTasks(initial);setChoice(3);dialog.current?.close()}}>Reiniciar</button></>:
      <>
        <h2 id="dev-dialog-title">{selected?item.name:'Nova solicitação'}</h2>
        {!selected && <label>Escolha um exemplo<select value={choice} onChange={e=>setChoice(Number(e.target.value))}>
          {examples.map((ex,i)=><option key={ex.name} value={i}>{ex.name}</option>)}
        </select></label>}
        <p>{item.result}</p>
        <div className="dev-detail" aria-live="polite">
          {selected?<><b>{states[selected.stage]} · #{String(selected.id).padStart(3,'0')}</b>
            <p>{low?'Saldo insuficiente para reservar '+item.hours+'h. Escolha uma tarefa menor ou reinicie a demonstração.':steps[selected.stage]}</p></>:
          <><b>Estimativa fictícia de {item.hours}h</b><p>Você pode simular o pedido, aprovar as horas e acompanhar a entrega.</p></>}
          <small>{remaining}h livres · {pending}h reservadas · {used}h utilizadas</small>
        </div>
        <button className="btn primary" onClick={low?()=>show(null,true):advance}>
          {low?'Reiniciar demonstração':selected?next[selected.stage]||'Voltar ao portal':'Simular solicitação'}
          {selected?.stage===2?<Check size={17}/>:<ChevronRight size={17}/>}
        </button>
        <button className="dev-return" onClick={()=>dialog.current?.close()}>{selected?'Fechar detalhes':'Cancelar'}</button>
      </>}
    </dialog>
  </>;
}
