import { classeBotao } from '../components/WhatsApp.tsx'

export function NaoEncontrada() {
  return (
    <div className="conteudo faixa text-center">
      <h1 className="text-5xl">Essa página fugiu da coleira</h1>
      <p className="mt-5 text-lg">O endereço não existe ou mudou de lugar.</p>
      <a href="/" className={`${classeBotao('escuro')} mt-8`}>Voltar ao início</a>
    </div>
  )
}
