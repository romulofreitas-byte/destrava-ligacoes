import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { ArgumentosFimDeAnoPage } from '@/components/argumentos-fim-de-ano/ArgumentosFimDeAnoPage';
import { ARGUMENTOS_SLUG } from '@/components/argumentos-fim-de-ano/constants';
import { getAulaBySlug, resolveAulaLinks } from '@/content/aulas';
import { WORKSHOP_PUBLIC_SITE_URL } from '@/lib/constants';

/** WhatsApp e o Facebook não montam prévia em página com noindex. O Google continua noindex. */
const PREVIEW_BOT =
  /facebookexternalhit|facebot|whatsapp|twitterbot|linkedinbot|slackbot|telegrambot|discordbot|pinterest|embedly|redditbot/i;

export const dynamic = 'force-dynamic';

export function generateMetadata(): Metadata {
  const aula = getAulaBySlug(ARGUMENTOS_SLUG);
  const title = 'Argumentos de fim de ano | Mundo Pódium';
  const description =
    'O que falar nas ligações de fim de ano. Aula gratuita ao vivo com o Rômulo Freitas. Sem gravação.';
  const url = `${WORKSHOP_PUBLIC_SITE_URL}/aula/${ARGUMENTOS_SLUG}`;
  const ogImage = `${WORKSHOP_PUBLIC_SITE_URL}${aula?.ogImage || '/romulo-mentor-destrava.jpg'}`;
  const userAgent = headers().get('user-agent') || '';
  const previewBot = PREVIEW_BOT.test(userAgent);

  return {
    title,
    description,
    keywords: [],
    robots: previewBot ? { index: true, follow: true } : { index: false, follow: false },
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: 'Mundo Pódium',
      locale: 'pt_BR',
      type: 'website',
      images: [{ url: ogImage, width: 1200, height: 630, alt: 'Rômulo Freitas' }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  };
}

export default function Page() {
  const aula = getAulaBySlug(ARGUMENTOS_SLUG);
  if (!aula) notFound();

  const resolved = resolveAulaLinks(aula);

  return (
    <ArgumentosFimDeAnoPage
      initialNow={new Date().toISOString()}
      inicio={resolved.data}
      duracaoMin={resolved.duracaoMin}
      grupoUrl={resolved.linkComunidade}
    />
  );
}
