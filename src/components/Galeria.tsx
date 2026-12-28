import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { fotosIlustrativas, galeria } from '../config/galeria.ts'
import { Foto } from './Foto.tsx'

export function Galeria() {
  const janela = useRef<HTMLDialogElement>(null)
  const [atual, setAtual] = useState(0)
  const foto = galeria[atual]
  const mover = (passo: number) => setAtual((i) => (i + passo + galeria.length) % galeria.length)
  const botao = 'grid size-12 place-items-center rounded-full bg-marca text-white hover:bg-marca-escura'

  return (
    <section id="galeria" className="faixa">
      <div className="conteudo">
        <h2>Quem já passou por aqui</h2>
        <p className="mt-4 max-w-2xl text-lg">
          Toque em uma foto para ampliar.
          {fotosIlustrativas && ' Algumas imagens são ilustrativas.'}
        </p>
        <ul className="mt-10 grid grid-flow-dense grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {galeria.map((f, i) => (
            <li key={f.foto} className={f.larga ? 'col-span-2' : ''}>
              <button
                type="button"
                className="group block h-60 w-full overflow-hidden rounded-2xl sm:h-96 lg:h-[23rem]"
                aria-label={`Ampliar foto: ${f.legenda}`}
                onClick={() => {
                  setAtual(i)
                  janela.current?.showModal()
                }}
              >
                <Foto nome={f.foto} alt={f.alt} sizes="(min-width: 1024px) 590px, 50vw" className={`size-full transition-transform duration-500 group-hover:scale-[1.04] ${f.enquadramento ?? 'object-[50%_15%]'}`} />
              </button>
            </li>
          ))}
        </ul>
      </div>
      {foto && (
        <dialog
          ref={janela}
          aria-label="Foto ampliada"
          className="m-auto w-fit min-w-[min(20rem,calc(100vw-2rem))] max-w-[calc(100vw-2rem)] overflow-hidden rounded-3xl bg-white backdrop:bg-tinta/85"
          onClick={(e) => e.target === e.currentTarget && janela.current?.close()}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') mover(1)
            if (e.key === 'ArrowLeft') mover(-1)
          }}
        >
          <Foto nome={foto.foto} alt={foto.alt} sizes="100vw" className="mx-auto max-h-[74dvh] w-auto max-w-full" />
          <div className="flex items-center justify-between gap-4 p-4 sm:px-6">
            <p aria-live="polite" className="font-titulo text-lg sm:text-xl">{foto.legenda}</p>
            <div className="flex gap-2">
              <button type="button" className={botao} aria-label="Foto anterior" onClick={() => mover(-1)}><ChevronLeft aria-hidden /></button>
              <button type="button" className={botao} aria-label="Próxima foto" onClick={() => mover(1)}><ChevronRight aria-hidden /></button>
              <button type="button" className={botao} aria-label="Fechar" onClick={() => janela.current?.close()}><X aria-hidden /></button>
            </div>
          </div>
        </dialog>
      )}
    </section>
  )
}
