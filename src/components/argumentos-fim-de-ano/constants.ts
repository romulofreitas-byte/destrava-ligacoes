export const ARGUMENTOS_SLUG = 'argumentos-fim-de-ano';

export const RAMOS = ['Plano de saúde', 'Imóveis', 'Seguros', 'Consórcio', 'Outro'] as const;

export type Ramo = (typeof RAMOS)[number];

export const YOUTUBE_URL = 'https://www.youtube.com/@mundopodium';

export const INSTAGRAM_URL = 'https://instagram.com/romulodebh';

export const SUPORTE_WHATSAPP_URL = `https://wa.me/5531953491412?text=${encodeURIComponent(
  'Oi! Tenho uma dúvida sobre a aula gratuita de fim de ano.',
)}`;

export const ENTREGAS = [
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
] as const;

export const FAQ = [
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
] as const;

export type EstadoAula = 'antes' | 'aoVivo' | 'encerrada';

export function estadoDaAula(inicioISO: string, duracaoMin: number, now: Date): EstadoAula {
  const start = new Date(inicioISO).getTime();
  const end = start + duracaoMin * 60_000;
  const t = now.getTime();
  if (Number.isNaN(start)) return 'antes';
  if (t < start) return 'antes';
  if (t < end) return 'aoVivo';
  return 'encerrada';
}

export function detalhesAula(inicioISO: string, duracaoMin: number): { linha: string; chips: string[] } {
  const start = new Date(inicioISO);
  const weekday = new Intl.DateTimeFormat('pt-BR', {
    weekday: 'long',
    timeZone: 'America/Sao_Paulo',
  }).format(start);
  const shortWeek = weekday.replace('-feira', '');
  const diaSemana = shortWeek.charAt(0).toUpperCase() + shortWeek.slice(1);
  const dia = new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    timeZone: 'America/Sao_Paulo',
  }).format(start);
  const time = new Intl.DateTimeFormat('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
    timeZone: 'America/Sao_Paulo',
  }).format(start);
  const hora = time.endsWith(':00') ? `${time.slice(0, 2)}h` : time.replace(':', 'h');
  const hours = Math.floor(duracaoMin / 60);
  const minutes = duracaoMin % 60;
  const duracao = minutes === 0 ? `${hours}h` : `${hours}h${String(minutes).padStart(2, '0')}`;

  return {
    linha: `${diaSemana}, ${dia} · ${hora} (horário de Brasília) · ${duracao} · Ao vivo no Meet · Sem gravação`,
    chips: [hora, duracao, 'Ao vivo no Meet', 'Sem gravação'],
  };
}
