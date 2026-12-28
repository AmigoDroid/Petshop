import { creditos, licencaFotos } from '../config/creditos.ts'
import { empresa } from '../config/empresa.ts'

export function Privacidade() {
  const link = 'underline underline-offset-4'
  return (
    <div className="conteudo faixa">
      <div className="max-w-3xl space-y-5">
        <h1 className="text-[clamp(2.2rem,5vw,3.25rem)] leading-tight">Privacidade e créditos</h1>
        <h2 className="pt-6 text-3xl">Seus dados</h2>
        <p>
          O formulário de agendamento apenas monta uma mensagem no seu aparelho e abre o WhatsApp. O site não guarda nem
          recebe o que você digita. Os dados só chegam ao {empresa.nome} quando você envia a mensagem, e a conversa segue
          as regras de privacidade do WhatsApp.
        </p>
        <p>
          Este site não usa cookies próprios nem ferramentas de rastreamento. O mapa da página inicial é carregado do
          Google, que pode coletar dados conforme a política dele.
        </p>
        <p>Para corrigir ou apagar dados enviados pelo WhatsApp, fale conosco no número {empresa.whatsappExibicao}.</p>
        <h2 className="pt-6 text-3xl">Créditos das fotos</h2>
        <p>
          Imagens ilustrativas usadas sob a licença{' '}
          <a href={licencaFotos} target="_blank" rel="noopener license" className={link}>Creative Commons Atribuição 2.0</a>, com
          recorte, ajuste de cor e redução de tamanho. Os autores não têm vínculo com o pet shop.
        </p>
        <ul className="space-y-2">
          {creditos.map((c) => (
            <li key={c.foto}>
              <a href={c.link} target="_blank" rel="noopener" className={link}>{c.titulo}</a>, de {c.autor}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
