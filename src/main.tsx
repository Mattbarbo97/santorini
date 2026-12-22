import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowRight, ArrowUpRight, CheckCircle2, ChevronDown, Clipboard, Globe2, MapPin, Menu, MessageCircle, Mail, X, Truck, Wrench, Laptop2, Handshake, Building2 } from 'lucide-react';
import { products, type Page, type ProductKey } from './products';
import { settings, whatsappReady, emailReady, whatsappUrl, emailUrl } from './config';
import './style.css';

const root = document.getElementById('root')!;
const page = root.dataset.page as Page;
const home = page === 'home';
const prefix = home ? './' : '../';
const img = (name: string) => prefix + 'images/' + name;
const anchor = (id: string) => home ? '#' + id : prefix + '#' + id;
const productHref = (key: ProductKey) => prefix + products[key].slug + '/';
const contactHref = (key?: ProductKey) => key ? prefix + '?produto=' + key + '#contato' : anchor('contato');
const demoHref = (key?: ProductKey) => whatsappUrl('Olá, SSI! Gostaria de agendar uma demonstração' + (key ? ' do ' + products[key].name : ' das soluções') + '.') || contactHref(key);
const external = (url: string) => url.startsWith('https://');

function Brand() {
  return <a className="brand" href={prefix} aria-label="Santorini Sistemas de Informação — início">
    <picture className="brand-mark"><img src={img("ssi-claro.webp")} alt="SSI"/><img className="brand-dark" src={img("ssi-escuro.webp")} alt=""/></picture>
    <span className="brand-name">Santorini<span>Sistemas de Informação</span></span>
  </a>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  return <header className="header">
    <div className="container header-inner">
      <Brand/>
      <button className="mobile-trigger" aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
      <nav id="main-nav" className={'nav ' + (open ? 'nav-open' : '')} aria-label="Navegação principal">
        <a href={prefix} aria-current={home ? 'page' : undefined} onClick={() => setOpen(false)}>Início</a>
        <div className="nav-dropdown" onKeyDown={e => {if(e.key === 'Escape') setSolutionsOpen(false);}}>
          <button className="dropdown-trigger" type="button" aria-expanded={solutionsOpen} onClick={() => setSolutionsOpen(!solutionsOpen)}>Soluções <ChevronDown size={15}/></button>
          {solutionsOpen && <div className="dropdown-menu">
            <a href={anchor('solucoes')} onClick={() => {setSolutionsOpen(false); setOpen(false);}}>Todas as soluções</a>
            <a aria-current={page === 'cargo' ? 'page' : undefined} href={productHref('cargo')}><Truck size={17}/> CargoFlow</a>
            <a aria-current={page === 'garage' ? 'page' : undefined} href={productHref('garage')}><Wrench size={17}/> GarageFlow</a>
          </div>}
        </div>
        <a href={anchor('sobre')} onClick={() => setOpen(false)}>Sobre a SSI</a>
        <a href={anchor('contato')} onClick={() => setOpen(false)}>Contato</a>
      </nav>
      <a className="button button-small header-cta" href={demoHref(home ? undefined : page)} target={external(demoHref(home ? undefined : page)) ? '_blank' : undefined} rel="noreferrer">Solicite uma demonstração <ArrowUpRight size={16}/></a>
    </div>
  </header>;
}
function DemoButton({product, className = 'button', children}: {product?: ProductKey; className?: string; children?: React.ReactNode}) {
  const url = demoHref(product);
  return <a className={className} href={url} target={external(url) ? '_blank' : undefined} rel="noreferrer">{children || 'Solicite uma demonstração'} <ArrowRight size={18}/></a>;
}
function Hero() {
  return <section className="hero">
    <div className="container hero-grid">
      <div className="hero-copy">
        <div className="location-line"><span className="location-dot"/><span>Desenvolvimento de sistemas • Jacareí, SP</span></div>
        <h1>Tecnologia que<br className="desktop-break"/> organiza, simplifica<br className="desktop-break"/> e <span className="gradient-text">impulsiona.</span></h1>
        <p>A Santorini Sistemas de Informação desenvolve e comercializa softwares de gestão empresarial. Conheça CargoFlow e GarageFlow, soluções pensadas para organizar e acompanhar a operação do seu negócio.</p>
        <div className="hero-actions">
          <a className="button" href="#solucoes">Conheça nossas soluções <ArrowRight size={18}/></a>
          <DemoButton className="button button-outline-light"/>
        </div>
        <div className="hero-support"><Laptop2 size={18}/> Atendimento remoto <span/> <MapPin size={18}/> Vale do Paraíba</div>
      </div>
      <div className="hero-brand-panel">
        <div className="brand-art"><img src={img('ssi-institucional.webp')} alt="SSI — Santorini Sistemas de Informação" fetchPriority="high"/></div>
        <div className="software-links">
          {(Object.keys(products) as ProductKey[]).map(key => {
            const p = products[key]; const Icon = p.icon;
            return <a key={key} className={'software-link ' + key} href={productHref(key)}><span className="software-icon"><Icon size={23}/></span><div><strong>{p.name}</strong><small>{p.label}</small></div><ArrowUpRight size={19}/></a>;
          })}
        </div>
      </div>
    </div>
  </section>;
}

