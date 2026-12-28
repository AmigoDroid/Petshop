import { empresa } from '../config/empresa.ts'
import { enderecoCompleto } from '../lib/links.ts'
import { Horarios } from './Horarios.tsx'
import { BotaoWhatsApp } from './WhatsApp.tsx'

export function Contato() {
  return (
    <section id="contato" className="faixa bg-petroleo text-white">
      <div className="conteudo grid items-end gap-12 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <h2>Fale com a gente pelo WhatsApp</h2>
          <p className="mt-5 font-titulo text-[clamp(2.2rem,7vw,4.75rem)] leading-none font-semibold whitespace-nowrap text-laranja">
            {empresa.whatsappExibicao}
          </p>
          <BotaoWhatsApp className="mt-8">Iniciar conversa</BotaoWhatsApp>
        </div>
        <dl className="space-y-6 text-areia">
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
