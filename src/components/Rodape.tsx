import { empresa } from '../config/empresa.ts'
import { servicos } from '../config/servicos.ts'
import { enderecoCompleto, linkWhatsApp } from '../lib/links.ts'
import { Instagram } from './Instagram.tsx'
import { Logo } from './Logo.tsx'

export function Rodape() {
  const link = 'inline-block py-1.5 underline-offset-4 hover:underline'
  return (
    <footer className="bg-marca pb-24 text-creme sm:pb-12">
      <div className="conteudo border-t border-white/20 pt-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
          <div>
            <Logo completa className="h-44" />
            <p className="mt-5 max-w-sm">{enderecoCompleto}</p>
            <a href={linkWhatsApp()} target="_blank" rel="noopener" className={link}>
              WhatsApp {empresa.whatsappExibicao}
            </a>
            <br />
            <Instagram className="py-1.5 underline-offset-4 hover:underline" />
          </div>
          <nav aria-label="Serviços">
            <h2 className="text-lg text-white">Serviços</h2>
            <ul className="mt-2">
              {servicos.map((s) => (
                <li key={s.slug}>
                  <a href={`/servicos/${s.slug}/`} className={link}>{s.nome}</a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Rodapé">
            <h2 className="text-lg text-white">Atendimento</h2>
            <ul className="mt-2">
              <li><a href="/agendamento/" className={link}>Solicitar agendamento</a></li>
              <li><a href={empresa.googleMaps} target="_blank" rel="noopener" className={link}>Ver no Google Maps</a></li>
              <li><a href="/privacidade/" className={link}>Privacidade e créditos</a></li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  )
}