function Solutions() {
  return <section id="solucoes" className="section solutions">
    <div className="container">
      <div className="section-heading">
        <div><span className="eyebrow">Nossas soluções</span><h2>Conheça os nossos sistemas.</h2></div>
        <p>Dois softwares, uma empresa de tecnologia. Escolha a solução mais adequada à sua operação.</p>
      </div>
      <div className="product-grid">
      {(Object.keys(products) as ProductKey[]).map(key => {
        const p = products[key]; const Icon = p.icon;
        return <article className={'product-card ' + key} key={key}>
          <div className="product-top"><span className="product-icon"><Icon size={29} strokeWidth={1.9}/></span><span className="product-category">{p.label}</span></div>
          <div className="product-name">{p.name}<small>por SSI</small></div>
          <h3>{p.tagline}</h3>
          <p>{p.description}</p>
          <div className="card-actions"><a className="button button-dark" href={productHref(key)}>Conhecer {p.name} <ArrowRight size={17}/></a><DemoButton product={key} className="text-link">Solicitar demonstração</DemoButton></div>
        </article>;
      })}
      </div>
    </div>
  </section>;
}

function About() {
  const values = [
    {icon: Building2, title:'Pensado para empresas', desc:'Soluções de software voltadas às necessidades práticas de cada operação.'},
    {icon: Globe2, title:'Atendimento remoto', desc:'Apresentações e suporte podem ser realizados à distância.'},
    {icon: Handshake, title:'Proximidade no atendimento', desc:'Visitas presenciais na região, mediante necessidade e agendamento.'},
  ];
  return <section id="sobre" className="about section">
    <div className="container about-grid">
      <div className="about-copy">
        <span className="eyebrow">Sobre a SSI</span><h2>Tecnologia mais próxima<br className="desktop-break"/> do seu negócio.</h2>
        <p>Somos uma empresa de tecnologia focada no desenvolvimento de soluções de software para negócios. Projetamos soluções para necessidades reais de gestão. Nossa proposta é aproximar a tecnologia das necessidades reais das empresas, com ferramentas práticas para organizar processos, acompanhar operações e apoiar a tomada de decisões.</p>
        <a className="text-link" href="#contato">Fale com a SSI <ArrowRight size={18}/></a>
      </div>
      <div className="value-list">
        {values.map(({icon: Icon, title, desc}) => <div className="value" key={title}><span className="value-icon"><Icon size={22}/></span><div><h3>{title}</h3><p>{desc}</p></div></div>)}
      </div>
    </div>
  </section>;
}

const faqs = [
  ['Como posso conhecer os sistemas?', 'Entre em contato para agendar uma demonstração. Vamos entender sua operação e apresentar a solução mais adequada.'],
  ['O atendimento é remoto?', 'Sim. A SSI pode realizar apresentações e atendimentos remotamente e, quando necessário e combinado, visitas presenciais.'],
  ['A SSI atende Jacareí e região?', 'Nossa base comercial é Jacareí – SP, com atendimento remoto e possibilidade de atendimento presencial no Vale do Paraíba, mediante agendamento.'],
  ['Como contratar?', 'Entre em contato para conhecer a solução, confirmar a aderência à sua operação e consultar as condições comerciais.'],
];
function FAQ() {
  return <section className="section faq"><div className="container faq-grid">
      <div><span className="eyebrow">Dúvidas frequentes</span><h2>Vamos esclarecer?</h2><p>Saiba mais sobre o atendimento e como conhecer nossas soluções.</p></div>
      <div className="faq-list">{faqs.map(([q,a]) => <details key={q}><summary>{q}<ChevronDown size={20}/></summary><p>{a}</p></details>)}</div>
  </div></section>;
}

