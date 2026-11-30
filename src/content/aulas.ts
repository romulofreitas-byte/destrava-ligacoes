import { formatAulaQuandoLabel } from '@/lib/aula-date';

/** Grupo de aulas e anúncios. Troca por env `NEXT_PUBLIC_AULA_COMMUNITY_URL` quando a estratégia mudar. */
const AULA_WHATSAPP_GROUP_URL = 'https://chat.whatsapp.com/B6kQhkMPdQuEMGumjA4Rkm';

export type AulaStatus = 'aberta' | 'encerrada';

/** Update here when the YouTube live count changes — bio + stats stay in sync. */
export const AULA_SOCIAL_PROOF = {
  livesYoutube: 170,
  hoursLive: 400,
  pilots: 700,
} as const;

export type Aula = {
  slug: string;
  titulo: string;
  tituloLinha1: string;
  tituloLinha2: string;
  /** true = H1 desktop um pouco menor, para a linha 1 caber em 1280 px. */
  tituloCompacto?: boolean;
  /** true = sem a foto de fundo do hero no mobile. O desktop não muda. */
  semFotoHeroMobile?: boolean;
  subtitulo: string;
  ganchoMobile: string;
  paragrafosHero: string[];
  chips: string[];
  historiasTitulo: string;
  historiasApoio: string;
  historiasVideos: { nome: string; titulo: string; url: string; poster?: string }[];
  historias: { nome: string; resultado: string; texto: string }[];
  data: string;
  duracaoMin: number;
  plataforma: string;
  temGravacao: boolean;
  status: AulaStatus;
  heroImage: string;
  ogImage: string;
  meetEnvKey: string;
  linkMeet: string;
  /** Se existir, ignora NEXT_PUBLIC_AULA_COMMUNITY_URL e usa só esta env, com linkComunidade de reserva. */
  communityEnvKey?: string;
  linkComunidade: string;
  /** Padrão: "Ainda em 2026. Grátis. 1h30 no Meet." */
  apoioMobile?: string;
  /** Padrão: "1h30 no Meet. Grátis. Sem cartão. Sem gravação." */
  apoioForm?: string;
  /** Padrão: "Depoimentos reais · 35 min" */
  eyebrowVideoMobile?: string;
  /** Se existir, o quadro do hero usa este texto no lugar do primeiro depoimento. */
  citacaoHero?: { rotulo: string; texto: string };
  stickyBar: string;
  eyebrow: string;
  metaLine: string;
  ctaLabel: string;
  form: {
    title: string;
    nomeLabel: string;
    whatsappLabel: string;
    emailLabel: string;
    consentLabel: string;
    submitLabel: string;
    microcopy: string;
    closedTitle: string;
    closedCta: string;
    gratisPill: string;
    countdownLabel: string;
  };
  doresTitulo: string;
  dores: { titulo: string; texto: string }[];
  doresFecho: string;
  entregasTitulo: string;
  entregas: { titulo: string; texto: string }[];
  paraQuemSecaoTitulo: string;
  paraQuemTitulo: string;
  paraQuem: string[];
  naoEhParaTitulo: string;
  naoEhPara: string[];
  faqTitulo: string;
  host: {
    titulo: string;
    nome: string;
    cargo: string;
    foto: string;
    destaque: string;
    paragrafos: string[];
    fatos: { valor: string; label: string }[];
  };
  stats: { valor: string; label: string }[];
  depoimentoPrints: string[];
  faq: { pergunta: string; resposta: string }[];
  ctaFinal: {
    titulo: string;
    subtitulo: string;
    botao: string;
  };
  footer: {
    brand: string;
    razao: string;
    cnpj: string;
    cidade: string;
    instagramUrl: string;
    youtubeUrl: string;
  };
  obrigado: {
    titulo: string;
    grupoMotivo: string;
    ctaComunidade: string;
    ctaAgenda: string;
    meetLabel: string;
    aviso: string;
    emailLine: string;
    copiar: string;
    copiado: string;
  };
  email: {
    subject: string;
    /** Padrão: nome completo. true = só o primeiro nome. */
    primeiroNome?: boolean;
  };
};

