import { empresa } from '../config/empresa.ts'
import { enderecoCompleto } from '../lib/links.ts'
import { Horarios } from './Horarios.tsx'
import { Instagram } from './Instagram.tsx'
import { BotaoWhatsApp } from './WhatsApp.tsx'

export function Contato() {
  return (
    <section id="contato" className="faixa bg-marca text-white">
      <div className="conteudo grid items-end gap-12 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <h2>Fale com a gente pelo WhatsApp</h2>
          <p className="mt-5 font-titulo text-[clamp(2.2rem,7vw,5.25rem)] leading-none font-semibold whitespace-nowrap text-amarelo">
            {empresa.whatsappExibicao}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            <BotaoWhatsApp>Iniciar conversa</BotaoWhatsApp>
            <Instagram className="min-h-12 font-semibold underline-offset-4 hover:underline" />
          </div>
        </div>
        <dl className="space-y-6 text-creme">
          <div>
            <dt className="font-titulo text-xl text-white">Endereço</dt>
            <dd className="mt-1">{enderecoCompleto}</dd>
          </div>
          <div>
            <dt className="font-titulo text-xl text-white">Horário de funcionamento</dt>
            <dd className="mt-1"><Horarios /></dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