type ContactData = {nome:string; empresa:string; cidade:string; telefone:string; produto:string; necessidade:string};
function Contact() {
  const fromQuery = new URLSearchParams(window.location.search).get('produto');
  const [form, setForm] = useState<ContactData>({nome:'',empresa:'',cidade:'',telefone:'',produto:fromQuery === 'cargo' ? 'CargoFlow' : fromQuery === 'garage' ? 'GarageFlow' : '',necessidade:''});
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
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(prepared); setStatus('Mensagem copiada.'); }
    catch {setStatus('Selecione e copie o texto da mensagem abaixo.');}
  };
  return <section id="contato" className="contact section">
    <div className="container contact-grid">
      <div className="contact-copy">
        <span className="eyebrow">Entre em contato</span>
        <h2>Vamos conversar sobre sua empresa?</h2>
        <p>Conte um pouco sobre sua operação e o que você precisa organizar. Vamos entender suas necessidades e apresentar a solução mais adequada.</p>
        <div className="contact-channels">
          {whatsappReady && <a href={whatsappUrl('Olá, SSI! Gostaria de saber mais sobre suas soluções.')} target="_blank" rel="noreferrer"><span><MessageCircle size={22}/></span><div><strong>WhatsApp comercial</strong><small>Iniciar conversa</small></div><ArrowUpRight size={18}/></a>}
          {emailReady && <a href={emailUrl('Olá, SSI! Gostaria de conhecer as soluções.')}><span><Mail size={22}/></span><div><strong>E-mail</strong><small>{settings.email}</small></div><ArrowUpRight size={18}/></a>}
          <div className="contact-location"><span><MapPin size={22}/></span><div><strong>Jacareí – SP</strong><small>Vale do Paraíba e atendimento remoto</small></div></div>
        </div>
      </div>
      <form className="contact-form" onSubmit={submit}>
        <h3>Solicite uma demonstração</h3>
        <p>Preencha os dados para preparar sua mensagem.</p>
        <div className="form-grid">
          <label>Nome<input name="nome" autoComplete="name" required maxLength={100} value={form.nome} onChange={e=>update('nome',e.target.value)} placeholder="Seu nome"/></label>
          <label>Empresa<input name="empresa" autoComplete="organization" required maxLength={120} value={form.empresa} onChange={e=>update('empresa',e.target.value)} placeholder="Nome da empresa"/></label>
          <label>Cidade<input name="cidade" autoComplete="address-level2" required maxLength={90} value={form.cidade} onChange={e=>update('cidade',e.target.value)} placeholder="Cidade – UF"/></label>
          <label>Telefone / WhatsApp<input name="telefone" type="tel" inputMode="tel" autoComplete="tel" required maxLength={25} value={form.telefone} onChange={e=>update('telefone',e.target.value)} placeholder="(12) 99999-9999"/></label>
          <label className="field-full">Produto de interesse<select name="produto" required value={form.produto} onChange={e=>update('produto',e.target.value)}><option value="" disabled>Selecione uma solução</option><option>CargoFlow</option><option>GarageFlow</option><option>Ainda não sei</option></select></label>
          <label className="field-full">O que você precisa organizar?<textarea name="necessidade" rows={4} required maxLength={1200} value={form.necessidade} onChange={e=>update('necessidade',e.target.value)} placeholder="Conte um pouco sobre sua operação..."/></label>
        </div>
        <p className="privacy-note">Os dados são utilizados apenas para montar a mensagem no seu navegador. O conteúdo será enviado somente quando você finalizar o contato no canal escolhido.</p>
        <button type="submit" className="button submit-button">Preparar mensagem <ArrowRight size={18}/></button>
        {status && <p className="form-status" role="status">{status}</p>}
        {prepared && <div className="prepared" role="region" aria-label="Mensagem preparada">
          <h4><CheckCircle2 size={18}/> Mensagem pronta</h4>
          <p>{whatsappReady || emailReady ? 'Escolha o canal e confirme o envio nele.' : 'O canal comercial ainda não foi configurado. Você pode copiar a mensagem; ela não foi enviada.'}</p>
          <textarea aria-label="Mensagem preparada" readOnly rows={6} value={prepared}/>
          <div className="prepared-actions">
            {whatsappReady && <a className="button whatsapp-button" href={whatsappUrl(prepared)} target="_blank" rel="noreferrer"><MessageCircle size={18}/> Abrir WhatsApp</a>}
            {emailReady && <a className="button button-dark" href={emailUrl(prepared)}><Mail size={18}/> Abrir e-mail</a>}
            <button type="button" className="button button-secondary" onClick={copy}><Clipboard size={16}/> Copiar mensagem</button>
          </div>
        </div>}
      </form>
    </div>
  </section>;
}

