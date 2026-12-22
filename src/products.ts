import { Truck, Wrench, Warehouse, CarFront, Factory, Settings2, ClipboardList, Network, Layers3, Gauge } from 'lucide-react';

// Se houver capturas autorizadas, copie para public/images e preencha screenshot.
export const products = {
  cargo: {
    name: 'CargoFlow', slug: 'cargoflow', icon: Truck, screenshot: '',
    imageAlt: 'Captura real do sistema CargoFlow',
    label: 'Gestão de frotas e logística',
    tagline: 'Sistema de gestão de frotas e operações logísticas.',
    description: 'Uma solução voltada a empresas que precisam organizar informações da frota e acompanhar processos operacionais e logísticos.',
    benefit: 'Organize as informações da sua operação e conheça uma solução pensada para o dia a dia da gestão de frotas.',
    audiences: [
      { icon: Truck, name: 'Transportadoras', text: 'Para negócios com operações de transporte.' },
      { icon: Warehouse, name: 'Operadores logísticos', text: 'Para quem precisa acompanhar processos logísticos.' },
      { icon: Factory, name: 'Empresas com frota própria', text: 'Para avaliar a aderência à sua operação.' },
    ],
    needs: [
      { icon: ClipboardList, name: 'Informações da frota', text: 'Organização dos dados e informações relacionados à operação.' },
      { icon: Network, name: 'Rotinas operacionais', text: 'Mais clareza sobre os processos que precisam ser acompanhados.' },
      { icon: Gauge, name: 'Visão da operação', text: 'Entender suas necessidades de controle e acompanhamento.' },
    ],
  },
  garage: {
    name: 'GarageFlow', slug: 'garageflow', icon: Wrench, screenshot: '',
    imageAlt: 'Captura real do sistema GarageFlow',
    label: 'Gestão de oficinas',
    tagline: 'Sistema de gestão para oficinas mecânicas.',
    description: 'Uma solução voltada a oficinas mecânicas, centros automotivos e negócios de serviços automotivos que desejam organizar rotinas e informações da operação.',
    benefit: 'Conheça uma solução pensada para apoiar a organização das informações e rotinas de negócios automotivos.',
    audiences: [
      { icon: Wrench, name: 'Oficinas mecânicas', text: 'Para profissionais e gestores de oficinas.' },
      { icon: CarFront, name: 'Centros automotivos', text: 'Para negócios com diferentes serviços automotivos.' },
      { icon: Settings2, name: 'Prestadores de serviços', text: 'Para operações que buscam organizar suas rotinas.' },
    ],
    needs: [
      { icon: ClipboardList, name: 'Rotinas de atendimento', text: 'Organização das informações que fazem parte do dia a dia.' },
      { icon: Layers3, name: 'Informações da operação', text: 'Busca por uma rotina com informações mais organizadas.' },
      { icon: Gauge, name: 'Necessidades de gestão', text: 'Entender como a tecnologia pode apoiar sua oficina.' },
    ],
  },
};
export type ProductKey = keyof typeof products;
export type Page = 'home' | ProductKey;
