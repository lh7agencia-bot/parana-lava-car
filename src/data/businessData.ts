export const BUSINESS_INFO = {
  name: 'PARANÁ LAVA CAR & ESTÉTICA AUTOMOTIVA',
  shortName: 'Paraná Lava Car',
  slogan: 'Carro impecável sempre',
  niche: 'Estética Automotiva & Limpeza',
  address: 'R. Paraná, 675 - Bairro São Cristóvão, Cascavel - PR, 85810-011',
  street: 'R. Paraná, 675 - Bairro São Cristóvão',
  cityStateZip: 'Cascavel - PR, 85810-011',
  phoneDisplay: '(45) 99900-7177',
  whatsappDigits: '5545999007177',
  whatsappUrl:
    'https://wa.me/5545999007177?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20Paran%C3%A1%20Lava%20Car%20e%20gostaria%20de%20agendar%20um%20atendimento.',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=R.+Paran%C3%A1,+675+-+S%C3%A3o+Crist%C3%B3v%C3%A3o,+Cascavel+-+PR,+85810-011',
} as const;

export function buildWhatsAppLink(serviceTitle?: string): string {
  const text = serviceTitle
    ? `Olá! Gostaria de solicitar informações e agendar o serviço de ${serviceTitle} na Paraná Lava Car.`
    : 'Olá! Gostaria de agendar um atendimento na Paraná Lava Car & Estética Automotiva.';
  return `https://wa.me/${BUSINESS_INFO.whatsappDigits}?text=${encodeURIComponent(text)}`;
}

export interface GalleryPhoto {
  id: string;
  url: string;
  title: string;
  category: string;
  description: string;
}

export const REAL_GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'foto-1',
    url: 'https://lh3.googleusercontent.com/grass-cs/AABkmLc1Wz146sSbNdBlhKbPbnXd1jQEE_PdEGj4mGD00QVczjyV_Ny0BydO-yRO2AbSwsxwEiX0WrDq-pPf-Hi_L0xeztKjYBM6ReGWJE5kdFh2MkUuliWp7eV0mBKZb5FLuRR-LrLF40AZziMx=s4800-w960',
    title: 'Estrutura e Box de Limpeza',
    category: 'Atendimento · Cascavel',
    description:
      'Ambiente preparado para limpeza técnica com equipamentos de pressão calibrada e cuidado completo na carroceria.',
  },
  {
    id: 'foto-2',
    url: 'https://lh3.googleusercontent.com/grass-cs/AABkmLefpYxpMHO14MCXFllBE5YtVGRH_P5C_dKLVHzDQAfP2i7s9rY2XU5UtdJhZs4y2lQNvoE0tVd-2-UZTDOZv7t_DJGpGzuzU-77eTOiK9CRYqLkEBxAUz33vBFbi22BQTRhE0txy9vQ7ybu=s4800-w1024',
    title: 'Acabamento e Brilho de Pintura',
    category: 'Estética Automotiva',
    description:
      'Limpeza detalhada com shampoo neutro, pincéis macios em emblemas e frisos e secagem com microfibra.',
  },
  {
    id: 'foto-3',
    url: 'https://lh3.googleusercontent.com/grass-cs/AABkmLcMTVzX_IsYWKP3M3Ja9quj2uhCpG9LaNLh5KF8YpzH0orQnr1Yqf0tzBOaUN52uyuJV0fpHAK9Wq2HVml8gM8gZFVE-FXxoXyQaaMk1OQHGiZauHcPiQRO30HtltcAG7nvFOApw9xUqB8G=s4800-w1024',
    title: 'Cuidado em Rodas e Caixas de Roda',
    category: 'Detalhamento',
    description:
      'Remoção criteriosa de fuligem de freio, limpeza de pneus e revitalização sem deixar excesso gorduroso.',
  },
  {
    id: 'foto-4',
    url: 'https://lh3.googleusercontent.com/grass-cs/AABkmLdUxfNEyjh6JJOfLXLuc7Iq1QrzfNoB_riib0vyrt54Wx5fvh4Pm4Q0NYHPi-8BMWK_hjiEn_g6-_QrF6Bjq1_665D786aufJ24pB3uqtOhBTgnO8s9OBFzquvSgNc1bDLhj_Tfy2UF7-nY=s4800-w1024',
    title: 'Entrega com Padrão Paraná Lava Car',
    category: 'Resultado Final',
    description:
      'Inspeção final de vidros, plásticos e lataria para entregar o veículo pronto e impecável.',
  },
];

