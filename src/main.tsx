import { Sites } from './Sites';
import { DevPage } from './DevPage';
import { Stack } from './Stack';
import React, { useEffect, useState } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { ArrowRight, ArrowUpRight, ArrowDown, ArrowLeft, ChevronDown, Search, X, Menu, MessageCircle, CheckCircle2, Mail, MapPin, Clipboard, LayoutGrid, MessagesSquare, ClipboardList, CircleCheck, PanelsTopLeft, SlidersHorizontal, CodeXml, Play } from 'lucide-react';
import { products, type Product } from './products';
import { whatsappReady, emailReady, whatsappUrl, emailUrl, settings } from './config';
import './style.css';

// O build carrega uma instância deste módulo para cada página do catálogo.
const root = import.meta.env.SSR ? null : document.getElementById('root');
const page = import.meta.env.SSR
  ? new URL(import.meta.url).searchParams.get('page')
  : root?.dataset.page;
const current = products.find(p => p.slug === page);
export { products, settings };
const devPage = page === 'dev-sob-demanda';
const prefix = current || devPage ? '../' : './';
const anchor = (target: string) => (current || devPage ? '../' : '') + '#' + target;
const img = (name: string) => prefix + 'images/' + name;
const href = (p: Product) => prefix + p.slug + '/';
const query = new URLSearchParams(import.meta.env.SSR ? '' : location.search);
const selected = query.get('produto');
const requestProduct = products.find(p => p.slug === selected || p.slug === selected + 'flow');
const categories = ['Todos', ...new Set(products.map(p => p.category))];
const clean = (str: string) => str.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const faq = [
  ['O que inclui o site de portfólio a partir de R$ 400?', 'A proposta inicial é uma página com a apresentação da marca, serviços e contato por WhatsApp. Confirmamos conteúdo, prazo, domínio e hospedagem na proposta. Agendamentos online, integrações e sistemas de gestão são orçados separadamente.'],
  ['Como funciona a assinatura mensal?', 'Você escolhe um sistema e pode solicitar uma demonstração. A proposta detalha o valor mensal, o suporte e os serviços incluídos. Se houver custo de implantação, ele aparece separado da mensalidade.'],
  ['Posso pedir uma função nova em um sistema da Santorini?', 'Sim. Diga qual sistema você quer adaptar e descreva a mudança. Avaliamos a viabilidade, o prazo e o custo da personalização antes de iniciar o trabalho.'],
  ['Quando vale a pena desenvolver um software sob medida?', 'Quando sua operação tem regras que os sistemas disponíveis não atendem. Primeiro entendemos o processo e avaliamos se uma adaptação resolve. Se for preciso criar um sistema novo, definimos com você o que a primeira versão deve fazer.'],
  ['Como é cobrado um projeto sob medida?', 'O desenvolvimento tem um orçamento próprio. Serviços recorrentes, como hospedagem, manutenção e suporte, podem ser contratados conforme a necessidade da empresa. A proposta separa os custos iniciais dos mensais.'],
  ['A Santorini atende fora de Jacareí?', 'Sim. Fazemos apresentações remotas e podemos combinar visitas presenciais em Jacareí e no Vale do Paraíba.']
];

