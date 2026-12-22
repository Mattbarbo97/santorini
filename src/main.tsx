import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowRight, ArrowUpRight, ArrowDown, ArrowLeft, ChevronDown, Search, X, Menu, MessageCircle, CheckCircle2, Mail, MapPin, Clipboard, LayoutGrid, MessagesSquare, MonitorPlay, CircleCheck } from 'lucide-react';
import { products, type Product } from './products';
import { whatsappReady, emailReady, whatsappUrl, emailUrl, settings } from './config';
import './style.css';

const root = document.getElementById('root')!;
const current = products.find(p => p.slug === root.dataset.page);
const prefix = current ? '../' : './';
const anchor = (target: string) => (current ? '../' : '') + '#' + target;
const img = (name: string) => prefix + 'images/' + name;
const href = (p: Product) => prefix + p.slug + '/';
const query = new URLSearchParams(location.search);
const selected = query.get('produto');
const requestProduct = products.find(p => p.slug === selected || p.slug === selected + 'flow');
const categories = ['Todos', ...new Set(products.map(p => p.category))];
const clean = (str: string) => str.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const faq = [
  ['Como escolher o sistema certo?', 'Filtre os sistemas pelo seu segmento ou busque uma necessidade, como estoque ou agendamentos. Se ainda tiver dúvidas, conte como sua empresa trabalha pelo WhatsApp.'],
  ['Posso ver o sistema antes de contratar?', 'Sim. Escolha um sistema e clique em “Solicitar demonstração” para combinar uma apresentação com a SSI. Para projetos em desenvolvimento, você pode consultar a disponibilidade.'],
  ['Quanto custa a contratação?', 'As condições variam de acordo com o sistema e as necessidades da empresa. Fale com a SSI para consultar valores, implantação e suporte.'],
  ['A Santorini atende fora de Jacareí?', 'Sim. Fazemos apresentações remotas e podemos combinar visitas presenciais em Jacareí e no Vale do Paraíba.']
];

