import { ExternalLink, Star } from 'lucide-react'
import { avaliacoes, empresa } from '../config/empresa.ts'
import { classeBotao } from './WhatsApp.tsx'

export function Avaliacoes() {
  return (
    <section id="avaliacoes" className="faixa bg-areia">
      <div className="conteudo">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div>
            <h2>O que os tutores dizem</h2>
            <p className="mt-4 max-w-xl text-lg">
              As opiniões dos clientes ficam no nosso perfil do Google. Leia as avaliações por lá ou deixe a sua depois do
              atendimento.
            </p>
          </div>
          <a href={empresa.googleMaps} target="_blank" rel="noopener" className={classeBotao('escuro')}>
            <ExternalLink aria-hidden className="size-5" />
            Ver avaliações no Google Maps
          </a>
        </div>
        {avaliacoes.length > 0 && (
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {avaliacoes.map((a) => (
              <li key={a.nome + a.texto} className="rounded-3xl bg-white p-7">
                <p role="img" aria-label={`Nota ${a.nota} de 5`} className="flex gap-1 text-laranja">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star key={n} aria-hidden className="size-5" fill={n <= a.nota ? 'currentColor' : 'none'} />
                  ))}
                </p>
                <blockquote className="mt-4">{a.texto}</blockquote>
                <p className="mt-4 font-semibold">{a.nome}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