const LEAD_ANTIGO: Aula = {
  slug: 'lead-antigo-nao-e-lead-morto',
  titulo: 'Lead antigo não é lead morto',
  tituloLinha1: 'Lead antigo',
  tituloLinha2: 'não é lead\u00A0morto.',
  subtitulo: 'Como reativar leads antigos\ne fechar contratos.',
  ganchoMobile: 'Reativa leads antigos. Fecha contratos.',
  paragrafosHero: [
    'Você tem nomes que pediram e-mail, pediram proposta ou sumiram. Essa aula mostra como voltar neles: primeiro por ligação, depois no WhatsApp.',
  ],
  chips: [],
  historiasTitulo: 'Quem ligou de novo.\nE o que aconteceu.',
  historiasApoio: 'Reunião e venda de quem voltou a ligar.',
  historiasVideos: [
    {
      nome: '35 minutos',
      titulo: 'Gente que ligou.\nO que aconteceu depois.',
      url: 'https://www.youtube.com/watch?v=HKqIZtlBz6I',
      poster: '/videos/depoimentos-reais-thumb.png',
    },
  ],
  historias: [
    {
      nome: 'Otávio',
      resultado: 'Das 5 reuniões, 3 vieram\nde voltar no contato',
      texto: 'Das 5 reuniões que marquei, 3 foi voltando no contato. Quem não faz tá perdendo oportunidade.',
    },
    {
      nome: 'Jonathan',
      resultado: 'Ligou, mandou WhatsApp\ne fechou um site no mesmo dia',
      texto: 'Acabamos de fechar uma venda de 1 site agora. Ligação do zero, depois WhatsApp.',
    },
  ],
  data: '2026-09-21T20:30:00-03:00',
  duracaoMin: 90,
  plataforma: 'Google Meet',
  temGravacao: false,
  status: 'aberta',
  heroImage: '/romulo-mentor-destrava.jpg',
  ogImage: '/og/lead-antigo-nao-e-lead-morto.png',
  meetEnvKey: 'NEXT_PUBLIC_AULA_LEAD_ANTIGO_MEET_URL',
  linkMeet: 'https://meet.google.com/zkv-gvbg-zqa',
  linkComunidade: AULA_WHATSAPP_GROUP_URL,
  stickyBar: 'AO VIVO · GRÁTIS',
  eyebrow: 'AULA AO VIVO',
  metaLine: 'Segunda, 21/09 · 20:30 às 22:00 · 1h30 · Google Meet · Sem gravação · Grátis',
  ctaLabel: 'QUERO O LINK GRÁTIS',
  form: {
    title: 'Garante sua vaga',
    nomeLabel: 'Nome',
    whatsappLabel: 'WhatsApp',
    emailLabel: 'E-mail',
    consentLabel: 'Autorizo o contato do Mundo\u00A0Pódium por WhatsApp e e-mail.',
    submitLabel: 'QUERO O LINK GRÁTIS',
    microcopy: 'Aula gratuita. Sem cartão. Link na hora + e-mail de confirmação.',
    closedTitle: 'A aula já começou.',
    closedCta: 'Entrar no grupo do WhatsApp',
    gratisPill: '100% gratuita · sem cartão',
    countdownLabel: 'Aula começa em',
  },
  doresTitulo: 'A sua lista não está fria.\nEla está parada.',
  dores: [
    {
      titulo: '"Me manda por e-mail"',
      texto: 'Onde a oportunidade morre se ninguém liga de novo.',
    },
    {
      titulo: '"Agora não é o momento"',
      texto: 'Quase nunca é não. É a hora. E a hora muda sozinha, em 3, 6 ou 12 meses.',
    },
    {
      titulo: 'O silêncio depois da proposta',
      texto: 'Ele não sumiu. Ele te esqueceu. Porque você deixou.',
    },
  ],
  doresFecho:
    'A maioria vai começar 2027 caçando nome novo com a lista antiga intacta. Isso é caro. E é burro.',
  entregasTitulo: 'O que você sai\nsabendo fazer',
  entregas: [
    {
      titulo: 'Separar o que vale ligar do que é lixo',
      texto: 'Em 20 minutos você sabe em quem gastar tempo na lista antiga.',
    },
    {
      titulo: 'A abertura certa pra voltar a ligar',
      texto: '“Oi, lembra de mim?” mata a chamada nos primeiros 4 segundos. Tem um jeito certo de voltar.',
    },
    {
      titulo: 'WhatsApp depois da ligação.\nNunca antes.',
      texto: 'Primeiro liga. A mensagem no WhatsApp vem depois.',
    },
    {
      titulo: 'Fechar ainda em 2026, sem soar desesperado',
      texto: 'Como usar o fim do ano como motivo real, sem pressão barata.',
    },
  ],
  paraQuemSecaoTitulo: 'Essa aula é pra\nquem vai ligar.',
  paraQuemTitulo: 'É pra você',
  paraQuem: [
    'Vive de marcar reunião e precisa da agenda cheia.',
    'Tem uma lista antiga parada. E nunca voltou nela de verdade.',
    'Quer fechar contrato ainda este ano, não “ano que vem”.',
    'Aguenta ouvir a verdade sobre como você vende.',
  ],
  naoEhParaTitulo: 'Não perde tempo',
  naoEhPara: [
    'Quer um script mágico para não precisar ligar.',
    'Acha que WhatsApp substitui o telefone.',
    'Veio só assistir e não vai ligar.',
  ],
  faqTitulo: 'Perguntas frequentes',
  host: {
    titulo: 'Quem conduz',
    nome: 'Rômulo Freitas',
    cargo: 'Liga ao vivo, com cliente real',
    foto: '/romulo-mentor-destrava.jpg',
    destaque: 'Eu já travei no telefone.',
    paragrafos: [
      '12 anos vendendo pra empresa. Sete com a própria empresa: do zero, com um computador e uma mesa.',
      'Passei anos desistindo antes da hora. Foi isso que eu tive que quebrar pra ligar todo dia.',
    ],
    fatos: [
      { valor: '12+', label: 'anos vendendo' },
      { valor: `${AULA_SOCIAL_PROOF.livesYoutube}+`, label: 'lives no YouTube' },
      { valor: `${AULA_SOCIAL_PROOF.hoursLive}h+`, label: 'de ligação\nao vivo' },
    ],
  },
  stats: [
    { valor: `${AULA_SOCIAL_PROOF.livesYoutube}+`, label: 'lives no YouTube' },
    { valor: `${AULA_SOCIAL_PROOF.hoursLive}h+`, label: 'de ligação ao vivo' },
    { valor: `${AULA_SOCIAL_PROOF.pilots}+`, label: 'pessoas no WhatsApp' },
  ],
  depoimentoPrints: [],
  faq: [
    {
      pergunta: 'É pago?',
      resposta: 'Não. 100% gratuita. Sem cartão.',
    },
    {
      pergunta: 'Vai ter gravação?',
      resposta: 'Não. Essa aula não fica gravada. Quem não estiver às 20:30, perdeu.',
    },
    {
      pergunta: 'Preciso ter lista pronta?',
      resposta: 'Não. Traz o que você tem, mesmo que seja uma planilha bagunçada.',
    },
    {
      pergunta: 'Preciso ligar durante a aula?',
      resposta: 'Não, mas quem já chega com a lista aberta sai na frente.',
    },
    {
      pergunta: 'Quanto tempo dura?',
      resposta: '1 hora e 30 minutos, a partir das 20:30.',
    },
    {
      pergunta: 'O que eu recebo agora?',
      resposta: 'O link do Meet e o grupo no WhatsApp. Se acontecer qualquer imprevisto, o aviso chega lá.',
    },
  ],
  ctaFinal: {
    titulo: 'Ninguém liga por você.\nLiga você.',
    subtitulo: 'Segunda, 20:30. Grátis. Google Meet. Sem gravação.',
    botao: 'QUERO O LINK GRÁTIS',
  },
  footer: {
    brand: 'Mundo Pódium',
    razao: 'Mundo Pódium LTDA',
    cnpj: '68.349.974/0001-19',
    cidade: 'Belo Horizonte, MG',
    instagramUrl: 'https://instagram.com/romulodebh',
    youtubeUrl: 'https://www.youtube.com/@mundopodium',
  },
  obrigado: {
    titulo: 'Inscrição confirmada.\nTe vejo na segunda, 20:30.',
    grupoMotivo: 'É nesse grupo que avisamos se o horário mudar e onde saem as próximas aulas.',
    ctaComunidade: 'ENTRAR NO GRUPO DO WHATSAPP',
    ctaAgenda: 'ADICIONAR NA AGENDA',
    meetLabel: 'Link do Google Meet',
    aviso: 'Não vai ter gravação. Se o horário mudar, o aviso chega no WhatsApp.',
    emailLine: 'Mandamos um e-mail de confirmação com o horário, o Meet e o grupo no WhatsApp.',
    copiar: 'Copiar',
    copiado: 'Copiado',
  },
  email: {
    subject: 'Sua vaga: Lead antigo não é lead morto — segunda, 20:30',
  },
};

