'use client';

import { useEffect, useState } from 'react';
import { resolveWorkshopSale, type WorkshopSale } from '@/lib/constants';

/** Preço, link e prazo da fase vigente. Atualiza se a página ficar aberta na virada. */
export function useWorkshopSale(): WorkshopSale {
  const [sale, setSale] = useState(() => resolveWorkshopSale());

  useEffect(() => {
    const tick = () => setSale(resolveWorkshopSale());
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  return sale;
}

export function useWorkshopSalesOpen(): boolean {
  return useWorkshopSale().open;
}
