import { Truck, Wrench, HardHat, Boxes, Store, ListChecks, Stethoscope, Building2, type LucideIcon } from 'lucide-react';

export interface Product {
  slug: string
  name: string
  category: string
  icon: LucideIcon
  title: string
  intro: string
  audience: string
  features: [string,string][]
  alt: string
  planned?: boolean
  screenshot?: string
}

export const products: Product[] = [
  {
    slug: 'cargoflow', name: 'CargoFlow', category: 'Logística', icon: Truck,
    title: 'Gestão de frotas e fretes',
    intro: 'Acompanhe os fretes da sua transportadora e veja quanto cada veículo consome em combustível e manutenção.',
    audience: 'Transportadoras, operadores logísticos e empresas com frota própria.',
    features: [
      ['Frota e abastecimentos', 'Consulte os veículos da empresa e os registros de abastecimento de cada um.'],
      ['Fretes e recebimentos', 'Acompanhe os fretes, as despesas e os valores a receber.'],
      ['Manutenção', 'Organize o histórico de manutenções e consulte as ordens de serviço da frota.']
    ],
    alt: 'Caminhão azul em uma rodovia ao pôr do sol'
  },
  {
    slug: 'garageflow', name: 'GarageFlow', category: 'Automotivo', icon: Wrench,
    title: 'Gestão de oficinas e desmanches',
    intro: 'Organize a agenda da oficina, prepare orçamentos e acompanhe as ordens de serviço e o estoque de peças.',
    audience: 'Oficinas mecânicas, centros automotivos e empresas de desmanche de veículos.',
    features: [
      ['Clientes e veículos', 'Reúna cadastros e consulte os atendimentos previstos na agenda.'],
      ['Orçamentos e serviços', 'Prepare orçamentos e acompanhe o trabalho da oficina pelas ordens de serviço.'],
      ['Peças e financeiro', 'Controle o estoque de peças, as compras, as vendas e as cobranças.']
    ],
    alt: 'Profissional trabalhando no motor de um carro'
  },
  {
    slug: 'rdo', name: 'RDO', category: 'Construção', icon: HardHat,
    title: 'Relatório diário de obra',
    intro: 'Registre o dia a dia do canteiro e acompanhe cada relatório, do rascunho à aprovação.',
    audience: 'Engenheiros, encarregados e equipes que precisam registrar e revisar os diários de obra.',
    features: [
      ['Diários de obra', 'Organize os relatórios de campo por data e acompanhe os que ainda estão em rascunho.'],
      ['Revisão', 'Veja quais relatórios foram enviados, aprovados ou devolvidos para correção.'],
      ['Acompanhamento', 'Consulte a distribuição dos relatórios dos últimos dias e filtre por situação.']
    ],
    alt: 'Engenheiro com capacete em uma obra'
  },
  {
    slug: 'palletflow', name: 'PalletFlow', category: 'Logística', icon: Boxes,
    title: 'Compra, reforma e venda de pallets',
    intro: 'Confira o estoque de pallets e acompanhe o custo de compra, a reforma e a margem das vendas.',
    audience: 'Empresas que compram, recuperam e revendem pallets.',
    features: [
      ['Estoque e compras', 'Acompanhe as aquisições e veja as quantidades por situação do pallet.'],
      ['Reforma', 'Consulte os custos de recuperação e a produtividade por colaborador.'],
      ['Vendas e margem', 'Compare receita e custos por período e consulte as vendas por cliente.']
    ],
    alt: 'Estoque de pallets em um galpão'
  },
  {
    slug: 'fluxsis', name: 'FluxSis', category: 'Comércio', icon: Store,
    title: 'Vendas, pedidos e delivery',
    intro: 'Registre pedidos do balcão e das mesas, consulte o estoque e acompanhe as vendas do dia.',
    audience: 'Restaurantes, lanchonetes, adegas, confeitarias e comércios locais.',
    features: [
      ['Atendimento', 'Abra pedidos rápidos, consulte mesas e acompanhe os pedidos em aberto.'],
      ['Produtos e clientes', 'Organize o cadastro de clientes, o catálogo de produtos e o estoque.'],
      ['Indicadores de venda', 'Confira o faturamento diário, o acumulado do mês e o valor médio dos pedidos.']
    ],
    alt: 'Profissional de restaurante com pedidos para entrega'
  },
  {
    slug: 'verotasks', name: 'VeroTasks', category: 'Equipes', icon: ListChecks,
    title: 'Gestão de tarefas em equipe',
    intro: 'Distribua tarefas entre colaboradores, defina prioridades e veja o que ainda precisa ser concluído.',
    audience: 'Gestores, escritórios e equipes que dividem tarefas e acompanham pendências.',
    features: [
      ['Colaboradores', 'Organize a equipe e acompanhe as tarefas atribuídas a cada pessoa.'],
      ['Prioridades', 'Localize tarefas pela descrição e use filtros de prioridade e situação.'],
      ['Pendências', 'Compare as atividades em aberto e as que a equipe já encerrou.']
    ],
    alt: 'Equipe reunida em torno de um computador'
  },
  {
    slug: 'sismed', name: 'SisMed', category: 'Saúde', icon: Stethoscope,
    title: 'Organização de clínicas e consultórios',
    intro: 'Organize os horários de atendimento, o cadastro de pacientes e a consulta aos prontuários.',
    audience: 'Clínicas, consultórios e equipes de recepção que gerenciam agendas de atendimento.',
    features: [
      ['Pacientes', 'Organize o pré-cadastro e a consulta aos cadastros de pacientes.'],
      ['Agenda', 'Defina horários de atendimento e consulte os agendamentos.'],
      ['Prontuários', 'Conheça o fluxo de registro e anexação de documentos em uma apresentação com dados fictícios.']
    ],
    alt: 'Recepção de uma clínica'
  },
  {
    slug: 'obrasflow', name: 'ObrasFlow', category: 'Construção', icon: Building2, planned: true,
    title: 'Gestão de obras civis',
    intro: 'Um projeto em desenvolvimento para conectar o planejamento, as medições e o faturamento das obras.',
    audience: 'Construtoras e equipes que querem acompanhar a evolução do projeto e conversar sobre suas necessidades.',
    features: [
      ['Planejamento', 'A proposta é reunir orçamentos e ordens de serviço por obra.'],
      ['Medições', 'O planejamento inclui o registro das medições e a preparação de boletins.'],
      ['Contratos', 'A equipe prevê integrar a consulta de contratos e o acompanhamento do faturamento.']
    ],
    alt: 'Equipe analisando uma planta de construção'
  }
];