const POR_QUE_O_CLIENTE_DESLIGA: Aula = {
  slug: 'por-que-o-cliente-desliga',
  titulo: 'Por que o cliente desliga (e o que fazer no lugar)',
  tituloLinha1: 'Por que o cliente desliga',
  tituloLinha2: 'na ligação do corretor.',
  tituloCompacto: true,
  subtitulo: 'Ligações reais desmontadas ao vivo\npara corretores de saúde, seguros e consórcio.',
  ganchoMobile: 'Veja onde a ligação morre. Refaça a sua.',
  apoioMobile: 'Grátis. 1h30 no Meet.',
  paragrafosHero: [
    'Você tem cliente que atende, ouve duas frases e desliga. Nessa aula você vê onde isso acontece em ligações reais e como abrir, conduzir e voltar a ligar sem parecer cobrança.',
  ],
  chips: [],
  citacaoHero: {
    rotulo: 'Nessa aula',
    texto: 'Você vai ouvir ligações reais até a frase em que o cliente desliga. A gente marca o erro e refaz essa frase na sua frente.',
  },
  historiasTitulo: 'O que muda\nquando a ligação continua.',
  historiasApoio: 'A pessoa do outro lado para de desligar no automático. Você sabe a próxima frase.',
  historiasVideos: [],
  historias: [
    {
      nome: '',
      resultado: 'Quando a ligação não morre na segunda frase.',
      texto: 'Ele atende, você fala, e a conversa continua. Você sabe qual frase derrubou a ligação anterior.',
    },
    {
      nome: '',
      resultado: 'A objeção deixa de ser um não.',
      texto: '"Já tenho", "me manda no WhatsApp", "agora não". Cada uma tem uma próxima frase. Você ouve a dele e responde essa.',
    },
    {
      nome: '',
      resultado: 'Você liga de novo sem pedir desculpa.',
      texto: 'A volta tem motivo. Não é cobrança e não é "só passando para saber se viu".',
    },
  ],
  data: '2026-11-05T20:00:00-03:00',
  duracaoMin: 90,
  plataforma: 'Google Meet',
  temGravacao: false,
  status: 'aberta',
  heroImage: '/romulo-mentor-destrava.jpg',
  ogImage: '/og/por-que-o-cliente-desliga.png',
  meetEnvKey: 'NEXT_PUBLIC_AULA_POR_QUE_O_CLIENTE_DESLIGA_MEET_URL',
  linkMeet: '',
  communityEnvKey: 'NEXT_PUBLIC_AULA_POR_QUE_O_CLIENTE_DESLIGA_WHATSAPP_URL',
  linkComunidade: 'https://chat.whatsapp.com/F82ZRlJ0NSf9TQ7kz03nAj',
  stickyBar: 'AO VIVO · GRÁTIS',
  eyebrow: 'AULA AO VIVO',
  metaLine: 'Quinta, 05/11 · 20h às 21h30 · 1h30 · Google Meet · Sem gravação · Grátis',
  ctaLabel: 'QUERO O LINK GRÁTIS',
  form: {
    title: 'Garante sua vaga',
    nomeLabel: 'Nome',
    whatsappLabel: 'WhatsApp',
    emailLabel: 'E-mail',
    consentLabel: 'Autorizo o contato do Mundo\u00A0Pódium por WhatsApp e e-mail.',
    submitLabel: 'QUERO O LINK GRÁTIS',
    microcopy: 'Aula gratuita. Sem cartão. Link na hora + e-mail de confirmação.',
    closedTitle: 'A aula já começou.',
    closedCta: 'Entrar no grupo do WhatsApp',
    gratisPill: '100% gratuita · sem cartão',
    countdownLabel: 'Aula começa em',
  },
  doresTitulo: 'Ele atende.\nE desliga.',
  dores: [
    {
      titulo: '"Já tenho plano"',
      texto: 'Costuma ser resposta automática, não decisão. O que você fala depois dela define se a ligação continua.',
    },
    {
      titulo: '"Me manda a cotação"',
      texto: 'Ele pediu, você mandou, ele sumiu. A mensagem deixa a decisão na mão dele. A ligação, não.',
    },
    {
      titulo: 'O silêncio depois da cotação',
      texto: 'Ele não desistiu. Está resolvendo vários problemas, e a sua cotação ficou no meio.',
    },
  ],
  doresFecho: 'Quem liga do mesmo jeito ouve o mesmo não. Isso custa caro.',
  entregasTitulo: 'O que a gente faz\nna aula',
  entregas: [
    {
      titulo: 'A ligação para no segundo errado.',
      texto: 'Você ouve uma ligação real até a frase em que a pessoa desliga. A gente marca esse segundo.',
    },
    {
      titulo: 'A objeção aparece do jeito que o cliente fala.',
      texto: '"Já tenho", "me manda no WhatsApp", "agora não". Você vê qual delas encerrou a conversa.',
    },
    {
      titulo: 'O erro fica na frase seguinte.',
      texto: 'Discutir o que ele já tem, mandar a cotação e esperar, ou pedir desculpa por ter ligado.',
    },
    {
      titulo: 'Essa frase é refeita na hora.',
      texto: 'Você sai com a abertura e com o que dizer quando ele falar "já tenho", para a ligação continuar.',
    },
  ],
  paraQuemSecaoTitulo: 'Essa aula é pra\nquem vai ligar.',
  paraQuemTitulo: 'É pra você',
  paraQuem: [
    'Vende saúde, seguros ou consórcio por telefone e WhatsApp.',
    'Tem cotações paradas ou clientes que atendem e desligam.',
    'Liga (ou quer ligar) para empresa, para quem tem CNPJ ou para pessoa física.',
    'Aguenta ouvir como a sua ligação soa de verdade.',
  ],
  naoEhParaTitulo: 'Não perde tempo',
  naoEhPara: [
    'Quer um texto mágico que dispense ligar.',
    'Acha que WhatsApp substitui o telefone.',
    'Veio só assistir e não vai ligar.',
  ],
  faqTitulo: 'Perguntas frequentes',
  host: {
    titulo: 'Quem conduz',
    nome: 'Rômulo Freitas',
    cargo: 'Liga ao vivo, com cliente real',
    foto: '/romulo-mentor-destrava.jpg',
    destaque: 'Eu já travei no telefone.',
    paragrafos: [
      'Passei anos desistindo antes da hora.',
      'Nesta aula eu paro ligações reais, mostro a frase que fez o cliente desligar e refaço essa frase na sua frente.',
    ],
    fatos: [
      { valor: '12+', label: 'anos vendendo' },
      { valor: `${AULA_SOCIAL_PROOF.livesYoutube}+`, label: 'lives no YouTube' },
      { valor: `${AULA_SOCIAL_PROOF.hoursLive}h+`, label: 'de ligação\nao vivo' },
    ],
  },
  stats: [
    { valor: `${AULA_SOCIAL_PROOF.livesYoutube}+`, label: 'lives no YouTube' },
    { valor: `${AULA_SOCIAL_PROOF.hoursLive}h+`, label: 'de ligação ao vivo' },
    { valor: `${AULA_SOCIAL_PROOF.pilots}+`, label: 'pessoas no WhatsApp' },
  ],
  depoimentoPrints: [],
  faq: [
    {
      pergunta: 'É pago?',
      resposta: 'Não. 100% gratuita. Sem cartão.',
    },
    {
      pergunta: 'Vai ter gravação?',
      resposta: 'Não. Essa aula não fica gravada. Quem não estiver às 20h, perdeu.',
    },
    {
      pergunta: 'Preciso ter cotações paradas?',
      resposta: 'Não. Traga o que tiver, mesmo que esteja no caderno ou no WhatsApp.',
    },
    {
      pergunta: 'Preciso ligar durante a aula?',
      resposta: 'Não. Quem quiser pode mandar no chat a abertura que usa, e ela é reescrita ao vivo.',
    },
    {
      pergunta: 'Serve para consórcio, seguros e saúde?',
      resposta: 'Sim. A ordem da ligação é a mesma. Muda a linguagem de cada um.',
    },
    {
      pergunta: 'Quanto tempo dura?',
      resposta: '1 hora e 30 minutos, a partir das 20h.',
    },
    {
      pergunta: 'O que eu recebo agora?',
      resposta: 'O link do Meet e o grupo no WhatsApp. Se acontecer qualquer imprevisto, o aviso chega lá.',
    },
  ],
  ctaFinal: {
    titulo: 'Ninguém liga por você.\nLiga você.',
    subtitulo: 'Quinta, 20h. Grátis. Google Meet. Sem gravação.',
    botao: 'QUERO O LINK GRÁTIS',
  },
  footer: {
    brand: 'Mundo Pódium',
    razao: 'Mundo Pódium LTDA',
    cnpj: '68.349.974/0001-19',
    cidade: 'Belo Horizonte, MG',
    instagramUrl: 'https://instagram.com/romulodebh',
    youtubeUrl: 'https://www.youtube.com/@mundopodium',
  },
  obrigado: {
    titulo: 'Inscrição confirmada.\nTe vejo quinta, 20h.',
    grupoMotivo: 'É nesse grupo que avisamos se o horário mudar e onde saem as próximas aulas.',
    ctaComunidade: 'ENTRAR NO GRUPO DO WHATSAPP',
    ctaAgenda: 'ADICIONAR NA AGENDA',
    meetLabel: 'Link do Google Meet',
    aviso: 'Não vai ter gravação. Se o horário mudar, o aviso chega no WhatsApp.',
    emailLine: 'Mandamos um e-mail de confirmação com o horário, o Meet e o grupo no WhatsApp.',
    copiar: 'Copiar',
    copiado: 'Copiado',
  },
  email: {
    subject: 'Sua vaga: Por que o cliente desliga, quinta às 20h',
    primeiroNome: true,
  },
};

