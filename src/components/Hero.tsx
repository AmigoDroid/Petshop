import { empresa } from '../config/empresa.ts'
import { Foto } from './Foto.tsx'
import { BotaoWhatsApp, classeBotao } from './WhatsApp.tsx'

/** Pegadas brancas, como as do letreiro. */
function Pegadas({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 120 120" fill="currentColor" className={className} aria-hidden="true">
      {['translate(66 0) rotate(8 20 20)', 'translate(14 34) rotate(-6 20 20)', 'translate(70 62) rotate(12 20 20)'].map((t) => (
        <g key={t} transform={t}>
          <ellipse cx="6" cy="18" rx="4.500" ry="6" />
          <ellipse cx="15" cy="9" rx="4.700" ry="7" />
          <ellipse cx="27" cy="9" rx="4.700" ry="7" />
          <ellipse cx="36" cy="18" rx="4.500" ry="6" />
          <path d="M21 18c6 0 13 9 13 15 0 7-7 6-13 6s-13 1-13-6c0-6 7-15 13-15z" />
        </g>
      ))}
    </svg>
  )
}

export function Hero() {
  return (
    <section className="overflow-hidden bg-marca text-white">
      <div className="grid lg:min-h-[min(44rem,calc(100svh-5.25rem))] lg:grid-cols-[1.05fr_1fr]">
        <div className="flex flex-col justify-center px-5 pt-10 pb-12 sm:px-8 lg:py-16 lg:pr-14 lg:pl-[max(2rem,calc((100vw-1240px)/2+2rem))]">
          <h1 className="text-[clamp(2.6rem,5.2vw,4.5rem)] leading-[1.02]">Seu melhor amigo merece um cuidado cheio de amor.</h1>
          <p className="mt-6 max-w-[34rem] text-lg text-creme sm:text-xl">
            Banho, tosa e hidratação para o seu cão, além de rações e acessórios, na {empresa.endereco.bairro}, em{' '}
            {empresa.endereco.cidade}.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <BotaoWhatsApp mensagem={`Olá! Gostaria de agendar um horário no ${empresa.nome}.`}>Agendar pelo WhatsApp</BotaoWhatsApp>
            <a href="#servicos" className={classeBotao('contornoClaro')}>
              Conheça nossos serviços
            </a>
          </div>
        </div>
        <div className="relative isolate flex items-end justify-center px-5 lg:pt-10">
          <div aria-hidden="true" className="absolute bottom-0 left-1/2 -z-10 aspect-[1/0.82] w-[min(92%,27rem)] lg:w-[min(92%,40rem)] -translate-x-1/2 rounded-t-full bg-amarelo" />
          <Pegadas className="absolute top-[4%] right-[7%] -z-10 hidden w-28 text-white sm:block" />
          <Foto
            nome="cachorro-fachada"
            alt="Lulu da Pomerânia sorridente, o cachorro da fachada do Pet Shop Amor Canino"
            sizes="(min-width: 1024px) 460px, 320px"
            prioridade
            className="aspect-[4/5] h-[24rem] w-auto object-contain object-bottom sm:h-[28rem] lg:h-[min(36rem,calc(100svh-9rem))]"
          />
        </div>
      </div>
    </section>
  )
}
