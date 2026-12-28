import { ArrowRight } from 'lucide-react'
import { servicos } from '../config/servicos.ts'
import { Foto } from './Foto.tsx'
import { BotaoWhatsApp } from './WhatsApp.tsx'

export function Servicos() {
  return (
    <section id="servicos" className="faixa">
      <div className="conteudo">
        <h2 className="max-w-2xl">Tudo para o seu pet ficar limpo, bonito e bem alimentado</h2>
        <p className="mt-4 max-w-2xl text-lg">Escolha um serviço e peça informações. Valores e disponibilidade são informados pelo WhatsApp. A foto de rações é ilustrativa.</p>
        <div className="mt-12 grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-6">
          {servicos.map((s, i) => (
            <article
              key={s.slug}
              className={`surgir group flex flex-col ${i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'} ${i === 4 ? 'sm:max-lg:col-span-2' : ''}`}
            >
              <a href={`/servicos/${s.slug}/`} tabIndex={-1} aria-hidden="true" className="block overflow-hidden rounded-3xl">
                <Foto
                  nome={s.foto}
                  alt=""
                  sizes={i < 2 ? '(min-width: 1024px) 590px, (min-width: 640px) 50vw, 100vw' : '(min-width: 1024px) 390px, (min-width: 640px) 50vw, 100vw'}
                  className={`w-full ${s.enquadramento ?? 'object-[50%_20%]'} transition-transform duration-500 group-hover:scale-[1.03] ${i < 2 ? 'aspect-[4/3] lg:aspect-[16/10]' : 'aspect-[4/3]'}`}
                />
              </a>
              <h3 className="mt-5">{s.nome}</h3>
              <p className="mt-2 mb-5 max-w-md">{s.resumo}</p>
              <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2">
                <BotaoWhatsApp mensagem={s.mensagem} estilo="escuro">
                  Pedir informações<span className="sr-only"> sobre {s.nome.toLowerCase()}</span>
                </BotaoWhatsApp>
                <a
                  href={`/servicos/${s.slug}/`}
                  className="inline-flex min-h-12 items-center gap-1.5 font-semibold text-marca underline-offset-4 hover:underline"
                >
                  Saiba mais<span className="sr-only"> sobre {s.nome.toLowerCase()}</span>
                  <ArrowRight aria-hidden className="size-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
