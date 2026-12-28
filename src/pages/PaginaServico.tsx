import { ArrowRight, Check } from 'lucide-react'
import { Foto } from '../components/Foto.tsx'
import { BotaoWhatsApp, classeBotao } from '../components/WhatsApp.tsx'
import { empresa } from '../config/empresa.ts'
import { servicos, type Servico } from '../config/servicos.ts'

export function PaginaServico({ servico: s }: { servico: Servico }) {
  return (
    <>
      <section className="bg-marca text-white">
        <div className="conteudo grid items-center gap-10 py-12 lg:grid-cols-2 lg:gap-16 lg:py-20">
          <div>
            <nav aria-label="Você está em" className="text-base text-creme">
              <a href="/" className="underline underline-offset-4">Início</a> / <a href="/#servicos" className="underline underline-offset-4">Serviços</a> / {s.nome}
            </nav>
            <h1 className="mt-6 text-[clamp(2.4rem,5vw,3.75rem)] leading-[1.05]">
              {s.nome} em {empresa.endereco.cidade}
            </h1>
            <p className="mt-5 max-w-lg text-xl text-creme">{s.resumo}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {s.agendar && (
                <a href={`/agendamento/?servico=${s.slug}`} className={classeBotao()}>Solicitar agendamento</a>
              )}
              <BotaoWhatsApp mensagem={s.mensagem} estilo={s.agendar ? 'contornoClaro' : 'principal'}>Pedir informações</BotaoWhatsApp>
            </div>
          </div>
          <Foto nome={s.foto} alt={s.fotoAlt} prioridade sizes="(min-width: 1024px) 590px, 100vw" className={`aspect-[4/3] w-full rounded-3xl rounded-tr-[6rem] ${s.enquadramento ?? 'object-[50%_20%]'}`} />
        </div>
      </section>

      <section className="faixa">
        <div className="conteudo grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-5 text-lg">
            <h2>Sobre {s.nome.toLowerCase()}</h2>
            {s.texto.map((t) => <p key={t}>{t}</p>)}
          </div>
          <div className="rounded-3xl bg-creme p-7 sm:p-9">
            <h2 className="text-2xl">O que informar no pedido</h2>
            <ul className="mt-5 space-y-4">
              {s.informe.map((t) => (
                <li key={t} className="flex gap-3">
                  <Check aria-hidden className="mt-1 size-5 shrink-0 text-marca" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t border-creme-escuro py-14">
        <div className="conteudo">
          <h2 className="text-3xl">Veja também</h2>
          <ul className="mt-5 grid sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-4">
            {servicos.filter((o) => o !== s).map((o) => (
              <li key={o.slug}>
                <a href={`/servicos/${o.slug}/`} className="flex items-center justify-between border-b border-creme-escuro py-4 font-titulo text-xl font-semibold text-marca hover:text-marca">
                  {o.nome}
                  <ArrowRight aria-hidden className="size-5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
