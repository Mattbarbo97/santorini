import { useEffect, useState } from 'react';
import { ArrowUpRight, ArrowRight, MessageCircle, Monitor, PanelsTopLeft } from 'lucide-react';
import { whatsappUrl } from './config';

const demos=[
  ['barbearia','corte','Barbearia','Brasa','Escolha um serviço e simule um horário.'],
  ['advocacia','equipe','Escritório de advocacia','Prado & Lins','Conheça os sócios e as áreas de atuação.'],
  ['demo','funcional','Academia','Pulso','Explore os planos e simule uma aula.']
];
const sectors=[
  ['Barbearias e salões','Mostre cortes, tratamentos, profissionais e preços. Receba pedidos de horário no WhatsApp.','Organize a agenda por profissional, as comissões e o estoque de produtos.'],
  ['Escritórios','Apresente a equipe, as áreas de atuação e os canais de atendimento do escritório.','Acompanhe tarefas, prazos e atendimentos em um painel para sua equipe.'],
  ['Oficinas mecânicas','Divulgue especialidades, fotos da oficina, localização e um botão para pedir orçamento.','Use o GarageFlow para organizar veículos, ordens de serviço, peças e cobranças.'],
  ['Outros negócios','Apresente seu trabalho, suas fotos e seus canais de contato em uma página com a identidade da marca.','Conte como sua equipe trabalha para avaliarmos um sistema pronto ou um projeto sob medida.']
];

const links=['beleza','escritorios','oficinas','outros'];
export function Sites(){
  const [sector,setSector]=useState(0);
  useEffect(()=>{
    const input=new URLSearchParams(window.location.search).get('segmento');
    const current=links.indexOf(input??'');
    if(current>=0) setSector(current);
  },[]);
  function choose(i:number){
    setSector(i);
    const url=new URL(window.location.href);
    url.searchParams.set('segmento', links[i]);
    url.hash='negocio';
    window.history.replaceState(window.history.state,'',url);
  }
  const [name,site,internal]=sectors[sector];
  function ask(product:string){
    return whatsappUrl('Olá, Santorini! Tenho interesse em '+product+'. Segmento escolhido no site — '+name+'. Podemos conversar sobre o orçamento?')||'#sob-medida';
  }
  return <section id="sites" className="showroom">
    <div className="wrap">
      <span className="eyebrow">Sites para empresas de todo o Brasil</span>
      <h2>Sites de portfólio <span>a partir de R$ 400</span></h2>
      <p>Apresente sua marca, seus serviços e seu contato em uma página feita para celular e computador.</p>
      <div className="show-grid">
        {demos.map(([slug,image,label,brand,description])=><a className={'sample sample-'+slug} key={slug} href={'./'+slug+'/'}>
          <img src={'/'+slug+'/'+image+'.webp'} alt="" width="620" height="410"/>
          <span>{label}</span><strong>{brand}</strong>
          <small>{description}</small><b>Ver demo <ArrowUpRight size={17}/></b>
        </a>)}
      </div>
      <p className="site-note">Marcas fictícias para demonstração. Agenda online, integrações e gestão interna têm orçamento separado.</p>
      <div className="segment" id="negocio">
        <h3>Como podemos ajudar seu negócio?</h3>
        <div className="sector-options" role="group" aria-label="Escolha seu segmento">
          {sectors.map(([label],i)=><button type="button" key={label} aria-pressed={sector===i} onClick={()=>choose(i)}>{label}</button>)}
        </div>
        <div className="offer-grid" aria-live="polite">
          <article><h4><Monitor/> Site para sua marca</h4><p>{site}</p>
            <a className="btn primary" href={ask('um site de portfólio a partir de R$ 400')} target="_blank" rel="noreferrer"><MessageCircle size={17}/> Pedir orçamento do site</a>
          </article>
          <article><h4><PanelsTopLeft/> Sistema de gestão interna</h4><p>{internal}</p>
            <div><a className="link" href={ask('um sistema de gestão interna')} target="_blank" rel="noreferrer">Consultar gestão <ArrowUpRight size={16}/></a>
            <a className="link" href={sector===2?'./garageflow/':'#solucoes'}>{sector===2?'Ver GarageFlow':'Ver sistemas'} <ArrowRight size={16}/></a></div>
          </article>
        </div>
      </div>
    </div>
  </section>;
}
