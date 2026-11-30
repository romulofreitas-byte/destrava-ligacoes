export const wdl = {
  nome: 'Workshop Destrava Ligações',
  publico: 'Corretores',
  modulos: [
    { n: 1, diaISO: '2026-12-02', inicio: '19:00', fim: '22:30', tipo: 'conceitual' as const },
    { n: 2, diaISO: '2026-12-03', inicio: '19:00', fim: '22:30', tipo: 'simulações' as const },
  ],
  fuso: 'America/Sao_Paulo',

  precoCheio: 'R$ 1.497',
  precoRegular: 'R$ 897',
  precoPromo: 'R$ 697',
  fases: {
    promoAteISO: '2026-11-30T23:59:59-03:00',
    regularAteISO: '2026-12-02T13:00:00-03:00',
  },
  checkoutPromo: 'https://www.asaas.com/000/c/6hgu3uxlj0t5i5de',
  checkoutRegular: 'https://www.asaas.com/000/c/naohn656sa5ymlpk',

  inclui: {
    gravacao: true,
    plataformaDias: 0,
    gridDias: 30,
  },
  garantia: null as string | null,

  whatsapp: {
    numero: '5531953491412',
    mensagem: 'Oi! Quero entrar na lista da próxima turma do Workshop Destrava Ligações.',
  },

  numeros: { lives: '180+', horasLigacaoReal: '400+', fonte: 'YouTube', anosVendas: '+12' },
  empresa: { razao: 'Mundo Pódium LTDA', cnpj: '68.349.974/0001-19', cidade: 'Belo Horizonte, MG' },
  ga4Id: 'TODO',
  metaPixelId: 'TODO',
};