const ARGUMENTOS_FIM_DE_ANO: Aula = {
  slug: 'argumentos-fim-de-ano',
  titulo: 'Argumentos de fim de ano: o que falar nas ligações até 18/12',
  tituloLinha1: 'Até 18/12 ainda dá pra fechar.',
  tituloLinha2: 'Se você ligar.',
  subtitulo: 'O que falar nas ligações de fim de ano.\nAula ao vivo, com ligação real e sem corte.',
  ganchoMobile: 'Até 18/12 ainda dá pra fechar. Se você ligar.',
  apoioMobile: 'Grátis. 1h30 no Meet. Sem gravação.',
  paragrafosHero: [
    'O que falar nas ligações de fim de ano. Aula ao vivo com o Rômulo Freitas, com ligação real e sem corte. Você sai com os ganchos prontos para usar amanhã cedo.',
  ],
  chips: [],
  historiasTitulo: 'O que você leva da aula.',
  historiasApoio: 'Gancho, estrutura e uma ligação de verdade.',
  historiasVideos: [],
  historias: [
    {
      nome: '',
      resultado: 'Um gancho de fim de ano que é verdade.',
      texto: 'Motivo real para ligar agora, não só para saber se ainda tem interesse.',
    },
    {
      nome: '',
      resultado: 'A estrutura da ligação.',
      texto: 'Gancho, pergunta e próximo passo. Do alô ao horário marcado.',
    },
    {
      nome: '',
      resultado: 'Ligação ao vivo.',
      texto: 'O Rômulo liga para um lead parado de verdade, na frente de todo mundo. Sem ator, sem roteiro, sem corte.',
    },
  ],
  data: '2026-11-30T20:00:00-03:00',
  duracaoMin: 90,
  plataforma: 'Google Meet',
  temGravacao: false,
  status: 'aberta',
  heroImage: '/romulo-mentor-destrava.jpg',
  ogImage: '/romulo-mentor-destrava.jpg',
  meetEnvKey: 'NEXT_PUBLIC_AULA_ARGUMENTOS_FIM_DE_ANO_MEET_URL',
  linkMeet: 'https://meet.google.com/uby-pfuc-omf',
  communityEnvKey: 'NEXT_PUBLIC_AULA_ARGUMENTOS_FIM_DE_ANO_WHATSAPP_URL',
  linkComunidade: 'https://chat.whatsapp.com/F82ZRlJ0NSf9TQ7kz03nAj',
  stickyBar: 'AO VIVO · GRÁTIS',
  eyebrow: 'AULA GRATUITA AO VIVO · CORRETORES',
  metaLine: 'Ao vivo no Meet. Sem gravação.',
  ctaLabel: 'Garantir minha vaga na aula',
  form: {
    title: 'Garanta sua vaga',
    nomeLabel: 'Nome e sobrenome',
    whatsappLabel: 'WhatsApp com DDD',
    emailLabel: 'E-mail',
    consentLabel: 'Aceito receber o link e os avisos da aula por WhatsApp e e-mail.',
    submitLabel: 'Garantir minha vaga na aula',
    microcopy: '180+ lives no YouTube · 400+ horas de ligação real transmitida',
    closedTitle: 'A aula já aconteceu.',
    closedCta: 'Entrar no grupo do WhatsApp',
    gratisPill: 'GRÁTIS',
    countdownLabel: 'Começa em',
  },
  doresTitulo: 'Pra quem é.',
  dores: [
    {
      titulo: 'É pra você',
      texto: 'Corretor de plano de saúde ou de imóveis, e também de seguro ou consórcio, com lead parado na lista.',
    },
    {
      titulo: 'Não é pra você',
      texto: 'Quem quer fórmula pronta, promessa de resultado, ou não vai ligar.',
    },
  ],
  doresFecho: 'O que eu ensino é ligação. O conteúdo técnico do seu ramo é seu. A aula junta os dois.',
  entregasTitulo: 'O que você leva da aula.',
  entregas: [
    {
      titulo: 'Um gancho de fim de ano que é verdade.',
      texto: 'Motivo real para ligar agora, não só para saber se ainda tem interesse.',
    },
    {
      titulo: 'A estrutura da ligação.',
      texto: 'Gancho, pergunta e próximo passo. Do alô ao horário marcado.',
    },
    {
      titulo: 'Ligação ao vivo.',
      texto: 'O Rômulo liga para um lead parado de verdade, na frente de todo mundo. Sem ator, sem roteiro, sem corte.',
    },
  ],
  paraQuemSecaoTitulo: 'Pra quem é',
  paraQuemTitulo: 'É pra você',
  paraQuem: [
    'Corretor de plano de saúde ou de imóveis, e também de seguro ou consórcio, com lead parado na lista.',
  ],
  naoEhParaTitulo: 'Não é pra você',
  naoEhPara: ['Quem quer fórmula pronta, promessa de resultado, ou não vai ligar.'],
  faqTitulo: 'Perguntas rápidas',
  host: {
    titulo: 'Quem conduz',
    nome: 'Rômulo Freitas',
    cargo: 'Especialista em ligação',
    foto: '/romulo-mentor-destrava.jpg',
    destaque: 'Ligação ao vivo, com cliente real do outro lado. Sem ator e sem corte.',
    paragrafos: [
      'Mais de 12 anos em vendas B2B. Sete à frente da própria operação.',
      '180+ lives e 400+ horas de ligação real no YouTube.',
    ],
    fatos: [
      { valor: '12+', label: 'anos em vendas B2B' },
      { valor: '180+', label: 'lives no YouTube' },
      { valor: '400+', label: 'horas de ligação real no YouTube' },
    ],
  },
  stats: [
    { valor: '180+', label: 'lives no YouTube' },
    { valor: '400+', label: 'horas de ligação real no YouTube' },
  ],
  depoimentoPrints: [],
  faq: [
    {
      pergunta: 'É gratuita?',
      resposta: 'Sim.',
    },
    {
      pergunta: 'Vai ter gravação?',
      resposta:
        'Não. A aula é só ao vivo. Depois de se inscrever, o Meet chega no e-mail e na tela de confirmação. O grupo avisa se o horário mudar.',
    },
    {
      pergunta: 'Serve pra quem vende plano de saúde e pra quem vende imóveis?',
      resposta:
        'Sim. A aula ensina a estrutura da ligação e como achar um gancho que seja verdadeiro no seu ramo. O conteúdo técnico do ramo é de quem vende.',
    },
    {
      pergunta: 'Preciso estar com a lista aberta?',
      resposta: 'Ajuda muito. Separe 5 leads parados e a gente trabalha em cima deles.',
    },
  ],
  ctaFinal: {
    titulo: 'A casa tá\naberta.',
    subtitulo: 'Segunda, 20h. Grátis. Google Meet. Sem gravação.',
    botao: 'Garantir minha vaga na aula',
  },
  footer: {
    brand: 'Mundo Pódium',
    razao: 'Mundo Pódium LTDA',
    cnpj: '68.349.974/0001-19',
    cidade: 'Belo Horizonte, MG',
    instagramUrl: 'https://instagram.com/romulodebh',
    youtubeUrl: 'https://www.youtube.com/@mundopodium',
  },
  obrigado: {
    titulo: 'Inscrição confirmada.\nTe vejo na segunda, 20h.',
    grupoMotivo: 'É nesse grupo que avisamos se o horário mudar e onde saem as próximas aulas.',
    ctaComunidade: 'ENTRAR NO GRUPO DO WHATSAPP',
    ctaAgenda: 'ADICIONAR NA AGENDA',
    meetLabel: 'Link do Google Meet',
    aviso: 'Não vai ter gravação. Se o horário mudar, o aviso chega no WhatsApp.',
    emailLine: 'Mandamos um e-mail de confirmação com o horário, o Meet e o grupo no WhatsApp.',
    copiar: 'Copiar',
    copiado: 'Copiado',
  },
  email: {
    subject: 'Sua vaga: Argumentos de fim de ano, segunda às 20h',
    primeiroNome: true,
  },
};

