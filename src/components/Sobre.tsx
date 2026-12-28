import { Heart, MapPin, Bath } from 'lucide-react'
import { empresa } from '../config/empresa.ts'
import { Foto } from './Foto.tsx'

const pontos = [
  { Icone: Bath, titulo: 'Higiene em dia', texto: 'Banho, tosa e hidratação para manter pele e pelo bem cuidados.' },
  { Icone: Heart, titulo: 'Cuidado com cada pet', texto: 'Conte as necessidades do seu cão no pedido, para o atendimento começar por elas.' },
  { Icone: MapPin, titulo: 'Perto de você', texto: `Na ${empresa.endereco.rua}, ${empresa.endereco.bairro}, com rações e acessórios no mesmo endereço.` },
]

export function Sobre() {
  return (
    <section id="sobre" className="faixa bg-creme">
      <div className="conteudo grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Foto
          nome="fachada"
          alt="Fachada do Pet Shop Amor Canino, com letreiro rosa e a logo em amarelo e branco"
          sizes="(min-width: 1024px) 560px, 100vw"
          className="surgir aspect-square w-full object-top rounded-3xl rounded-tr-[7rem] lg:aspect-[4/5] lg:max-h-[42rem]"
        />
        <div>
          <h2>Um lugar para o seu pet se sentir bem</h2>
          <p className="mt-5 max-w-xl text-lg">
            O {empresa.nome} se dedica ao cuidado, à higiene e ao bem-estar dos animais. Aqui, cada pet é recebido com a
            atenção que você daria a ele em casa.
          </p>
          <ul className="mt-9 space-y-7">
            {pontos.map(({ Icone, titulo, texto }) => (
              <li key={titulo} className="flex gap-5">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-marca text-amarelo">
                  <Icone aria-hidden className="size-6" />
                </span>
                <div>
                  <h3 className="text-xl">{titulo}</h3>
                  <p className="mt-1 max-w-md">{texto}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
