import { empresa } from '../config/empresa.ts'
import { Foto } from './Foto.tsx'
import { BotaoWhatsApp, classeBotao } from './WhatsApp.tsx'

export function Hero() {
  return (
    <section className="overflow-hidden bg-petroleo text-white">
      <div className="grid lg:min-h-[min(44rem,calc(100svh-4.75rem))] lg:grid-cols-[1.05fr_1fr]">
        <div className="flex flex-col justify-center px-5 pt-10 pb-12 sm:px-8 lg:py-16 lg:pr-14 lg:pl-[max(2rem,calc((100vw-1240px)/2+2rem))]">
          <h1 className="text-[clamp(2.6rem,5.2vw,4.5rem)] leading-[1.02]">Seu melhor amigo merece um cuidado cheio de amor.</h1>
          <p className="mt-6 max-w-[34rem] text-lg text-areia sm:text-xl">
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
        <div className="relative h-[88vw] max-h-[32rem] lg:h-auto lg:max-h-none">
          <Foto
            nome="hero"
            alt="Cachorro papillon de pelo branco e caramelo, bem escovado, olhando para a câmera"
            sizes="(min-width: 1024px) 50vw, 100vw"
            prioridade
            className="absolute inset-0 size-full rounded-tl-[6rem] object-[50%_30%] lg:rounded-tl-none lg:rounded-bl-[11rem]"
          />
        </div>
      </div>
    </section>
  )
}
