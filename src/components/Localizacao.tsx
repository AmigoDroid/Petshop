import { Clock, ExternalLink, MapPin, Navigation } from 'lucide-react'
import { empresa } from '../config/empresa.ts'
import { linkMapaIncorporado, linkRota } from '../lib/links.ts'
import { Horarios } from './Horarios.tsx'
import { classeBotao } from './WhatsApp.tsx'

export function Localizacao() {
  const e = empresa.endereco
  return (
    <section id="localizacao" className="faixa">
      <div className="conteudo grid items-stretch gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div className="flex flex-col justify-center">
          <h2>Venha nos visitar</h2>
          <div className="mt-8 flex gap-4">
            <MapPin aria-hidden className="mt-1 size-6 shrink-0 text-laranja-escuro" />
            <address className="text-lg not-italic">
              {e.rua}
              <br />
              {e.bairro}, {e.cidade} - {e.uf}
              <br />
              CEP {e.cep}
            </address>
          </div>
          <div className="mt-6 flex gap-4">
            <Clock aria-hidden className="mt-1 size-6 shrink-0 text-laranja-escuro" />
            <Horarios />
          </div>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={linkRota} target="_blank" rel="noopener" className={classeBotao()}>
              <Navigation aria-hidden className="size-5" />
              Como chegar
            </a>
            <a href={empresa.googleMaps} target="_blank" rel="noopener" className={classeBotao('contorno')}>
              <ExternalLink aria-hidden className="size-5" />
              Abrir no Google Maps
            </a>
          </div>
        </div>
        <iframe
          title={`Mapa com a localização do ${empresa.nome}`}
          src={linkMapaIncorporado}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-96 w-full rounded-3xl border-0 bg-areia lg:h-[30rem]"
        />
      </div>
    </section>
  )
}
