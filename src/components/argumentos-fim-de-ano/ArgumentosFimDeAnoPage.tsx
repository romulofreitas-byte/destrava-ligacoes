'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { FormEvent, useEffect, useId, useRef, useState } from 'react';
import {
  ARGUMENTOS_SLUG,
  ENTREGAS,
  FAQ,
  INSTAGRAM_URL,
  RAMOS,
  SUPORTE_WHATSAPP_URL,
  YOUTUBE_URL,
  detalhesAula,
  estadoDaAula,
  type EstadoAula,
  type Ramo,
} from '@/components/argumentos-fim-de-ano/constants';
import { maskBrazilianWhatsApp, validateBrazilianWhatsApp, validateFullName } from '@/lib/phone';

type FieldKey = 'nome' | 'whatsapp' | 'email' | 'ramo' | 'consentimento' | 'form';
type FieldErrors = Partial<Record<FieldKey, string>>;

type Props = {
  initialNow: string;
  inicio: string;
  duracaoMin: number;
  grupoUrl: string;
};

function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

function pad(value: number): string {
  return String(value).padStart(2, '0');
}

function timeLeft(inicioISO: string, now: Date) {
  const diff = Math.max(0, new Date(inicioISO).getTime() - now.getTime());
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff % 86_400_000) / 3_600_000),
    minutes: Math.floor((diff % 3_600_000) / 60_000),
    seconds: Math.floor((diff % 60_000) / 1000),
  };
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1 text-sm text-red-400">
      {message}
    </p>
  );
}

