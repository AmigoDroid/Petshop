import { Agendamento } from './components/Agendamento.tsx'
import { Cabecalho } from './components/Cabecalho.tsx'
import { Rodape } from './components/Rodape.tsx'
import { WhatsAppFlutuante } from './components/WhatsApp.tsx'
import { servicos } from './config/servicos.ts'
import { Inicio } from './pages/Inicio.tsx'
import { NaoEncontrada } from './pages/NaoEncontrada.tsx'
import { PaginaServico } from './pages/PaginaServico.tsx'
import { Privacidade } from './pages/Privacidade.tsx'

function escolherPagina(caminho: string) {
  const rota = caminho.replace(/index\.html$/, '').replace(/\/+$/, '')
  if (rota === '') return <Inicio />
  if (rota === '/agendamento') return <Agendamento tituloPrincipal />
  if (rota === '/privacidade') return <Privacidade />
  const servico = servicos.find((s) => rota === `/servicos/${s.slug}`)
  return servico ? <PaginaServico servico={servico} /> : <NaoEncontrada />
}

export function App({ caminho }: { caminho: string }) {
  return (
    <>
      <Cabecalho />
      <main id="principal">{escolherPagina(caminho)}</main>
      <Rodape />
      <WhatsAppFlutuante />
    </>
  )
}
