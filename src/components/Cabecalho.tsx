import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Logo } from './Logo.tsx'
import { classeBotao } from './WhatsApp.tsx'

const menu = [
  ['Sobre', '/#sobre'],
  ['Serviços', '/#servicos'],
  ['Galeria', '/#galeria'],
  ['Avaliações', '/#avaliacoes'],
  ['Localização', '/#localizacao'],
  ['Contato', '/#contato'],
]

export function Cabecalho() {
  const [aberto, setAberto] = useState(false)

  useEffect(() => {
    if (!aberto) return
    const aoTeclar = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setAberto(false)
      document.getElementById('botao-menu')?.focus()
    }
    addEventListener('keydown', aoTeclar)
    return () => removeEventListener('keydown', aoTeclar)
  }, [aberto])

  return (
    <header className="sticky top-0 z-40 bg-amarelo text-tinta">
      <a href="#principal" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-3 focus:text-marca">
        Ir para o conteúdo
      </a>
      <div className="conteudo flex h-[5.25rem] items-center justify-between gap-6">
        <Logo />
        <nav aria-label="Principal" className="hidden items-center gap-1 lg:flex">
          {menu.map(([nome, href]) => (
            <a key={href} href={href} className="rounded-full px-3 py-2.5 text-base transition-colors hover:bg-tinta/10">
              {nome}
            </a>
          ))}
          <a href="/agendamento/" className={`${classeBotao('escuro')} ml-3`}>
            Agendar
          </a>
        </nav>
        <button
          id="botao-menu"
          type="button"
          className="-mr-2 grid size-12 place-items-center rounded-full hover:bg-tinta/10 lg:hidden"
          aria-expanded={aberto}
          aria-controls="menu-celular"
          aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setAberto(!aberto)}
        >
          {aberto ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </div>
      <nav
        id="menu-celular"
        aria-label="Menu do celular"
        hidden={!aberto}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-5.25rem)] overflow-y-auto border-t border-tinta/15 bg-amarelo pb-6 shadow-xl lg:hidden"
        onClick={(e) => (e.target as Element).closest('a') && setAberto(false)}
      >
        <div className="conteudo flex flex-col">
          {menu.map(([nome, href]) => (
            <a key={href} href={href} className="border-b border-tinta/15 py-3.5 text-lg">
              {nome}
            </a>
          ))}
          <a href="/agendamento/" className={`${classeBotao('escuro')} mt-5`}>
            Agendar pelo WhatsApp
          </a>
        </div>
      </nav>
    </header>
  )
}