export interface ServiceItem {
  number: string;
  title: string;
  tag: string;
  summary: string;
  highlights: string[];
  featured?: boolean;
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01.',
    title: 'Limpeza Simples',
    tag: 'Manutenção · Agilidade e cuidado',
    summary:
      'Ideal para manter o veículo sempre apresentável no dia a dia, com limpeza externa segura e cuidado nos principais pontos internos.',
    highlights: [
      'Limpeza externa com shampoo automotivo neutro',
      'Limpeza de vidros, rodas e aplicação de pretinho nos pneus',
      'Aspiração interna de bancos e carpetes',
    ],
  },
  {
    number: '02.',
    title: 'Limpeza Completa',
    tag: 'Cuidado integral · Interno e externo',
    summary:
      'Limpeza minuciosa da carroceria, cantos de porta e interior completo, devolvendo o frescor e o aspecto original de fábrica.',
    highlights: [
      'Pré-limpeza com espuma e detalhamento de emblemas e frisos',
      'Limpeza profunda de painel, console, portas e caixas de roda',
      'Aplicação de cera protetora para realçar o brilho do verniz',
    ],
  },
  {
    number: '03.',
    title: 'Estética Automotiva Premium',
    tag: 'Alto padrão · Correção e proteção',
    summary:
      'Tratamento técnico avançado para quem busca máxima profundidade de cor, higienização detalhada e proteção prolongada da pintura.',
    highlights: [
      'Descontaminação de pintura e polimento técnico em etapas',
      'Higienização interna completa com hidratação de couro',
      'Vitrificação cerâmica 9H com efeito hidrofóbico duradouro',
    ],
    featured: true,
  },
];

export interface TestimonialItem {
  id: string;
  name: string;
  vehicle: string;
  rating: number;
  text: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'dep-1',
    name: 'Lucas Ferreira',
    vehicle: 'Sedan · São Cristóvão',
    rating: 5,
    text: 'Levei meu carro após uma viagem na chuva e voltou com brilho de zero quilômetro. O cuidado nos frisos e nas rodas faz toda a diferença.',
  },
  {
    id: 'dep-2',
    name: 'Mariana Costa',
    vehicle: 'SUV · Cascavel - PR',
    rating: 5,
    text: 'Fiz a limpeza completa com higienização interna. Tiraram manchas antigas do banco e o painel ficou com aspecto fosco original, sem nada melado.',
  },
  {
    id: 'dep-3',
    name: 'Rafael Oliveira',
    vehicle: 'Hatch · Região Central',
    rating: 5,
    text: 'Atendimento pontual na R. Paraná. O polimento removeu todos os riscos leves de limpezas anteriores malfeitas e a água escorre fácil até hoje.',
  },
  {
    id: 'dep-4',
    name: 'Camila Andrade',
    vehicle: 'Picape · Cascavel - PR',
    rating: 5,
    text: 'Equipe atenciosa e transparente no orçamento pelo WhatsApp. Sempre deixo meu carro aqui quando preciso de capricho de verdade.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Quanto tempo leva uma limpeza completa?',
    answer:
      'Uma limpeza completa leva em média de 1h a 1h30, dependendo do porte do veículo e do nível de sujeira. Serviços de estética automotiva premium, como higienização profunda ou polimento técnico, exigem um período maior para secagem e inspeção.',
  },
  {
    id: 'faq-2',
    question: 'Preciso agendar horário ou posso ir direto ao local?',
    answer:
      'Atendemos por ordem de chegada para limpezas simples, mas recomendamos agendar rapidamente pelo WhatsApp (45) 99900-7177 para garantir seu box sem espera, especialmente em vésperas de feriado e finais de semana.',
  },
  {
    id: 'faq-3',
    question: 'Qual a diferença entre enceramento e vitrificação de pintura?',
    answer:
      'O enceramento com carnaúba ou selante oferece ótimo brilho e proteção por algumas semanas a meses. Já a vitrificação cerâmica cria uma barreira química mais rígida, com alta resistência UV, durabilidade prolongada e hidrorrepelência superior.',
  },
  {
    id: 'faq-4',
    question: 'Os produtos usados podem manchar plásticos ou agredir a pintura?',
    answer:
      'Não. Utilizamos produtos automotivos profissionais de pH balanceado, luvas e panos de microfibra específicos para cada área (lataria, vidros, rodas e interior), evitando riscos e ressecamento.',
  },
  {
    id: 'faq-5',
    question: 'Como funciona o atendimento em dias de chuva?',
    answer:
      'Nosso espaço na R. Paraná, 675 conta com área coberta para execução dos serviços de limpeza, secagem, higienização interna e estética automotiva mesmo em dias chuvosos.',
  },
  {
    id: 'faq-6',
    question: 'Quais são as formas de pagamento aceitas?',
    answer:
      'Aceitamos Pix, cartões de débito, cartões de crédito e dinheiro no momento da retirada do veículo.',
  },
];
