export const WHATSAPP_NUMBER_RAW = '5562994410041';
export const WHATSAPP_NUMBER_DISPLAY = '+55 62 99441-0041';
export const WHATSAPP_NUMBER_SHORT = '(62) 99441-0041';

const DEFAULT_WHATSAPP_MESSAGE =
  'Olá, Dr. Eduardo. Preciso de orientação jurídica sobre uma conta suspensa ou hackeada.';

export function buildWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(customMessage ?? DEFAULT_WHATSAPP_MESSAGE);
  return `https://wa.me/${WHATSAPP_NUMBER_RAW}?text=${text}`;
}

export const WHATSAPP_URL = buildWhatsAppUrl();

export const LAWYER_INFO = {
  officeOrName: 'Eduardo Xavier',
  fullName: 'Dr. Eduardo Xavier',
  shortName: 'Dr. Eduardo Xavier',
  specialty: 'Advogado • Direito Digital',
  email: 'eduardoxavier.advogados@gmail.com',
  copyrightName: 'Eduardo Xavier Advocacia',
  responseSla: 'Retorno direto em horário comercial • Triagem inicial pelo WhatsApp',
};

export const HERO_SCOPES = [
  'Conta Suspensa ou Desabilitada',
  'Perfil Invadido / Hackeado',
  'WhatsApp Banido ou Clonado',
  'Perfis Comerciais e Criadores',
] as const;

export const LEGAL_PILLARS = [
  {
    id: 'liminar',
    title: 'Tutela de Urgência (Liminar)',
    description:
      'Quando há risco de dano imediato, requeremos ao juiz ordem liminar para restabelecimento do acesso.',
    featured: true,
  },
  {
    id: 'cdc-marco-civil',
    title: 'CDC e Marco Civil da Internet',
    description:
      'Bloqueios sem justificativa clara ou falhas de segurança violam o dever de informação ao usuário.',
    featured: false,
  },
  {
    id: 'reparacao',
    title: 'Danos Morais e Materiais',
    description:
      'Avaliamos o cabimento de indenização por prejuízos financeiros e abalo à imagem profissional.',
    featured: false,
  },
] as const;

export const ACCOUNT_SCENARIOS = [
  {
    id: 'suspensa',
    title: 'Conta Suspensa Injustamente',
    description:
      'Perfis bloqueados sem explicação clara ou com apelação negada automaticamente pelo sistema.',
    whatsappMessage:
      'Olá, Dr. Eduardo. Minha conta foi suspensa/desativada injustamente e preciso de orientação jurídica.',
  },
  {
    id: 'hackeada',
    title: 'Conta Hackeada por Terceiros',
    description:
      'Invasores alteraram e-mail, senha ou 2FA e estão usando seu perfil para aplicar golpes.',
    whatsappMessage:
      'Olá, Dr. Eduardo. Minha conta foi hackeada/invadida por terceiros e preciso de orientação urgente.',
  },
  {
    id: 'whatsapp',
    title: 'WhatsApp Banido ou Clonado',
    description:
      'Bloqueio repentino do número de trabalho ou atendimento sem revisão humana pela plataforma.',
    whatsappMessage:
      'Olá, Dr. Eduardo. Meu WhatsApp foi banido/clonado e preciso de orientação para reativação.',
  },
  {
    id: 'anuncios',
    title: 'Restrição no Meta Business',
    description:
      'Bloqueios em contas de anúncios que paralisam campanhas ativas e geram prejuízo direto.',
    whatsappMessage:
      'Olá, Dr. Eduardo. Minha conta de anúncios/Meta Business sofreu restrição e preciso de orientação.',
  },
] as const;

export const EVIDENCE_CHECKLIST = [
  'Prints da tela de bloqueio e e-mails de alteração de acesso.',
  'Protocolos ou respostas automáticas do suporte oficial.',
  'Boletim de Ocorrência online (em caso de invasão ou golpes).',
  'Comprovantes de impacto profissional ou vendas interrompidas.',
] as const;

export const ONLINE_PROCESS_STEPS = [
  {
    number: '01',
    title: 'Triagem no WhatsApp',
    description: 'Envie o @ ou número afetado e os prints iniciais do bloqueio.',
  },
  {
    number: '02',
    title: 'Análise de Viabilidade',
    description: 'Avaliamos as provas, riscos e a estratégia jurídica indicada.',
  },
  {
    number: '03',
    title: 'Formalização Digital',
    description: 'Envio de documentos e assinatura eletrônica 100% online.',
  },
  {
    number: '04',
    title: 'Ação e Acompanhamento',
    description: 'Protocolo eletrônico do pedido com atualizações diretas.',
  },
] as const;

export const HERO_STATS = {
  recoveredAccountsTarget: 350, // Altere para o número real de contas recuperadas
  recoveredAccountsPrefix: '+',
  recoveredAccountsLabel: 'Contas Recuperadas',
};

export const GOOGLE_REVIEWS = {
  rating: '5,0',
  reviewCountLabel: 'Avaliações no Google Meu Negócio',
  profileUrl: 'https://www.google.com/search?q=Eduardo+Xavier+Advocacia', // Substitua pelo link direto do seu Perfil da Empresa no Google
  items: [
    {
      id: 'rev-1',
      author: 'Mariana S.',
      initials: 'MS',
      context: 'Instagram Comercial Recuperado',
      text: 'Tive minha conta comercial do Instagram suspensa sem aviso. O atendimento foi rápido pelo WhatsApp, explicaram tudo com clareza e conseguimos restabelecer o perfil.',
      timeAgo: 'Exemplo ilustrativo',
    },
    {
      id: 'rev-2',
      author: 'Carlos H.',
      initials: 'CH',
      context: 'Perfil Hackeado',
      text: 'Invadiram minha conta e estavam aplicando golpes nos meus contatos. O Dr. Eduardo orientou passo a passo sobre as provas e atuou com agilidade no processo.',
      timeAgo: 'Exemplo ilustrativo',
    },
    {
      id: 'rev-3',
      author: 'Fernanda L.',
      initials: 'FL',
      context: 'WhatsApp Business Reativado',
      text: 'Meu número de atendimento foi banido repentinamente. Todo o processo foi online, sem precisar ir ao escritório, com acompanhamento direto até a solução.',
      timeAgo: 'Exemplo ilustrativo',
    },
  ],
} as const;

export const FAQ_ITEMS = [
  {
    id: 'apelacao-negada',
    question: 'A apelação no Instagram foi negada. Ainda posso recorrer à Justiça?',
    answer:
      'Sim. A recusa administrativa não impede o acesso ao Judiciário. Com os prints do bloqueio e provas de titularidade, é possível pleitear a reativação judicialmente.',
  },
  {
    id: 'prazo-liminar',
    question: 'Quanto tempo leva para analisar um pedido de liminar?',
    answer:
      'Pedidos de urgência são analisados com prioridade logo no início do processo, geralmente em alguns dias, conforme a comarca. Não há garantia de prazo ou resultado.',
  },
  {
    id: 'outros-estados',
    question: 'Atendem clientes de outros estados e sem ir ao escritório?',
    answer:
      'Sim. Os processos são 100% eletrônicos e o atendimento ocorre de forma remota para todo o Brasil via WhatsApp, e-mail ou videochamada.',
  },
  {
    id: 'documentos',
    question: 'O que preciso enviar no primeiro contato?',
    answer:
      'Basta informar o @ do perfil ou número do WhatsApp, a data do ocorrido e enviar os prints da tela de bloqueio ou dos e-mails de invasão.',
  },
] as const;