function FaqList() {
  const baseId = useId();
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="space-y-3">
      {FAQ.map((item, index) => {
        const expanded = open === index;
        const panelId = `${baseId}-panel-${index}`;
        const buttonId = `${baseId}-button-${index}`;
        return (
          <div key={item.pergunta} className="aula-panel overflow-hidden">
            <h3>
              <button
                id={buttonId}
                type="button"
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-bold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpen(expanded ? null : index)}
              >
                {item.pergunta}
                <span aria-hidden="true" className="text-yellow-400">
                  {expanded ? '−' : '+'}
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={expanded ? 'grid grid-rows-[1fr]' : 'grid grid-rows-[0fr]'}
            >
              <div className="min-h-0 overflow-hidden">
                <p className={`px-5 text-sm leading-relaxed text-gray-300 ${expanded ? 'visible pb-4' : 'invisible pb-0'}`}>
                  {item.resposta}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function ArgumentosFimDeAnoPage({ initialNow, inicio, duracaoMin, grupoUrl }: Props) {
  const router = useRouter();
  const formId = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const submittingRef = useRef(false);
  const [nowIso, setNowIso] = useState(initialNow);
  const [nome, setNome] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [ramo, setRamo] = useState<Ramo | ''>('');
  const [consentimento, setConsentimento] = useState(false);
  const [website, setWebsite] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [showSticky, setShowSticky] = useState(false);

  const now = new Date(nowIso);
  const estado: EstadoAula = estadoDaAula(inicio, duracaoMin, now);
  const detalhes = detalhesAula(inicio, duracaoMin);
  const left = timeLeft(inicio, now);
  const phoneValid = validateBrazilianWhatsApp(whatsapp).ok;
  const encerrada = estado === 'encerrada';

  useEffect(() => {
    const id = window.setInterval(() => setNowIso(new Date().toISOString()), 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const form = document.getElementById('cadastro');
    if (!form || encerrada) {
      setShowSticky(false);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowSticky(entry ? !entry.isIntersecting : false);
      },
      { threshold: 0.15 }
    );
    observer.observe(form);
    return () => observer.disconnect();
  }, [encerrada]);

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => {
      document.getElementById(`${formId}-nome`)?.focus({ preventScroll: true });
    }, 400);
  };

  const validateClient = (): FieldErrors => {
    const next: FieldErrors = {};
    const nameCheck = validateFullName(nome);
    if (!nameCheck.ok) next.nome = nameCheck.error;
    const phoneCheck = validateBrazilianWhatsApp(whatsapp);
    if (!phoneCheck.ok) next.whatsapp = phoneCheck.error;
    if (!email.trim()) next.email = 'Informe um e-mail.';
    else if (!isEmail(email)) next.email = 'E-mail inválido.';
    if (!ramo) next.ramo = 'Escolha o ramo.';
    if (!consentimento) next.consentimento = 'É preciso aceitar para receber o link da aula.';
    return next;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submittingRef.current || encerrada) return;

    const nextErrors = validateClient();
    setErrors(nextErrors);
    const firstInvalid = (['nome', 'whatsapp', 'email', 'ramo', 'consentimento'] as const).find((key) => nextErrors[key]);
    if (firstInvalid) {
      document.getElementById(`${formId}-${firstInvalid}`)?.focus();
      return;
    }

    submittingRef.current = true;
    setSubmitting(true);
    setErrors({});

    try {
      const response = await fetch('/api/inscricao', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nome: nome.trim(),
          whatsapp,
          email: email.trim(),
          slug: ARGUMENTOS_SLUG,
          consentimento,
          ramo,
          website,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        redirectTo?: string;
        fieldErrors?: FieldErrors;
      } | null;

      if (response.status === 400) {
        setErrors(data?.fieldErrors ?? { form: data?.error || 'Dados inválidos.' });
        return;
      }

      if (response.status === 429) {
        setErrors({ form: 'Muitas tentativas. Espere um minuto e tente de novo.' });
        return;
      }

      if (!response.ok || !data?.ok) {
        setErrors({
          form: data?.error || 'Não conseguimos salvar agora. Seus dados continuam aqui. Tente de novo.',
        });
        return;
      }

      const dest = data.redirectTo || `/aula/${ARGUMENTOS_SLUG}/obrigado`;
      router.push(dest.includes('?') ? `${dest}&inscrito=1` : `${dest}?inscrito=1`);
    } catch {
      setErrors({
        form: 'Não conseguimos salvar agora. Seus dados continuam aqui. Tente de novo.',
      });
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  };

  const kicker = estado === 'aoVivo' ? 'AO VIVO AGORA · CORRETORES' : 'AULA GRATUITA AO VIVO · CORRETORES';
  const subtitulo =
    estado === 'aoVivo'
      ? 'A aula já começou. Se inscreva e entre pelo grupo agora.'
      : estado === 'encerrada'
        ? 'Entra no grupo pra receber a próxima.'
        : 'O que falar nas ligações de fim de ano. Aula ao vivo com o Rômulo Freitas, com ligação real e sem corte. Você sai com os ganchos prontos para usar amanhã cedo.';

  const countdownUnits = [
    ...(left.days > 0 ? [{ label: 'dias', value: pad(left.days) }] : []),
    { label: 'horas', value: pad(left.hours) },
    { label: 'min', value: pad(left.minutes) },
    { label: 'seg', value: pad(left.seconds) },
  ];

  return (
    <div className={`sala-fit flex min-h-dvh flex-col ${encerrada ? '' : 'pb-24 lg:pb-0'}`}>
      <style>{`
        .sala-fit .sala-input {
          border-radius: 1rem;
          padding-top: 0.7rem;
          padding-bottom: 0.7rem;
        }
        @keyframes sala-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(18px); }
        }
        .sala-orb { animation: sala-float 9s ease-in-out infinite; }
      `}</style>

      <div className="relative flex w-full min-w-0 flex-col overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="sala-orb absolute left-[-8%] top-24 h-72 w-72 rounded-full bg-teal-400/25 blur-3xl" />
          <div className="sala-orb absolute right-[-6%] top-[28rem] h-80 w-80 rounded-full bg-violet-500/25 blur-3xl" style={{ animationDelay: '-3s' }} />
          <div className="sala-orb absolute left-[30%] top-[52rem] h-72 w-72 rounded-full bg-rose-400/20 blur-3xl" style={{ animationDelay: '-6s' }} />
        </div>

        <header className="relative order-1 mx-auto flex w-full min-w-0 max-w-3xl flex-col items-center px-4 pb-2 pt-8 text-center sm:pt-10">
          <Image
            src="/logos-mundo-podium/logo_horizontal_claro.png"
            alt="Mundo Pódium"
            width={132}
            height={30}
            priority
            className="mb-6 h-7 w-auto opacity-90"
          />
          <p className="inline-flex items-center gap-2 rounded-full bg-yellow-400 px-3 py-1 text-[11px] font-black uppercase tracking-wide text-gray-900">
            {estado !== 'encerrada' ? <span className="aula-pulse" aria-hidden="true" /> : null}
            {kicker}
          </p>
          <h1 className="mt-5 w-full text-[1.7rem] font-bold leading-[1.05] text-white sm:text-5xl lg:text-6xl">
            {encerrada ? (
              'A aula já aconteceu.'
            ) : (
              <>
                <span className="block">
                  Até 18/12 ainda dá
                  <br className="sm:hidden" /> pra fechar.
                </span>
                <span className="block">
                  Se você <span className="text-yellow-400">ligar</span>.
                </span>
              </>
            )}
          </h1>
          <p className="mt-4 w-full max-w-xl text-base leading-relaxed text-gray-100 sm:text-lg">{subtitulo}</p>
          {estado === 'aoVivo' ? (
            <a
              href={grupoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 text-sm font-bold text-yellow-400 underline underline-offset-2"
            >
              Entrar no grupo
            </a>
          ) : null}
          {estado === 'antes' ? (
            <>
              <p className="mt-4 w-full max-w-xl text-sm font-bold leading-relaxed text-white">{detalhes.linha}</p>
              <ul className="mt-4 flex w-full flex-wrap justify-center gap-2">
                {detalhes.chips.map((chip) => (
                  <li
                    key={chip}
                    className="rounded-full border border-teal-300/40 bg-teal-400/10 px-3 py-1 text-xs font-bold text-teal-200"
                  >
                    {chip}
                  </li>
                ))}
              </ul>
              <div
                className="mt-5 flex flex-wrap items-center justify-center gap-1.5"
                role="timer"
                aria-live="off"
                aria-label="Tempo até o início da aula"
              >
                {countdownUnits.map((unit) => (
                  <div
                    key={unit.label}
                    className="flex min-w-[3.25rem] flex-col items-center rounded-lg border border-yellow-400/20 bg-gray-950/70 px-2 py-2"
                  >
                    <span className="text-base font-bold tabular-nums leading-none text-yellow-400 sm:text-xl">{unit.value}</span>
                    <span className="mt-0.5 text-[9px] uppercase tracking-wide text-gray-400">{unit.label}</span>
                  </div>
                ))}
              </div>
            </>
          ) : null}
          <p className="mt-4 w-full text-xs leading-relaxed text-gray-300">
            180+ lives no YouTube · 400+ horas de ligação real transmitida
          </p>
        </header>

        <div
          id="cadastro"
          className="relative z-10 order-2 mx-auto mt-8 w-[calc(100%-2rem)] min-w-0 max-w-xl scroll-mt-6 rounded-[2rem] border border-white/15 bg-gray-950/80 p-4 text-left shadow-2xl shadow-violet-500/10 sm:p-6"
        >
          {encerrada ? (
            <div className="text-center">
              <h2 className="text-2xl font-bold text-white">A aula já aconteceu.</h2>
              <p className="mt-3 text-sm leading-relaxed text-gray-100">Entra no grupo pra receber a próxima.</p>
              <div className="mt-6 space-y-3">
                <a href={grupoUrl} target="_blank" rel="noopener noreferrer" className="aula-cta">
                  Entrar no grupo
                </a>
                <a
                  href={SUPORTE_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center rounded-full border-2 border-white px-5 py-3.5 text-sm font-bold text-white hover:bg-white hover:text-gray-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
                >
                  Falar no WhatsApp
                </a>
                <a
                  href={YOUTUBE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center rounded-full border-2 border-yellow-400 px-5 py-3.5 text-sm font-bold text-yellow-400 hover:bg-yellow-400 hover:text-gray-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
                >
                  Ver as lives no YouTube
                </a>
              </div>
            </div>
          ) : (
            <form
              ref={formRef}
              className="space-y-4"
              method="post"
              action="/api/inscricao"
              onSubmit={handleSubmit}
              noValidate
              aria-busy={submitting}
            >
              <p className="text-sm leading-relaxed text-gray-100">
                Nome, WhatsApp, e-mail e ramo. O Meet chega no e-mail.
              </p>
              <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
                <label htmlFor={`${formId}-website`}>Website</label>
                <input
                  id={`${formId}-website`}
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(event) => setWebsite(event.target.value)}
                />
              </div>

              <div>
                <label htmlFor={`${formId}-nome`} className="mb-1 block text-sm font-bold text-gray-300">
                  Nome e sobrenome
                </label>
                <input
                  id={`${formId}-nome`}
                  name="nome"
                  type="text"
                  autoComplete="name"
                  required
                  value={nome}
                  onChange={(event) => setNome(event.target.value)}
                  className="aula-input sala-input"
                  aria-invalid={Boolean(errors.nome)}
                  aria-describedby={errors.nome ? `${formId}-nome-error` : undefined}
                />
                <FieldError id={`${formId}-nome-error`} message={errors.nome} />
              </div>

              <div>
                <label htmlFor={`${formId}-whatsapp`} className="mb-1 block text-sm font-bold text-gray-300">
                  WhatsApp com DDD
                </label>
                <div className="relative">
                  <input
                    id={`${formId}-whatsapp`}
                    name="whatsapp"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel"
                    required
                    placeholder="(00) 00000-0000"
                    value={whatsapp}
                    onChange={(event) => setWhatsapp(maskBrazilianWhatsApp(event.target.value))}
                    className={`aula-input sala-input pr-10 ${phoneValid ? 'border-green-500/70' : ''}`}
                    aria-invalid={Boolean(errors.whatsapp)}
                    aria-describedby={errors.whatsapp ? `${formId}-whatsapp-error` : undefined}
                  />
                  {phoneValid ? (
                    <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-green-400" aria-hidden="true">
                      ✓
                    </span>
                  ) : null}
                </div>
                <FieldError id={`${formId}-whatsapp-error`} message={errors.whatsapp} />
              </div>

              <div>
                <label htmlFor={`${formId}-email`} className="mb-1 block text-sm font-bold text-gray-300">
                  E-mail
                </label>
                <input
                  id={`${formId}-email`}
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="aula-input sala-input"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? `${formId}-email-error` : undefined}
                />
                <FieldError id={`${formId}-email-error`} message={errors.email} />
              </div>

              <div>
                <label htmlFor={`${formId}-ramo`} className="mb-1 block text-sm font-bold text-gray-300">
                  Ramo
                </label>
                <select
                  id={`${formId}-ramo`}
                  name="ramo"
                  required
                  value={ramo}
                  onChange={(event) => setRamo(event.target.value as Ramo | '')}
                  className="aula-input sala-input"
                  aria-invalid={Boolean(errors.ramo)}
                  aria-describedby={errors.ramo ? `${formId}-ramo-error` : undefined}
                >
                  <option value="">Selecione</option>
                  {RAMOS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
                <FieldError id={`${formId}-ramo-error`} message={errors.ramo} />
              </div>

              <div>
                <label htmlFor={`${formId}-consentimento`} className="flex items-start gap-3 text-left text-sm leading-snug text-gray-300">
                  <input
                    id={`${formId}-consentimento`}
                    name="consentimento"
                    type="checkbox"
                    checked={consentimento}
                    onChange={(event) => setConsentimento(event.target.checked)}
                    className="mt-1 h-4 w-4 shrink-0 accent-yellow-400"
                    aria-invalid={Boolean(errors.consentimento)}
                    aria-describedby={errors.consentimento ? `${formId}-consent-error` : undefined}
                  />
                  <span>
                    Aceito receber o link e os avisos da aula por WhatsApp e e-mail.{' '}
                    <a href="/privacidade" className="font-bold text-yellow-400 underline underline-offset-2">
                      Política de Privacidade
                    </a>
                  </span>
                </label>
                <FieldError id={`${formId}-consent-error`} message={errors.consentimento} />
              </div>

              <div aria-live="polite">
                {errors.form ? (
                  <p className="text-sm text-red-400" role="alert">
                    {errors.form}
                  </p>
                ) : null}
              </div>

              <button type="submit" className="aula-cta" disabled={submitting}>
                {submitting ? 'Enviando…' : 'Garantir minha vaga na aula'}
              </button>
              <p className="text-sm leading-relaxed text-gray-300">
                180+ lives no YouTube · 400+ horas de ligação real transmitida
              </p>
            </form>
          )}
        </div>

        {!encerrada ? (
          <section className="relative order-3 mx-auto mt-16 max-w-3xl px-4" aria-labelledby="o-que-leva">
            <h2 id="o-que-leva" className="text-center text-2xl font-bold leading-tight text-white sm:text-3xl">
              O que você leva da aula
            </h2>
            <ul className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
              {ENTREGAS.map((item) => (
                <li key={item.titulo} className="rounded-2xl border border-white/10 bg-white/5 p-5 text-left">
                  <span aria-hidden="true" className="mb-3 block h-1.5 w-10 rounded-full bg-yellow-400" />
                  <p className="text-base font-bold text-white">{item.titulo}</p>
                  <p className="mt-2 text-sm leading-relaxed text-gray-100">{item.texto}</p>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section className="relative order-3 mx-auto mt-16 max-w-3xl px-4" aria-labelledby="pra-quem">
          <h2 id="pra-quem" className="text-center text-2xl font-bold leading-tight text-white sm:text-3xl">
            Pra quem é
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
            <article className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <h3 className="text-base font-bold text-white">É pra você</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-100">
                Corretor de plano de saúde ou de imóveis, e também de seguro ou consórcio, com lead parado na lista.
              </p>
            </article>
            <article className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <h3 className="text-base font-bold text-white">Não é pra você</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-100">
                Quem quer fórmula pronta, promessa de resultado, ou não vai ligar.
              </p>
            </article>
          </div>
          <p className="mx-auto mt-5 max-w-xl text-center text-sm leading-relaxed text-gray-300">
            O que eu ensino é ligação. O conteúdo técnico do seu ramo é seu. A aula junta os dois.
          </p>
        </section>

        <section className="relative order-3 mx-auto mt-16 grid max-w-3xl gap-6 px-4 sm:grid-cols-[12rem_1fr] sm:items-center" aria-labelledby="quem-conduz">
          <Image
            src="/romulo-mentor-destrava.jpg"
            alt="Rômulo Freitas"
            width={480}
            height={600}
            className="h-56 w-full rounded-3xl object-cover object-top sm:h-72"
          />
          <div>
            <h2 id="quem-conduz" className="text-2xl font-bold leading-tight text-white sm:text-3xl">
              Quem conduz
            </h2>
            <p className="mt-2 text-sm font-bold text-yellow-400">Rômulo Freitas · Especialista em ligação</p>
            <p className="mt-4 text-sm leading-relaxed text-gray-100">
              Mais de 12 anos em vendas B2B. Sete à frente da própria operação.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-gray-100">
              Ligação ao vivo, com cliente real do outro lado. Sem ator e sem corte.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-gray-100">180+ lives e 400+ horas de ligação real no YouTube.</p>
          </div>
        </section>

        <section className="relative order-3 mx-auto mt-16 max-w-3xl space-y-5 px-4" aria-labelledby="faq">
          <h2 id="faq" className="text-center text-3xl font-bold leading-tight text-white">
            Perguntas rápidas
          </h2>
          <FaqList />
        </section>

        {!encerrada ? (
          <section className="order-3 mx-auto w-full max-w-3xl px-4 py-16 text-center">
            <h2 className="text-[1.85rem] font-bold leading-tight text-white sm:text-4xl">
              A casa tá <span className="text-yellow-400">aberta</span>.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-gray-100">Grátis. Google Meet. Sem gravação.</p>
            <button type="button" className="aula-cta mx-auto mt-8 max-w-sm" onClick={scrollToForm}>
              Garantir minha vaga na aula
            </button>
          </section>
        ) : (
          <div className="order-3 h-10" />
        )}
      </div>

      <footer className="mt-auto flex flex-col items-center gap-3 border-t border-yellow-400/20 px-4 py-6 text-center">
        <Image
          src="/logos-mundo-podium/logo_horizontal_claro.png"
          alt="Mundo Pódium"
          width={120}
          height={28}
          className="h-6 w-auto"
        />
        <p className="text-xs leading-relaxed text-gray-400">
          Mundo Pódium LTDA · CNPJ 68.349.974/0001-19 · Belo Horizonte, MG
        </p>
        <nav className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-gray-300">
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400">
            Instagram
          </a>
          <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400">
            YouTube
          </a>
          <a href="/privacidade" className="hover:text-yellow-400">
            Política de Privacidade
          </a>
          <a href={SUPORTE_WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400">
            WhatsApp
          </a>
        </nav>
      </footer>

      {showSticky ? (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-yellow-400/40 bg-gray-950/95 px-4 pt-3 shadow-[0_-12px_40px_rgba(0,0,0,0.45)] backdrop-blur-md lg:hidden pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <button type="button" className="aula-cta" onClick={scrollToForm}>
            Garantir minha vaga
          </button>
        </div>
      ) : null}
    </div>
  );
}