function Brand(){
  return <a className="brand" href={prefix} aria-label="Santorini Sistemas de Informação — início">
    <span className="symbol"><img src={img('ssi-escuro.webp')} alt="SSI"/></span>
    <span>Santorini<small>Sistemas de Informação</small></span>
  </a>
}
function Talk({p, label, style='primary', icon=false}: {p?:Product;label?:string;style?:string;icon?:boolean}){
  const msg = devPage ? 'Olá, Santorini! Quero conhecer os planos de Dev sob demanda.' : p?.planned ? 'Olá, Santorini! Gostaria de saber quando o '+p.name+' estará disponível.' :
    p ? 'Olá, Santorini! Gostaria de agendar uma demonstração do '+p.name+' e conhecer os planos de assinatura.' :
    'Olá, Santorini! Gostaria de conversar sobre a melhor solução de gestão para a minha empresa.';
  const fallback = p ? prefix+'?produto='+p.slug+'#contato' : anchor('contato');
  return <a className={'btn '+style} href={whatsappUrl(msg)||fallback} target={whatsappReady?'_blank':undefined} rel="noreferrer">
    {icon && <MessageCircle size={18}/>}
    {style==='nav-cta' ? <><span className="full-label">{whatsappReady?'Falar no WhatsApp':'Fale com a SSI'}</span><span className="short-label">{whatsappReady?'WhatsApp':'Contato'}</span></> : label || (p?.planned ? 'Consultar disponibilidade' : 'Solicitar demonstração')}
    {!icon && <ArrowUpRight size={18}/>}
  </a>
}
function Header(){
  const [open,setOpen] = useState(false);
  const [active,setActive] = useState(devPage?'dev-sob-demanda':current?'solucoes':'inicio');
  const links = [['sites','Ver demos'],['servicos','Serviços'],['solucoes','Sistemas'],['dev-sob-demanda','Dev sob demanda'],['sobre','Sob medida'],['contato','Contato']];
  useEffect(()=>{
    const scroll = () => {
      if (current || devPage) return;
      const visible = ['contato','duvidas','sobre','solucoes','servicos','sites'].find(id=>(document.getElementById(id)?.getBoundingClientRect().top??999)<155);
      setActive(visible||'inicio');
    };
    const close=(e:KeyboardEvent)=>{if(e.key==='Escape') setOpen(false)};
    scroll();window.addEventListener('scroll',scroll);window.addEventListener('keydown',close);
    return ()=>{window.removeEventListener('scroll',scroll);window.removeEventListener('keydown',close)}
  },[]);
  return <header><div className="wrap bar">
    <Brand/>
    <nav id="menu" className={open?'open':''} aria-label="Principal">
      {links.map(([id,label])=><a key={id} href={id==='dev-sob-demanda'?prefix+id+'/':anchor(id)} aria-current={active===id?'location':undefined} onClick={()=>setOpen(false)}>{label}</a>)}
    </nav>
    <Talk p={current} style="nav-cta" icon/>
    <button className="menu-toggle" aria-expanded={open} aria-controls="menu" aria-label={open?'Fechar menu':'Abrir menu'} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
  </div></header>
}
function Hero(){
  return <section className="hero" id="inicio"><div className="wrap hero-inner">
    <Stack src={img('ssi-stack.webp')}/>
    <div className="hero-text">
      <h1>Sites e sistemas<br/><span>para o seu negócio.</span></h1>
      <p>Apresente sua marca com um site de portfólio a partir de R$ 400. Para organizar sua operação, conheça nossos sistemas de gestão.</p>
      <div className="actions">
        <a className="btn primary hero-demo" href="#sites"><Play size={17} fill="currentColor"/> Ver demos</a>
        <a className="btn ghost" href="#solucoes">Ver sistemas <ArrowDown size={18}/></a>

      </div>
    </div>
  </div></section>
}
function Services(){
  const services = [
    {icon:PanelsTopLeft, title:'Sistemas por assinatura', copy:'Escolha um sistema para o seu setor e conheça os recursos em uma demonstração.', action:'Explorar sistemas', target:'solucoes'},
    {icon:LayoutGrid, title:'Dev sob demanda', copy:'Reserve horas por mês para automações, integrações e melhorias contínuas.', action:'Ver planos e portal', target:'dev-sob-demanda'},
    {icon:SlidersHorizontal, title:'Personalização', copy:'Adapte um sistema da Santorini com novos relatórios, integrações ou regras de aprovação.', action:'Solicitar adaptação', target:'personalizacao'},
    {icon:CodeXml, title:'Projeto sob medida', copy:'Desenvolva um software próprio a partir dos processos e das necessidades da sua empresa.', action:'Descrever meu projeto', target:'sob-medida'}
  ];
  return <section id="servicos" className="services wrap" aria-label="Serviços da Santorini">
    {services.map(({icon:Icon, title, copy, action, target})=><a key={title} href={target==='dev-sob-demanda'?'./dev-sob-demanda/':'#'+target}>
      <span className="service-icon"><Icon size={26}/></span>
      <h2>{title}</h2><p>{copy}</p>
      <span className="link">{action} <ArrowRight size={17}/></span>
    </a>)}
  </section>
}
function Card({p}:{p:Product}){
  return <article className="card">
    <a className="card-detail" href={href(p)}>
      <div className="photo"><img src={img(p.slug+'.webp')} alt={p.alt} loading="lazy"/>
        <span className="sector"><p.icon size={16}/>{p.category}</span>
      </div>
      <div className="body">
        <div className="card-title"><h3>{p.name}</h3>{p.planned&&<small className="planned">Em desenvolvimento</small>}</div>
        <strong>{p.title}</strong><p>{p.intro}</p>
      </div>
    </a>
    <div className="card-foot">
      {p.slug === 'garageflow'
        ? <a className="link" href="/garageflow/demo/" aria-label="Testar GarageFlow sem cadastro">Testar sem cadastro <ArrowRight size={17}/></a>
        : <a className="link" href={href(p)} aria-label={'Conhecer '+p.name}>Conhecer sistema <ArrowRight size={17}/></a>}
      <a className="quick" title={'Conversar sobre '+p.name} aria-label={'Conversar sobre '+p.name} href={whatsappUrl('Olá, SSI! Gostaria de saber mais sobre o '+p.name+'.')||prefix+'?produto='+p.slug+'#contato'} target={whatsappReady?'_blank':undefined} rel="noreferrer"><MessageCircle size={19}/></a>
    </div>
  </article>
}
function Catalog(){
  const [category,setCategory]=useState(categories.find(c=>c===query.get('setor'))||'Todos');
  const [q,setQ]=useState(query.get('busca')||'');
  const matches=products.filter(p=>(category==='Todos'||category===p.category) &&
    clean(q).split(/\s+/).every(word=>clean([p.name,p.category,p.title,p.intro,p.audience,...p.features.flat()].join(' ')).includes(word)));
  function filter(c:string,s:string){
    setCategory(c);setQ(s);
    const url=new URL(location.href);
    if(c==='Todos') url.searchParams.delete('setor');else url.searchParams.set('setor',c);
    if(!s)url.searchParams.delete('busca');else url.searchParams.set('busca',s);
    history.replaceState(null,'',url);
  }
  return <section className="catalog" id="solucoes"><div className="wrap">
    <div className="catalog-head">
      <h2>Conheça os sistemas</h2>
      <label className="search"><Search size={19}/><input aria-label="Buscar sistemas" placeholder="Buscar sistemas..." value={q} onChange={e=>filter(category,e.target.value)}/>
        {q&&<button type="button" onClick={()=>filter(category,'')} aria-label="Limpar busca"><X size={18}/></button>}
      </label>
    </div>
    <div className="filters" role="group" aria-label="Segmentos">
      {categories.map(c=><button key={c} aria-pressed={category===c} onClick={()=>filter(c,q)}>{c==='Todos'&&<LayoutGrid size={16}/>}{c}</button>)}
    </div>
    <span role="status" className="sr">{matches.length} resultados</span>
    <div className="cards">
      {matches.map(p=><Card key={p.slug} p={p}/>)}
      {!matches.length&&<div className="empty"><h3>Nenhum sistema encontrado</h3><p>Tente outro termo ou conte o que precisa para avaliarmos um projeto sob medida.</p><div className="empty-actions"><button className="link" onClick={()=>filter('Todos','')}>Limpar filtros <X size={16}/></button><a className="link" href="#sob-medida">Pedir projeto sob medida <ArrowRight size={17}/></a></div></div>}
      {matches.length===products.length&&<aside className="advice">
        <SlidersHorizontal size={34}/><h3>Gostou de um sistema, mas falta uma função?</h3>
        <p>Conte qual recurso faria diferença para sua equipe. Podemos avaliar uma adaptação.</p>
        <a className="btn ghost" href="#personalizacao">Pedir personalização <ArrowRight size={18}/></a>
      </aside>}
    </div>
  </div></section>
}
function About(){
  return <section id="sobre" className="block"><div className="wrap split">
    <div><span className="eyebrow">Desenvolvimento sob medida</span>
    <h2>Não encontrou o sistema que precisa?</h2>
    <p>Sua equipe ainda copia pedidos de uma planilha para outra ou precisa cobrar aprovações por mensagem? A Santorini desenvolve software para reunir essas etapas em um só lugar.</p>
    <a className="btn primary" href="#sob-medida">Solicitar um projeto <ArrowRight size={18}/></a></div>
    <div>{[
      [MessagesSquare,'Entendemos sua rotina','Você mostra como a equipe trabalha e em quais etapas perde tempo ou precisa refazer tarefas.'],
      [ClipboardList,'Definimos a primeira versão','Combinamos as funções essenciais e apresentamos uma proposta com etapas, prazos e investimento.'],
      [CircleCheck,'Planejamos a continuidade','Depois da entrega, você pode contratar hospedagem, suporte, manutenção e novas funcionalidades.']
    ].map(([Icon,title,desc])=><div className="step" key={String(title)}><Icon size={24}/><div><h3>{String(title)}</h3><p>{String(desc)}</p></div></div>)}</div>
  </div></section>
}
function FAQ(){
  return <section id="duvidas" className="wrap block split"><h2>Perguntas frequentes</h2>
    <div>{faq.map(([q,a])=><details key={q}><summary>{q}<ChevronDown size={19}/></summary><p>{a}</p></details>)}</div>
  </section>
}
function Detail({p}:{p:Product}){
  const related=products.filter(x=>x!==p).sort((a,b)=>Number(b.category===p.category)-Number(a.category===p.category)).slice(0,3);
  return <>
    <section className="detail"><div className="wrap">
      <a className="back" href={anchor('solucoes')}><ArrowLeft size={17}/>Todos os sistemas</a>
      <div className="split">
        <div><div className="signature"><p.icon size={25}/>{p.name} <small>por SSI</small></div>
        {p.planned&&<span className="planned">Em desenvolvimento</span>}
        <h1>{p.title}</h1><p>{p.intro}</p>
        <div className="actions">
          {p.slug === 'garageflow'
            ? <a className="btn primary" href="/garageflow/demo/"><Play size={17} fill="currentColor"/> Testar sem cadastro</a>
            : <Talk p={p}/>}
          <a className="btn ghost" href={prefix+'?produto='+p.slug+'#contato'}>{p.planned?'Falar sobre o projeto':'Consultar planos'}</a></div></div>
        <img className={p.screenshot?'screen':''} src={img(p.screenshot||p.slug+'.webp')} alt={p.screenshot?'Tela do '+p.name:p.alt}/>
      </div>
    </div></section>
    <section className="wrap block">
      <h2>{p.planned?'Módulos previstos':'O que você pode fazer com o '+p.name}</h2>
      <p className="audience">Para quem {p.planned?'estamos desenvolvendo':'é'} o {p.name}? {p.audience}</p>
      <div className="features">{p.features.map(([name,desc])=><article key={name}><h3>{name}</h3><p>{desc}</p></article>)}</div>
      {p.planned ? <Talk p={p}/> : <div className="adapt">
        <div><h3>Precisa adaptar o {p.name}?</h3><p>Descreva a função que falta na sua rotina. Avaliamos a personalização e apresentamos o orçamento separado da assinatura.</p></div>
        <a className="btn primary" href={prefix+'?produto='+p.slug+'#personalizacao'}>Pedir personalização <ArrowRight size={17}/></a>
      </div>}
    </section>
    <section className="soft block"><div className="wrap"><h2>Conheça também</h2>
      <div className="cards">{related.map(x=><Card p={x} key={x.slug}/>)}</div></div></section>
  </>
}
const requests = {
  'assinatura': {
    title:'Assinatura', question:'O que você quer conhecer no sistema?',
    example:'Quero acompanhar as despesas de cada veículo da minha frota.',
    message:(product:string)=>'Quero conhecer os planos de assinatura'+(product?' do '+product:'')+' e agendar uma demonstração',
  },
  'personalizacao': {
    title:'Personalização', question:'Que mudança você precisa no sistema?',
    example:'Preciso que o gerente aprove orçamentos acima de determinado valor.',
    message:(product:string)=>'Gostaria de um orçamento para personalizar '+(product?'o '+product:'um sistema da Santorini'),
  },
  'sob-medida': {
    title:'Sob medida', question:'Como podemos ajudar sua empresa?',
    example:'Hoje recebemos pedidos por mensagem e controlamos a produção em planilhas. Queremos reunir essas etapas.',
    message:()=> 'Gostaria de solicitar uma proposta de desenvolvimento sob medida',
  },
};
type RequestKind = keyof typeof requests;
const kinds = Object.keys(requests) as RequestKind[];
const currentKind = () => import.meta.env.SSR ? undefined : kinds.find(key => location.hash === '#'+key);
type ContactData = {nome:string; empresa:string; cidade:string; telefone:string; produto:string; necessidade:string};
function Contact() {
  const [form, setForm] = useState<ContactData>({nome:'',empresa:'',cidade:'',telefone:'',produto:requestProduct?.planned && currentKind()==='personalizacao'?'':requestProduct?.name||'',necessidade:''});
  const [kind,setKind] = useState<RequestKind>(currentKind() || 'assinatura');
  const [prepared, setPrepared] = useState('');
  const [status, setStatus] = useState('');
  const update = (key: keyof ContactData, value: string) => {setForm(prev => ({...prev,[key]:value})); setPrepared(''); setStatus('');};
  const changeKind = (next:RequestKind) => {
    setKind(next);
    setPrepared('');
    setStatus('');
    if(next==='personalizacao') setForm(prev=>products.some(p=>p.name===prev.produto && p.planned)?{...prev,produto:''}:prev);
  };
  useEffect(()=>{
    const sync=()=>{ const next=currentKind(); if(next) changeKind(next); };
    window.addEventListener('hashchange',sync);
    return ()=>window.removeEventListener('hashchange',sync);
  },[]);
  const request = requests[kind];
  const custom = kind==='sob-medida';
  const planned = !custom && products.some(p=>p.planned && p.name===form.produto);
  const chosen = !custom && form.produto && form.produto!=='Ainda não sei' ? form.produto : '';
  const intro = 'Olá, Santorini! ' + (planned ? 'Quero saber quando o '+chosen+' estará disponível' :
    request.message(chosen)) + '.';
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.nome.trim() || !form.empresa.trim() || (!custom && !form.produto) || !form.necessidade.trim()) {
      setStatus('Preencha os campos obrigatórios.'); return;
    }
    if (form.telefone.trim() && form.telefone.replace(/\D/g,'').length < 10) {setStatus('Informe um telefone com DDD.');return;}
    setPrepared([intro, '', 'Nome: '+form.nome.trim(), 'Empresa: '+form.empresa.trim(),
      ...(form.cidade.trim()?['Cidade: '+form.cidade.trim()]:[]),
      ...(form.telefone.trim()?['Telefone: '+form.telefone.trim()]:[]),
      'Necessidade: '+form.necessidade.trim()].join('\n'));
    setStatus('');
    requestAnimationFrame(()=>document.querySelector('.prepared')?.scrollIntoView({block:'nearest'}));
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(prepared); setStatus('Mensagem copiada.'); }
    catch {setStatus('Selecione e copie o texto da mensagem abaixo.');}
  };
  return <section id="contato" className="contact block">
    {kinds.map(key=><span key={key} id={key} className="contact-anchor" aria-hidden="true"/>)}
    <div className="wrap contact-grid">
      <div className="contact-copy">
        <span className="eyebrow">Entre em contato</span>
        <h2>De que sua empresa precisa?</h2>
        <p>A Santorini Sistemas de Informação fica em Jacareí, SP. Atendemos remotamente e fazemos visitas agendadas no Vale do Paraíba.</p>
        <div className="contact-channels">
          {whatsappReady && <a href={whatsappUrl(intro)} target="_blank" rel="noreferrer"><span><MessageCircle size={22}/></span><div><strong>WhatsApp comercial</strong><small>Iniciar conversa</small></div><ArrowUpRight size={18}/></a>}
          {emailReady && <a href={emailUrl(intro)}><span><Mail size={22}/></span><div><strong>E-mail</strong><small>{settings.email}</small></div><ArrowUpRight size={18}/></a>}
          <div className="contact-location"><span><MapPin size={22}/></span><div><strong>Jacareí – SP</strong><small>Vale do Paraíba e atendimento remoto</small></div></div>
        </div>
      </div>
      <form className="contact-form" onSubmit={submit}>
        <h3>Solicite uma proposta</h3>
        <fieldset className="choices">
          <legend>Como podemos ajudar?</legend>
          <div>{kinds.map(key=><label key={key}>
            <input className="sr" type="radio" name="atendimento" value={key} checked={kind===key} onChange={()=>{
              changeKind(key);
              history.replaceState(null,'','#'+key);
            }}/>
            <span>{requests[key].title}</span>
          </label>)}</div>
        </fieldset>
        <div className="form-grid">
          <label>Nome<input name="nome" autoComplete="name" required maxLength={100} value={form.nome} onChange={e=>update('nome',e.target.value)} placeholder="Seu nome"/></label>
          <label>Empresa<input name="empresa" autoComplete="organization" required maxLength={120} value={form.empresa} onChange={e=>update('empresa',e.target.value)} placeholder="Nome da empresa"/></label>
          <label>Cidade (opcional)<input name="cidade" autoComplete="address-level2" maxLength={90} value={form.cidade} onChange={e=>update('cidade',e.target.value)} placeholder="Cidade – UF"/></label>
          <label>Telefone (opcional)<input name="telefone" type="tel" inputMode="tel" autoComplete="tel" maxLength={25} value={form.telefone} onChange={e=>update('telefone',e.target.value)} placeholder="(12) 99999-9999"/></label>
          {!custom && <label className="field-full">Sistema de interesse
            <select name="produto" required value={form.produto} onChange={e=>update('produto',e.target.value)}>
              <option value="" disabled>Selecione um sistema</option>
              {products.filter(p=>!p.planned || kind==='assinatura').map(p=><option key={p.slug} value={p.name}>{p.name}{p.planned?' (em desenvolvimento)':''}</option>)}
              <option>Ainda não sei</option>
            </select>
          </label>}
          <label className="field-full">{planned?'O que você espera deste projeto?':request.question}<textarea name="necessidade" rows={4} required maxLength={1200} value={form.necessidade} onChange={e=>update('necessidade',e.target.value)} placeholder={planned?'Conte quais etapas da obra você precisa acompanhar.':request.example}/></label>
        </div>
        <p className="privacy-note">Evite dados de clientes ou pacientes. Você poderá revisar a mensagem antes de confirmar o envio. O site não armazena suas respostas.</p>
        <button type="submit" className="btn primary submit-button">Preparar mensagem <ArrowRight size={18}/></button>
        {status && <p className="form-status" role="status">{status}</p>}
        {prepared && <div className="prepared" role="region" aria-label="Mensagem preparada">
          <h4><CheckCircle2 size={18}/> Mensagem pronta</h4>
          <p>{whatsappReady || emailReady ? 'Escolha o canal e confirme o envio nele.' : 'O canal comercial ainda não foi configurado. Copie o texto para enviar depois.'}</p>
          <textarea aria-label="Mensagem preparada" readOnly rows={6} value={prepared}/>
          <div className="prepared-actions">
            {whatsappReady && <a className="btn primary whatsapp-button" href={whatsappUrl(prepared)} target="_blank" rel="noreferrer"><MessageCircle size={18}/> Abrir WhatsApp</a>}
            {emailReady && <a className="btn primary button-dark" href={emailUrl(prepared)}><Mail size={18}/> Abrir e-mail</a>}
            <button type="button" className="btn primary button-secondary" onClick={copy}><Clipboard size={16}/> Copiar mensagem</button>
          </div>
        </div>}
      </form>
    </div>
  </section>;
}