function ProductPage({product}: {product: ProductKey}) {
  const p = products[product]; const Icon = p.icon;
  return <>
    <section className={'product-hero ' + product}>
      <div className="container">
        <div className="breadcrumbs"><a href={prefix}>Início</a><span>/</span><a href={anchor('solucoes')}>Soluções</a><span>/</span><span>{p.name}</span></div>
        <div className="product-hero-grid">
          <div><div className="product-signature"><span className="product-icon"><Icon size={25}/></span><strong>{p.name}</strong><span>por SSI</span></div>
            <h1>{p.tagline}</h1>
            <p>{p.description}</p>
            <div className="hero-actions"><DemoButton product={product}/><a className="button button-outline-light" href={contactHref(product)}>Fale com a SSI <ArrowRight size={17}/></a></div>
          </div>
          {p.screenshot ? <div className="detail-image screenshot"><img src={img(p.screenshot)} alt={p.imageAlt}/></div> : <div className={'software-visual ' + product}>
            <div className="software-visual-brand"><img src={img('ssi-escuro.webp')} alt="SSI"/> Santorini Sistemas de Informação</div>
            <div className="software-visual-content"><span className="software-visual-icon"><Icon size={48} strokeWidth={1.65}/></span><h2>{p.name}</h2><p>{p.label}</p><span className="software-by">por SSI</span></div>
          </div>}
        </div>
      </div>
    </section>
    <section className="section">
      <div className="container">
        <div className="section-heading"><div><span className="eyebrow">Para quem é</span><h2>Uma solução para o seu segmento.</h2></div><p>{p.benefit}</p></div>
        <div className="feature-grid">{p.audiences.map(({icon: AudienceIcon, name, text}) => <article key={name} className="feature"><span className="value-icon"><AudienceIcon size={25}/></span><h3>{name}</h3><p>{text}</p></article>)}</div>
      </div>
    </section>
    <section className="section about">
      <div className="container about-grid">
        <div><span className="eyebrow">Entenda a proposta</span><h2>O que podemos conversar na demonstração?</h2><p>Vamos conhecer sua rotina, avaliar a aderência do {p.name} às necessidades da empresa e apresentar os recursos disponíveis e as condições comerciais.</p><DemoButton product={product}/></div>
        <div className="value-list">{p.needs.map(({icon: NeedIcon, name, text}) => <div className="value" key={name}><span className="value-icon"><NeedIcon size={23}/></span><div><h3>{name}</h3><p>{text}</p></div></div>)}</div>
      </div>
    </section>
    <FAQ/>
    <section className="section product-final"><div className="container product-final-inner"><div><h2>Conheça o {p.name} na prática.</h2><p>Solicite uma demonstração e tire suas dúvidas com a SSI.</p></div><DemoButton product={product}/></div></section>
  </>;
}
function Footer() {
  return <footer className="footer"><div className="container footer-top">
    <div><Brand/><p>Tecnologia que organiza,<br/>simplifica e impulsiona.</p></div>
    <div><h3>Soluções</h3><a href={productHref('cargo')}>CargoFlow</a><a href={productHref('garage')}>GarageFlow</a></div>
    <div><h3>SSI</h3><a href={anchor('sobre')}>Sobre a SSI</a><a href={anchor('contato')}>Contato</a><span>Jacareí – SP</span></div>
    <div><h3>Vamos conversar?</h3><a className="footer-contact" href={demoHref(home ? undefined : page)} target={external(demoHref(home ? undefined : page)) ? '_blank' : undefined} rel="noreferrer">Solicite uma demonstração <ArrowUpRight size={16}/></a>{emailReady && <a href={emailUrl('Olá, SSI!')}>{settings.email}</a>}</div>
  </div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Santorini Sistemas de Informação.</span><span>Jacareí, São Paulo • Brasil</span></div></footer>;
}

function App() {return <><a className="skip-link" href="#main-content">Pular para o conteúdo</a><Header/><main id="main-content">{home ? <><Hero/><Solutions/><About/><FAQ/><Contact/></> : <ProductPage product={page}/>}</main><Footer/></>;}
createRoot(root).render(<React.StrictMode><App/></React.StrictMode>);
