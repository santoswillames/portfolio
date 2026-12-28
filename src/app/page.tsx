import {
  ArrowUpRight,
  Github,
  MessageCircle,
  Instagram,
  Linkedin,
  Youtube,
} from 'lucide-react'
import type { Metadata } from 'next'
import { JetBrains_Mono as JetBrainsMono, Manrope } from 'next/font/google'
import Image from 'next/image'

import avatar from '@/public/avatar-devwill.png'

const manrope = Manrope({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
})

const mono = JetBrainsMono({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500'],
})

// Link do produto: a landing repassa os parâmetros UTM para o checkout.
const DEV_READY_URL =
  'https://ready.devwill.dev/?utm_source=instagram&utm_medium=social&utm_content=link_in_bio'

// Treinamento Da Ideia ao Negócio: a landing repassa os parâmetros UTM para o checkout.
const TREINAMENTO_URL =
  'https://treinamento.devwill.dev/?utm_source=instagram&utm_medium=social&utm_content=link_in_bio'

const treinamentoTopics = [
  'Descobrir',
  'Validar',
  'Construir',
  'Prospectar',
  'Monetizar',
]

// Consultoria: abre o WhatsApp com a mensagem já escrita.
const WHATSAPP_NUMBER = '5535998297078'
const WHATSAPP_MESSAGE =
  'Olá, Will! Vim pelo devwill.dev e quero saber mais sobre a consultoria de IA com Claude para a minha empresa.'