export const AULAS: Record<string, Aula> = {
  [LEAD_ANTIGO.slug]: LEAD_ANTIGO,
  [POR_QUE_O_CLIENTE_DESLIGA.slug]: POR_QUE_O_CLIENTE_DESLIGA,
  [ARGUMENTOS_FIM_DE_ANO.slug]: ARGUMENTOS_FIM_DE_ANO,
};

export function getAulaSlugs(): string[] {
  return Object.keys(AULAS);
}

export function getAulaBySlug(slug: string): Aula | null {
  return AULAS[slug] ?? null;
}

export function resolveAulaLinks(aula: Aula): Aula {
  const meetFromNamedEnv = process.env[aula.meetEnvKey]?.trim() || '';
  const communityFromNamedEnv = aula.communityEnvKey
    ? process.env[aula.communityEnvKey]?.trim() || ''
    : '';
  /** Grupo de aulas/anúncios. Nome da env legado; não é o WhatsApp da comunidade do workshop. */
  const communityFromGlobal = aula.communityEnvKey
    ? ''
    : process.env.NEXT_PUBLIC_AULA_COMMUNITY_URL?.trim() || '';

  return {
    ...aula,
    linkMeet: meetFromNamedEnv || aula.linkMeet,
    linkComunidade: communityFromNamedEnv || communityFromGlobal || aula.linkComunidade,
  };
}

export function isAulaEncerrada(aula: Aula, now: Date = new Date()): boolean {
  if (aula.status === 'encerrada') return true;
  return now.getTime() >= new Date(aula.data).getTime();
}

/** "Hoje, 20:30" no dia da aula; senão data civil em America/Sao_Paulo. */
export function getAulaQuandoLabel(aula: Aula, now: Date = new Date()): string {
  return formatAulaQuandoLabel(aula.data, now);
}
