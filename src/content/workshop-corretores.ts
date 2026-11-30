/** Copy da edição Corretores. Sem a 14ª edição. */

export const CORRETORES_OG = {
  title: 'Workshop Destrava Ligações · Corretores',
  description:
    'Quarta 02/12 e quinta 03/12, 19h às 22h30, ao vivo, com gravação. Para corretores de plano de saúde, imóveis, seguros e consórcio.',
  image: '/og/workshop-corretores.png',
  imageAlt: 'Workshop ao vivo para corretores. Aprenda a ligar para quem não te conhece.',
};

export const CORRETORES_INSTAGRAM_URL = 'https://instagram.com/romulodebh';

export const CORRETORES_PLATAFORMA_PADRAO = 'https://casa.mundopodium.com.br';

export const CORRETORES_WHATSAPP_URL = 'https://chat.whatsapp.com/F82ZRlJ0NSf9TQ7kz03nAj';

/** P6: revisão jurídica. Esvazie a string para tirar o bloco da página. */
export const CORRETORES_AVISO_REGRAS =
  'Inclui o que pode e o que não pode na ligação: aviso de gravação, listas de bloqueio e, no consórcio, nada de promessa de contemplação.';

export const CORRETORES_PARA_QUEM = [
  'Corretor de plano de saúde, de imóveis, de seguro ou de consórcio.',
  'Quer ter o que dizer e treinar a ligação antes de 18/12.',
  'Tem carteira, renovações ou uma lista de pessoas para ligar.',
  'Topa treinar a ligação e ouvir como ela soa.',
];

export const CORRETORES_NAO_E = [
  'Quer um texto mágico que dispense ligar.',
  'Acha que WhatsApp substitui o telefone.',
  'Vai só assistir e não vai ligar.',
];

export const CORRETORES_DORES = [
  {
    fala: 'Já tenho plano',
    texto:
      'Costuma ser resposta automática, não decisão. O que você fala depois dela define se a ligação continua.',
  },
  {
    fala: 'Me manda a cotação',
    texto:
      'Ele pediu, você mandou, ele sumiu. A mensagem deixa a decisão na mão dele. A ligação, não.',
  },
  {
    fala: 'O silêncio depois da cotação',
    texto:
      'Ele não desistiu. Está resolvendo vários problemas, e a sua cotação ficou no meio.',
  },
];

export const CORRETORES_LEVA = [
  {
    titulo: 'Abrir a ligação sem soar como telemarketing.',
    texto:
      'Nome com energia, apresentação, motivo e a especialidade certa, sem "desculpa incomodar" e sem cair na primeira objeção.',
  },
  {
    titulo: 'Conduzir até um próximo passo com data e hora.',
    texto: 'Gancho de dor, pergunta direcionada, empatia e o convite fechado.',
  },
  {
    titulo: 'Responder "já tenho" sem brigar.',
    texto:
      'Concordar primeiro, reconectar depois. Cada "não" termina em um desfecho, como a data de renovação e o retorno marcado.',
  },
  {
    titulo: 'Voltar no cliente sem cobrar.',
    texto: 'Primeiro a ligação, depois a mensagem em bloco, em quatro passos.',
  },
  {
    titulo: 'Ligar para a sua carteira.',
    texto:
      'Renovação e cross-sell como primeiras ligações: menos medo, mais chance de a conversa render.',
  },
];

export const CORRETORES_PROGRAMA: {
  quando: string;
  destaque?: string;
  itens: string[];
}[] = [
  {
    quando: 'Módulo 1',
    itens: [
      'Conceitual.',
      'A estrutura da ligação do começo ao fim e como montar o argumento.',
    ],
  },
  {
    quando: 'Módulo 2',
    itens: ['Simulações.', 'Você treina a ligação com feedback.'],
  },
];

export const CORRETORES_ABERTURAS = [
  {
    id: 'saude',
    rotulo: 'Saúde',
    exemplo: 'Oi, [Nome]. Aqui é o [seu nome], da [corretora]. O plano de saúde da empresa está com você?',
  },
  {
    id: 'seguros',
    rotulo: 'Seguros',
    exemplo: 'Oi, [Nome]. Aqui é o [seu nome], da [corretora]. O seguro de vocês vence quando?',
  },
  {
    id: 'consorcio',
    rotulo: 'Consórcio',
    exemplo:
      'Oi, [Nome]. Aqui é o [seu nome], da [corretora]. Vocês estão pensando em comprar [imóvel, carro ou máquina]?',
  },
] as const;

export const CORRETORES_TRILHAS = [
  {
    nome: 'Empresa',
    quem: 'Quem atende',
    muda: 'Secretária. O papo é com o decisor.',
  },
  {
    nome: 'Profissional com CNPJ',
    quem: 'Quem atende',
    muda: 'A secretária filtra. Quem decide é ele.',
  },
  {
    nome: 'Pessoa física',
    quem: 'Quem atende',
    muda: 'A família entra na conversa.',
  },
];

export const CORRETORES_OFERTA_ITENS: { texto: string; destaque?: boolean }[] = [];

export const CORRETORES_FAQ = [
  {
    pergunta: 'Tem gravação?',
    resposta: 'Sim. Os dois módulos ficam gravados. O ingresso não inclui acesso à plataforma.',
  },
  {
    pergunta: 'Vou ligar para clientes durante o workshop?',
    resposta:
      'Não. O módulo 2 é de simulações. As ligações reais você faz depois, no seu horário comercial.',
  },
  {
    pergunta: 'Preciso de experiência?',
    resposta: 'Não.',
  },
  {
    pergunta: 'E se eu não puder estar ao vivo nos dois dias?',
    resposta: 'A gravação fica disponível. O treino em simulação é ao vivo.',
  },
  {
    pergunta: 'Até quando posso entrar?',
    resposta: 'Até quarta, 02/12, às 13h.',
  },
  {
    pergunta: 'Como pago?',
    resposta: 'Pix, boleto ou cartão, pelo link do Asaas.',
  },
];

export const CORRETORES_PROVA = [
  {
    id: 'gleice',
    imageSrc:
      '/depoimentos-2026-ready/gallery/gallery_workshop_gleice-souza-agradece-o-workshop-elogian.png',
    imageAlt:
      'Depoimento de Gleice Souza: workshop cobriu cada nicho com exemplos práticos e aumentou a confiança',
    highlight: 'Não teve um nicho sequer que você não soubesse explicar',
    name: 'Gleice Souza',
    company: 'Participante do Workshop',
    bodyQuote:
      'Você é um cara extremamente inteligente e dinâmico. Não teve um nicho sequer que você não soubesse explicar como abordar; sempre trazendo exemplos práticos e reais que facilitam muito o entendimento. Saí do workshop muito mais confiante, com a mente mais aberta e cheia de novas estratégias para aplicar no dia a dia.',
  },
  {
    id: 'igor',
    imageSrc: '/depoimentos/depoimento-igor-carvalhosa.png',
    imageAlt: 'Depoimento real de Igor Carvalhosa sobre o Workshop Destrava Ligações',
    highlight: 'Vale mais de 2 mil reais fácil',
    name: 'Igor Carvalhosa',
  },
];

// TODO: depoimento de corretor (saúde, seguros ou consórcio), só com autorização confirmada pelo dono