function Footer(){
  return <footer><div className="wrap">
    <Brand/><a href={anchor('sites')}>Sites</a><a href={prefix+'dev-sob-demanda/'}>Dev sob demanda</a><a href={anchor('servicos')}>Serviços</a><a href={anchor('solucoes')}>Sistemas</a><a href={anchor('sobre')}>Sob medida</a><a href={anchor('duvidas')}>Dúvidas</a><a href={anchor('contato')}>Contato</a>
    <small suppressHydrationWarning>© {new Date().getFullYear()} Santorini Sistemas de Informação</small>
  </div></footer>
}

export default function App(){
  useEffect(()=>{
    if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'});
  },[]);
  return <><a href="#principal" className="skip">Pular para o conteúdo</a><Header/>
    <main id="principal">{devPage?<DevPage/>:current?<Detail p={current}/>:<><Hero/><Sites/><Services/><Catalog/><About/><FAQ/><Contact/></>}</main>
    <Footer/></>
}
if (root) {
  const app = <React.StrictMode><App/></React.StrictMode>;
  // Busca, filtros e solicitações diretas podem mudar a primeira tela do visitante.
  const customView = currentKind() || ['busca', 'setor', 'produto'].some(param => query.has(param));
  if (root.hasChildNodes() && !customView) hydrateRoot(root, app);
  else createRoot(root).render(app);
}