function Brand(){
  return <a className="brand" href={prefix} aria-label="Santorini Sistemas de Informação — início">
    <span className="symbol"><img src={img('ssi-escuro.webp')} alt="SSI"/></span>
    <span>Santorini<small>Sistemas de Informação</small></span>
  </a>
}
function Talk({p, label, style='primary', icon=false}: {p?:Product;label?:string;style?:string;icon?:boolean}){
  const msg = p?.planned ? 'Olá, Santorini! Gostaria de saber quando o '+p.name+' estará disponível.' :
    p ? 'Olá, Santorini! Gostaria de agendar uma demonstração do '+p.name+' e conhecer as condições de contratação.' :
    label?.includes('WhatsApp') ? 'Olá, Santorini! Preciso de ajuda para escolher um sistema para a minha empresa.' :
    'Olá, Santorini! Gostaria de agendar uma demonstração dos sistemas de gestão.';
  const fallback = p ? prefix+'?produto='+p.slug+'#contato' : anchor('contato');
  return <a className={'btn '+style} href={whatsappUrl(msg)||fallback} target={whatsappReady?'_blank':undefined} rel="noreferrer">
    {icon && <MessageCircle size={18}/>}
    {style==='nav-cta' ? <><span className="full-label">{p?.planned?'Consultar disponibilidade':'Solicitar demonstração'}</span><span className="short-label">{p?.planned?'Consultar':'Demonstração'}</span></> : label || (p?.planned ? 'Consultar disponibilidade' : 'Solicitar demonstração')}
    {!icon && <ArrowUpRight size={18}/>}
  </a>
}
function Header(){
  const [open,setOpen] = useState(false);
  const [active,setActive] = useState(current?'solucoes':'inicio');
  const links = [['inicio','Início'],['solucoes','Sistemas'],['sobre','Sobre a SSI'],['duvidas','Dúvidas'],['contato','Contato']];
  useEffect(()=>{
    const scroll = () => {
      if (current) return;
      const visible = ['contato','duvidas','sobre','solucoes'].find(id=>(document.getElementById(id)?.getBoundingClientRect().top??999)<155);
      setActive(visible||'inicio');
    };
    const close=(e:KeyboardEvent)=>{if(e.key==='Escape') setOpen(false)};
    scroll();window.addEventListener('scroll',scroll);window.addEventListener('keydown',close);
    return ()=>{window.removeEventListener('scroll',scroll);window.removeEventListener('keydown',close)}
  },[]);
  return <header><div className="wrap bar">
    <Brand/>
    <nav id="menu" className={open?'open':''} aria-label="Principal">
      {links.map(([id,label])=><a key={id} href={anchor(id)} aria-current={active===id?'location':undefined} onClick={()=>setOpen(false)}>{label}</a>)}
    </nav>
    <Talk p={current} style="nav-cta"/>
    <button className="menu-toggle" aria-expanded={open} aria-controls="menu" aria-label={open?'Fechar menu':'Abrir menu'} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
  </div></header>
}
function Hero(){
  return <section className="hero" id="inicio"><div className="wrap hero-inner">
    <img className="hero-image" src={img('ssi-stack.webp')} alt="" fetchPriority="high"/>
    <div className="hero-text">
      <h1>Sistemas de gestão<br/><span>para o seu negócio.</span></h1>
      <p>Encontre o software da Santorini para organizar as tarefas, as vendas e a operação da sua empresa.</p>
      <div className="actions">
        <a className="btn primary" href="#solucoes">Explorar sistemas <ArrowDown size={18}/></a>
        <Talk label={whatsappReady?'Falar no WhatsApp':'Falar com a SSI'} style="ghost" icon/>
      </div>
    </div>
  </div></section>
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
      <a className="link" href={href(p)} aria-label={'Conhecer '+p.name}>Conhecer sistema <ArrowRight size={17}/></a>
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
  return <section className="catalog wrap" id="solucoes">
    <div className="catalog-head">
      <h2>Nossos sistemas</h2>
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
      {!matches.length&&<div className="empty"><h3>Nenhum sistema encontrado</h3><p>Experimente outro termo ou consulte todos os segmentos.</p><button className="link" onClick={()=>filter('Todos','')}>Limpar filtros <X size={16}/></button></div>}
      {matches.length===products.length&&<aside className="advice">
        <MessagesSquare size={34}/><h3>Qual é o melhor sistema para sua empresa?</h3>
        <p>Conte o que precisa organizar. A gente ajuda a escolher.</p>
        <Talk label={whatsappReady?'Falar no WhatsApp':'Falar com a SSI'} style="ghost" icon/>
      </aside>}
    </div>
  </section>
}
function About(){
  return <section id="sobre" className="soft block"><div className="wrap split">
    <div><span className="eyebrow">Sobre a SSI</span>
    <h2>Tecnologia que organiza, simplifica e impulsiona.</h2>
    <p>A Santorini Sistemas de Informação desenvolve softwares de gestão em Jacareí, SP. Atendemos empresas remotamente e fazemos visitas no Vale do Paraíba mediante agendamento.</p></div>
    <div>{[
      [MessagesSquare,'Conte como sua empresa trabalha','Quais informações sua equipe tem dificuldade de acompanhar?'],
      [MonitorPlay,'Conheça o sistema','Na demonstração, veja como as funções do sistema se aplicam à sua rotina.'],
      [CircleCheck,'Avalie a proposta','Converse com a SSI sobre valores, implantação e suporte antes de decidir.']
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
        <div className="actions"><Talk p={p}/><a className="btn ghost" href={prefix+'?produto='+p.slug+'#contato'}>Fale com a SSI</a></div></div>
        <img className={p.screenshot?'screen':''} src={img(p.screenshot||p.slug+'.webp')} alt={p.screenshot?'Tela do '+p.name:p.alt}/>
      </div>
    </div></section>
    <section className="wrap block">
      <h2>{p.planned?'Módulos previstos':'O que você pode fazer com o '+p.name}</h2>
      <p className="audience">Para quem {p.planned?'estamos desenvolvendo':'é'} o {p.name}? {p.audience}</p>
      <div className="features">{p.features.map(([name,desc])=><article key={name}><h3>{name}</h3><p>{desc}</p></article>)}</div>
      <Talk p={p} icon label={whatsappReady?'Falar no WhatsApp':'Falar com a SSI'}/>
    </section>
    <section className="soft block"><div className="wrap"><h2>Conheça também</h2>
      <div className="cards">{related.map(x=><Card p={x} key={x.slug}/>)}</div></div></section>
  </>
}
type ContactData = {nome:string; empresa:string; cidade:string; telefone:string; produto:string; necessidade:string};
function Contact() {

  const [form, setForm] = useState<ContactData>({nome:'',empresa:'',cidade:'',telefone:'',produto:requestProduct?.name||'',necessidade:''});
  const [prepared, setPrepared] = useState('');
  const [status, setStatus] = useState('');
  const update = (key: keyof ContactData, value: string) => {setForm(prev => ({...prev,[key]:value})); setPrepared(''); setStatus('');};
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.nome.trim() || !form.empresa.trim() || !form.cidade.trim() || !form.telefone.trim() || !form.produto || !form.necessidade.trim()) {
      setStatus('Preencha todos os campos com informações válidas.'); return;
    }
    if (form.telefone.replace(/\D/g,'').length < 10) {setStatus('Informe um telefone com DDD.');return;}
    setPrepared('Olá, SSI! Gostaria de conhecer suas soluções.\n\nNome: ' + form.nome.trim() + '\nEmpresa: ' + form.empresa.trim() + '\nCidade: ' + form.cidade.trim() + '\nTelefone: ' + form.telefone.trim() + '\nInteresse: ' + form.produto + '\nNecessidade: ' + form.necessidade.trim());
    setStatus('');
    requestAnimationFrame(()=>document.querySelector('.prepared')?.scrollIntoView({block:'nearest'}));
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(prepared); setStatus('Mensagem copiada.'); }
    catch {setStatus('Selecione e copie o texto da mensagem abaixo.');}
  };
  return <section id="contato" className="contact block">
    <div className="wrap contact-grid">
      <div className="contact-copy">
        <span className="eyebrow">Entre em contato</span>
        <h2>Vamos conversar sobre sua empresa?</h2>
        <p>Peça uma demonstração ou consulte as condições comerciais. {whatsappReady?'Se preferir, fale direto pelo WhatsApp.':''}</p>
        <div className="contact-channels">
          {whatsappReady && <a href={whatsappUrl('Olá, SSI! Gostaria de saber mais sobre suas soluções.')} target="_blank" rel="noreferrer"><span><MessageCircle size={22}/></span><div><strong>WhatsApp comercial</strong><small>Iniciar conversa</small></div><ArrowUpRight size={18}/></a>}
          {emailReady && <a href={emailUrl('Olá, SSI! Gostaria de conhecer as soluções.')}><span><Mail size={22}/></span><div><strong>E-mail</strong><small>{settings.email}</small></div><ArrowUpRight size={18}/></a>}
          <div className="contact-location"><span><MapPin size={22}/></span><div><strong>Jacareí – SP</strong><small>Vale do Paraíba e atendimento remoto</small></div></div>
        </div>
      </div>
      <form className="contact-form" onSubmit={submit}>
        <h3>Fale sobre seu projeto</h3>
        <p>Preencha os dados comerciais, sem incluir informações de pacientes ou clientes.</p>
        <div className="form-grid">
          <label>Nome<input name="nome" autoComplete="name" required maxLength={100} value={form.nome} onChange={e=>update('nome',e.target.value)} placeholder="Seu nome"/></label>
          <label>Empresa<input name="empresa" autoComplete="organization" required maxLength={120} value={form.empresa} onChange={e=>update('empresa',e.target.value)} placeholder="Nome da empresa"/></label>
          <label>Cidade<input name="cidade" autoComplete="address-level2" required maxLength={90} value={form.cidade} onChange={e=>update('cidade',e.target.value)} placeholder="Cidade – UF"/></label>
          <label>Telefone / WhatsApp<input name="telefone" type="tel" inputMode="tel" autoComplete="tel" required maxLength={25} value={form.telefone} onChange={e=>update('telefone',e.target.value)} placeholder="(12) 99999-9999"/></label>
          <label className="field-full">Produto de interesse<select name="produto" required value={form.produto} onChange={e=>update('produto',e.target.value)}><option value="" disabled>Selecione uma solução</option>{products.map(p=><option key={p.slug}>{p.name}</option>)}<option>Ainda não sei</option></select></label>
          <label className="field-full">O que você precisa organizar?<textarea name="necessidade" rows={4} required maxLength={1200} value={form.necessidade} onChange={e=>update('necessidade',e.target.value)} placeholder="Conte um pouco sobre sua operação..."/></label>
        </div>
        <p className="privacy-note">Os dados são utilizados apenas para montar a mensagem no seu navegador. O conteúdo será enviado somente quando você finalizar o contato no canal escolhido.</p>
        <button type="submit" className="btn primary submit-button">Preparar mensagem <ArrowRight size={18}/></button>
        {status && <p className="form-status" role="status">{status}</p>}
        {prepared && <div className="prepared" role="region" aria-label="Mensagem preparada">
          <h4><CheckCircle2 size={18}/> Mensagem pronta</h4>
          <p>{whatsappReady || emailReady ? 'Escolha o canal e confirme o envio nele.' : 'O canal comercial ainda não foi configurado. Você pode copiar a mensagem; ela não foi enviada.'}</p>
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
    <Brand/><a href={anchor('solucoes')}>Sistemas</a><a href={anchor('sobre')}>Sobre a SSI</a><a href={anchor('contato')}>Contato</a>
    <small>© {new Date().getFullYear()} Santorini Sistemas de Informação</small>
  </div></footer>
}

function App(){
  useEffect(()=>{
    if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'});
  },[]);
  return <><a href="#principal" className="skip">Pular para o conteúdo</a><Header/>
    <main id="principal">{current?<Detail p={current}/>:<><Hero/><Catalog/><About/><FAQ/><Contact/></>}</main>
    <Footer/></>
}
createRoot(root).render(<React.StrictMode><App/></React.StrictMode>);
