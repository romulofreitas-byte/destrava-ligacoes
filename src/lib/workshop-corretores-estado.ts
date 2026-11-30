import { wdl } from '../config/workshop-corretores.ts';

export type EstadoCorretores = 'promo' | 'regular' | 'encerrada';

export type OfertaCorretores = {
  estado: EstadoCorretores;
  precoLabel: string | null;
  precoCheio: string | null;
  amountBRL: number | null;
  rotulo: string;
  urgencia: string[];
  contagemLegenda: string | null;
  fimIso: string | null;
  pixLinhas: string[];
  checkoutUrl: string | null;
  ctaEnabled: boolean;
  onda: 1 | 2 | null;
  simulado: boolean;
  whatsappUrl: string;
};

export type ResolverOfertaInput = {
  now: Date;
  estadoForcado?: string | null;
  permitirForcar?: boolean;
};

const PIX = ['Pix, boleto ou cartão.'];

export function whatsappListaUrl(): string {
  const texto = encodeURIComponent(wdl.whatsapp.mensagem);
  return `https://wa.me/${wdl.whatsapp.numero}?text=${texto}`;
}

function horaCurta(valor: string): string {
  const [hora, minuto] = valor.split(':');
  if (minuto === '00') return `${Number(hora)}h`;
  return `${Number(hora)}h${minuto}`;
}

function diaLegivel(diaISO: string): string {
  const data = new Date(`${diaISO}T12:00:00-03:00`);
  const semana = new Intl.DateTimeFormat('pt-BR', {
    weekday: 'long',
    timeZone: wdl.fuso,
  })
    .format(data)
    .replace('-feira', '');
  const [ano, mes, dia] = diaISO.split('-');
  void ano;
  const nome = semana.charAt(0).toUpperCase() + semana.slice(1);
  return `${nome} ${dia}/${mes}`;
}

export function linhaDatasModulos(): string {
  const [primeiro, segundo] = wdl.modulos;
  const horas = `${horaCurta(primeiro.inicio)} às ${horaCurta(primeiro.fim)}`;
  const gravacao = wdl.inclui.gravacao ? ' · ao vivo, com gravação' : ' · ao vivo';
  return `${diaLegivel(primeiro.diaISO)} e ${diaLegivel(segundo.diaISO).toLowerCase()} · ${horas}${gravacao}`;
}

export function faseNoInstante(now: Date): EstadoCorretores {
  if (now.getTime() <= new Date(wdl.fases.promoAteISO).getTime()) return 'promo';
  if (now.getTime() <= new Date(wdl.fases.regularAteISO).getTime()) return 'regular';
  return 'encerrada';
}

function estadoForcadoValido(value: string | null | undefined): EstadoCorretores | null {
  if (value === 'promo' || value === 'regular' || value === 'encerrada' || value === 'encerrado') {
    return value === 'encerrado' ? 'encerrada' : value;
  }
  return null;
}

export function resolveOfertaCorretores(input: ResolverOfertaInput): OfertaCorretores {
  const forcado = input.permitirForcar ? estadoForcadoValido(input.estadoForcado) : null;
  const estado = forcado ?? faseNoInstante(input.now);
  const whatsappUrl = whatsappListaUrl();

  if (estado === 'encerrada') {
    return {
      estado,
      precoLabel: null,
      precoCheio: null,
      amountBRL: null,
      rotulo: 'A turma começou. Entre na lista da próxima.',
      urgencia: [],
      contagemLegenda: null,
      fimIso: null,
      pixLinhas: [],
      checkoutUrl: null,
      ctaEnabled: true,
      onda: null,
      simulado: Boolean(forcado),
      whatsappUrl,
    };
  }

  const promo = estado === 'promo';
  return {
    estado,
    precoLabel: promo ? wdl.precoPromo : wdl.precoCheio,
    precoCheio: promo ? wdl.precoCheio : null,
    amountBRL: promo ? 697 : 897,
    rotulo: promo
      ? 'Preço da aula, só hoje'
      : 'Fecha quarta, às 18h30. O primeiro módulo começa às 19h.',
    urgencia: [],
    contagemLegenda: promo ? 'Esse preço acaba em' : 'As inscrições fecham em',
    fimIso: promo ? wdl.fases.promoAteISO : wdl.fases.regularAteISO,
    pixLinhas: PIX,
    checkoutUrl: promo ? wdl.checkoutPromo : wdl.checkoutRegular,
    ctaEnabled: true,
    onda: promo ? 1 : 2,
    simulado: Boolean(forcado),
    whatsappUrl,
  };
}
