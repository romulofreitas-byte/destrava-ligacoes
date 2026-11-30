import assert from 'node:assert/strict';
import { test } from 'node:test';
import { wdl } from '../config/workshop-corretores.ts';
import { resolveOfertaCorretores } from './workshop-corretores-estado.ts';

function oferta(iso: string, extra?: { forcar?: string; permitir?: boolean }) {
  return resolveOfertaCorretores({
    now: new Date(iso),
    estadoForcado: extra?.forcar,
    permitirForcar: extra?.permitir,
  });
}

test('até 30/11 23h59 a página mostra R$ 697', () => {
  const result = oferta(wdl.fases.promoAteISO);
  assert.equal(result.estado, 'promo');
  assert.equal(result.precoLabel, 'R$ 697');
  assert.equal(result.precoCheio, 'R$ 1.497');
  assert.equal(result.amountBRL, 697);
  assert.equal(result.checkoutUrl, wdl.checkoutPromo);
  assert.equal(result.rotulo, 'Preço da aula, só hoje');
  assert.equal(result.fimIso, wdl.fases.promoAteISO);
});

test('01/12 00:00 abre o preço regular', () => {
  const result = oferta('2026-12-01T00:00:00-03:00');
  assert.equal(result.estado, 'regular');
  assert.equal(result.precoLabel, 'R$ 897');
  assert.equal(result.precoCheio, 'R$ 1.497');
  assert.equal(result.amountBRL, 897);
  assert.equal(result.checkoutUrl, wdl.checkoutRegular);
  assert.match(result.rotulo, /13h/);
  assert.equal(result.fimIso, wdl.fases.regularAteISO);
});

test('02/12 13h ainda está aberto e 13h00:01 encerra', () => {
  assert.equal(oferta(wdl.fases.regularAteISO).estado, 'regular');
  assert.equal(oferta('2026-12-02T13:00:01-03:00').estado, 'encerrada');
  const fechado = oferta('2026-12-02T13:00:01-03:00');
  assert.equal(fechado.precoLabel, null);
  assert.equal(fechado.checkoutUrl, null);
  assert.match(fechado.rotulo, /lista da próxima/);
  assert.match(fechado.whatsappUrl, /wa\.me\/5531953491412/);
});

test('query de estado só vale quando permitido', () => {
  const bloqueado = oferta('2026-12-01T10:00:00-03:00', {
    forcar: 'encerrada',
    permitir: false,
  });
  assert.equal(bloqueado.estado, 'regular');
  assert.equal(bloqueado.simulado, false);

  const liberado = oferta('2026-12-01T10:00:00-03:00', {
    forcar: 'promo',
    permitir: true,
  });
  assert.equal(liberado.estado, 'promo');
  assert.equal(liberado.simulado, true);
  assert.equal(liberado.precoLabel, 'R$ 697');
});
