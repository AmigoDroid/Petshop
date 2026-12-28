import { Agendamento } from '../components/Agendamento.tsx'
import { Avaliacoes } from '../components/Avaliacoes.tsx'
import { Contato } from '../components/Contato.tsx'
import { Galeria } from '../components/Galeria.tsx'
import { Hero } from '../components/Hero.tsx'
import { Localizacao } from '../components/Localizacao.tsx'
import { Servicos } from '../components/Servicos.tsx'
import { Sobre } from '../components/Sobre.tsx'

export function Inicio() {
  return (
    <>
      <Hero />
      <Sobre />
      <Servicos />
      <Agendamento />
      <Galeria />
      <Avaliacoes />
      <Localizacao />
      <Contato />
    </>
  )
}