const CONSULTORIA_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`

const consultoriaTopics = [
  'Automação de processos',
  'Claude para o time',
  'Agentes e integrações',
]

const socials = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/devwill.dev/',
    icon: Instagram,
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/@devwilldev?sub_confirmation=1',
    icon: Youtube,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/santoswillames',
    icon: Github,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/willames-santos-a26172126/',
    icon: Linkedin,
  },
]

export const metadata: Metadata = {
  title: { absolute: 'Dev Will | Tecnologia, IA e Negócios' },
  description:
    'Engenheiro de Software construindo uma empresa com IA. Aprenda a transformar problemas reais em software e negócio com o treinamento Da Ideia ao Negócio.',
  openGraph: {
    title: 'Dev Will | Tecnologia, IA e Negócios',
    description:
      'Problemas reais viram software. Software vira negócio. Eu mostro como, com IA.',
    url: 'https://devwill.dev',
    siteName: 'devwill.dev',
    locale: 'pt_BR',
    type: 'website',
  },
}

export default function Home() {
  return (
    <div
      className={`${manrope.className} min-h-screen bg-[#F3F1EA] text-[#14171B] selection:bg-[#2BD96B] selection:text-[#14171B]`}
    >
      <main className="mx-auto flex min-h-screen w-full max-w-[560px] flex-col px-6 pb-10 pt-8 sm:pt-14">
        <header
          className={`${mono.className} flex items-center justify-between text-xs text-[#14171B]/60`}
        >
          <span className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-[#2BD96B] shadow-[0_0_10px_#2BD96B]" />
            devwill.dev
          </span>
          <span>Tecnologia · IA · Negócios</span>
        </header>

        <section className="mt-16 sm:mt-20">
          <Image
            src={avatar}
            alt="Foto de Willames Santos, o Dev Will"
            width={88}
            height={88}
            priority
            className="size-[88px] rounded-full object-cover ring-2 ring-[#14171B] ring-offset-4 ring-offset-[#F3F1EA]"
          />

          <h1 className="mt-8 text-5xl font-extrabold tracking-[-0.04em] sm:text-6xl">
            dev will<span className="text-[#2BD96B]">.</span>
          </h1>

          <p className="mt-5 max-w-[460px] text-2xl font-bold leading-snug tracking-[-0.02em]">
            Problemas reais viram software. Software vira negócio
            <span className="text-[#2BD96B]">.</span>
          </p>

          <p className="mt-4 max-w-[440px] text-lg leading-relaxed text-[#14171B]/75">
            Engenheiro de Software construindo uma empresa de tecnologia com IA,
            em paralelo ao emprego. Aqui eu mostro o caminho: enxergar a
            oportunidade, construir com IA e encontrar quem pague por isso.
          </p>
        </section>

        <section className="mt-12" aria-labelledby="treinamento">
          <h2
            id="treinamento"
            className={`${mono.className} text-xs uppercase tracking-[0.18em] text-[#14171B]/50`}
          >
            Comece por aqui
          </h2>

          <a
            href={TREINAMENTO_URL}
            className="group relative mt-4 block overflow-hidden rounded-2xl bg-[#2BD96B] p-6 text-[#14171B] transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14171B] sm:p-7"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-white/40 blur-3xl transition-opacity duration-300 group-hover:opacity-100 sm:opacity-70"
            />

            <span
              className={`${mono.className} relative inline-flex items-center gap-2 rounded-full bg-[#14171B] px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-[#2BD96B]`}
            >
              <span className="size-1.5 rounded-full bg-[#2BD96B]" />
              Curso online · Novo
            </span>

            <span className="relative mt-5 block text-3xl font-extrabold tracking-[-0.03em]">
              Da Ideia ao Negócio
            </span>

            <span className="relative mt-3 block leading-relaxed text-[#14171B]/75">
              Encontre uma oportunidade real, construa o software com IA usando
              o Claude Code e conquiste seus primeiros clientes. Sem precisar
              saber programar do zero.
            </span>

            <span className="relative mt-5 flex flex-wrap gap-2">
              {treinamentoTopics.map((topic) => (
                <span
                  key={topic}
                  className={`${mono.className} rounded-full border border-[#14171B]/25 px-3 py-1 text-xs text-[#14171B]/80`}
                >
                  {topic}
                </span>
              ))}
            </span>

            <span className="relative mt-6 flex items-center justify-between gap-4">
              <span className={`${mono.className} text-sm text-[#14171B]/70`}>
                R$ 97 · 7 dias de garantia
              </span>
              <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#14171B] px-4 py-2.5 text-sm font-bold text-[#F3F1EA] transition-colors group-hover:bg-[#2A2F36]">
                Quero começar
                <ArrowUpRight className="size-4 text-[#2BD96B] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </span>
          </a>
        </section>

        <section className="mt-10" aria-labelledby="empresas">
          <h2
            id="empresas"
            className={`${mono.className} text-xs uppercase tracking-[0.18em] text-[#14171B]/50`}
          >
            Para empresas
          </h2>

          <a
            href={CONSULTORIA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative mt-4 block overflow-hidden rounded-2xl border border-[#14171B]/15 bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#14171B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2BD96B] sm:p-7"
          >
            <span
              className={`${mono.className} inline-flex items-center gap-2 rounded-full bg-[#2BD96B]/15 px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-[#0F7A3A]`}
            >
              <span className="size-1.5 rounded-full bg-[#2BD96B]" />
              Consultoria · IA com Claude
            </span>

            <span className="mt-5 block text-3xl font-extrabold tracking-[-0.03em]">
              IA na sua empresa
            </span>

            <span className="mt-3 block leading-relaxed text-[#14171B]/70">
              Eu te ajudo a colocar o Claude para trabalhar na sua empresa:
              automatizar processos, configurar o Claude para o seu time usar no
              dia a dia e criar agentes e integrações com as ferramentas que
              vocês já usam.
            </span>

            <span className="mt-5 flex flex-wrap gap-2">
              {consultoriaTopics.map((topic) => (
                <span
                  key={topic}
                  className={`${mono.className} rounded-full border border-[#14171B]/15 px-3 py-1 text-xs text-[#14171B]/70`}
                >
                  {topic}
                </span>
              ))}
            </span>

            <span className="mt-6 flex items-center justify-between gap-4">
              <span className={`${mono.className} text-sm text-[#14171B]/55`}>
                Conversa inicial pelo WhatsApp
              </span>
              <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#14171B] px-4 py-2.5 text-sm font-bold text-[#F3F1EA] transition-colors group-hover:bg-[#2A2F36]">
                <MessageCircle className="size-4 text-[#2BD96B]" aria-hidden />
                Falar comigo
              </span>
            </span>
          </a>
        </section>

        <section className="mt-10" aria-labelledby="produtos">
          <h2
            id="produtos"
            className={`${mono.className} text-xs uppercase tracking-[0.18em] text-[#14171B]/50`}
          >
            Para devs
          </h2>

          <a
            href={DEV_READY_URL}
            className="group relative mt-4 block overflow-hidden rounded-2xl bg-[#14171B] p-6 text-[#F3F1EA] transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2BD96B] sm:p-7"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-[#2BD96B]/20 blur-3xl transition-opacity duration-300 group-hover:opacity-100 sm:opacity-70"
            />

            <span
              className={`${mono.className} relative inline-flex items-center gap-2 rounded-full border border-[#2BD96B]/40 px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-[#2BD96B]`}
            >
              Guia em PDF
            </span>

            <span className="relative mt-5 block text-3xl font-extrabold tracking-[-0.03em]">
              DEV READY 2027
            </span>

            <span className="relative mt-3 block leading-relaxed text-[#F3F1EA]/70">
              O mapa do que estudar para ser o dev que o mercado contrata em
              2027: 59 competências em 6 pilares, IA no dia a dia e um roadmap
              de 30 dias.
            </span>

            <span className="relative mt-6 flex items-center justify-between gap-4">
              <span className={`${mono.className} text-sm text-[#F3F1EA]/60`}>
                R$ 19,90 · pagamento único
              </span>
              <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#2BD96B] px-4 py-2.5 text-sm font-bold text-[#14171B] transition-colors group-hover:bg-[#45E57F]">
                Quero o guia
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </span>
          </a>
        </section>

        <footer className="mt-auto pt-16">
          <nav aria-label="Redes sociais">
            <ul className="flex flex-wrap gap-2">
              {socials.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#14171B]/15 px-3.5 py-2 text-sm font-medium text-[#14171B]/80 transition-colors hover:border-[#14171B] hover:text-[#14171B]"
                  >
                    <Icon className="size-4" aria-hidden />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <p className={`${mono.className} mt-8 text-xs text-[#14171B]/45`}>
            © 2026 Dev Will · Tecnologia, IA e Negócios
          </p>
        </footer>
      </main>
    </div>
  )
}
