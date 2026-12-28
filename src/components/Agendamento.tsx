import { useEffect, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react'
import { CircleAlert, CircleCheck, Copy } from 'lucide-react'
import { opcoesAgendamento, servicos } from '../config/servicos.ts'
import {
  LIMITE_OBSERVACOES, dataLocal, especies, formatarTelefone, limiteData, montarMensagem, portes, validar, vazio,
  type DadosAgendamento, type Erros,
} from '../lib/agendamento.ts'
import { linkWhatsApp } from '../lib/links.ts'
import { IconeWhatsApp, classeBotao } from './WhatsApp.tsx'

type Nome = keyof DadosAgendamento

const passos = ['Preencha os dados do seu pet.', 'Envie a mensagem que abrirá pronta no WhatsApp.', 'Aguarde nossa resposta confirmando o horário.']

function Campo({ nome, rotulo, erro, ajuda, className = '', children }: {
  nome: Nome; rotulo: string; erro?: string; ajuda?: string; className?: string; children: ReactNode
}) {
  return (
    <div className={className}>
      <label htmlFor={nome} className="font-semibold">{rotulo}</label>
      {children}
      {ajuda && !erro && <p id={`${nome}-ajuda`} className="mt-1.5 text-[15px] text-[#50615f]">{ajuda}</p>}
      <MensagemErro nome={nome} erro={erro} />
    </div>
  )
}

function MensagemErro({ nome, erro }: { nome: Nome; erro?: string }) {
  if (!erro) return null
  return <p id={`${nome}-erro`} className="mt-1.5 text-[15px] font-medium text-[#b3261e]">{erro}</p>
}

export function Agendamento({ tituloPrincipal = false }: { tituloPrincipal?: boolean }) {
  const [dados, setDados] = useState(vazio)
  const [erros, setErros] = useState<Erros>({})
  const [tentou, setTentou] = useState(false)
  const [enviada, setEnviada] = useState<string | null>(null)
  const [copia, setCopia] = useState('')
  const [limites, setLimites] = useState<{ min?: string; max?: string }>({})
  const formulario = useRef<HTMLFormElement>(null)
  const aviso = useRef<HTMLDivElement>(null)
  const Titulo = tituloPrincipal ? 'h1' : 'h2'

  useEffect(() => {
    const agora = new Date()
    setLimites({ min: dataLocal(agora), max: limiteData(agora) })
    const pedido = new URLSearchParams(window.location.search).get('servico')
    const opcao = servicos.find((s) => s.slug === pedido)?.agendar
    if (opcao) setDados((d) => ({ ...d, servico: opcao }))
  }, [])

  useEffect(() => {
    if (enviada) aviso.current?.focus()
  }, [enviada])

  const mudar = (nome: Nome) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const novo = { ...dados, [nome]: nome === 'telefone' ? formatarTelefone(e.target.value) : e.target.value }
    setDados(novo)
    if (tentou) setErros(validar(novo))
  }

  const enviar = (e: FormEvent) => {
    e.preventDefault()
    setTentou(true)
    const encontrados = validar(dados)
    setErros(encontrados)
    const primeiro = (Object.keys(vazio) as Nome[]).find((n) => encontrados[n])
    if (primeiro) {
      setEnviada(null)
      formulario.current?.querySelector<HTMLElement>(`[name="${primeiro}"]`)?.focus()
      return
    }
    const mensagem = montarMensagem(dados)
    const aba = window.open(linkWhatsApp(mensagem), '_blank')
    if (aba) aba.opener = null
    setCopia('')
    setEnviada(mensagem)
  }

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(enviada!)
      setCopia('Mensagem copiada.')
    } catch {
      setCopia('Não foi possível copiar. Use o botão "Abrir o WhatsApp".')
    }
  }

  const props = (nome: Nome, ajuda = false) => ({
    id: nome,
    name: nome,
    value: dados[nome],
    onChange: mudar(nome),
    'aria-invalid': !!erros[nome] || undefined,
    'aria-describedby': erros[nome] ? `${nome}-erro` : ajuda ? `${nome}-ajuda` : undefined,
    className: 'campo',
  })

  const escolha = (nome: 'especie' | 'porte', rotulo: string, opcoes: string[]) => (
    <fieldset aria-describedby={erros[nome] ? `${nome}-erro` : undefined}>
      <legend className="font-semibold">{rotulo}</legend>
      <div className="mt-1.5 flex gap-2">
        {opcoes.map((o) => (
          <label
            key={o}
            className={`flex h-12 flex-1 cursor-pointer items-center justify-center rounded-xl border px-2 text-base has-checked:border-petroleo has-checked:bg-petroleo has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-laranja ${erros[nome] ? 'border-2 border-[#b3261e]' : 'border-[#8a9a98]'}`}
          >
            <input type="radio" name={nome} value={o} checked={dados[nome] === o} onChange={mudar(nome)} className="sr-only" />
            {o}
          </label>
        ))}
      </div>
      <MensagemErro nome={nome} erro={erros[nome]} />
    </fieldset>
  )

  const grupo = 'font-titulo text-2xl font-semibold text-petroleo'
  const total = Object.keys(erros).length

  return (
    <section id="agendamento" className="faixa bg-petroleo text-white">
      <div className="conteudo grid items-start gap-12 lg:grid-cols-[1fr_1.55fr] lg:gap-16">
        <div className="lg:sticky lg:top-28">
          <Titulo className="text-[clamp(2.1rem,4.2vw,3.25rem)] leading-[1.06]">Peça um horário para o seu pet</Titulo>
          <ol className="mt-8 space-y-5">
            {passos.map((p, i) => (
              <li key={p} className="flex items-center gap-4 text-lg">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-laranja font-titulo text-xl font-semibold text-petroleo">{i + 1}</span>
                {p}
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-md border-t border-white/25 pt-6 text-areia">
            Este formulário é uma solicitação. O horário só fica marcado depois que o pet shop confirmar pelo WhatsApp.
          </p>
        </div>

        <form ref={formulario} noValidate onSubmit={enviar} aria-label="Solicitação de agendamento" className="min-w-0 rounded-3xl bg-white p-5 text-tinta sm:p-9">
          <h3 className={grupo}>Dados do tutor</h3>
          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            <Campo nome="tutor" rotulo="Nome completo" erro={erros.tutor}>
              <input {...props('tutor')} type="text" autoComplete="name" maxLength={80} required />
            </Campo>
            <Campo nome="telefone" rotulo="Telefone para contato" erro={erros.telefone}>
              <input {...props('telefone')} type="tel" autoComplete="tel-national" inputMode="tel" placeholder="(98) 91234-5678" maxLength={20} required />
            </Campo>
          </div>

          <h3 className={`${grupo} mt-10`}>Dados do pet</h3>
          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            <Campo nome="pet" rotulo="Nome do animal" erro={erros.pet}>
              <input {...props('pet')} type="text" autoComplete="off" maxLength={80} required />
            </Campo>
            {escolha('especie', 'Espécie', especies)}
            <Campo nome="raca" rotulo="Raça" erro={erros.raca} ajuda="Não sabe? Escreva “sem raça definida”.">
              <input {...props('raca', true)} type="text" autoComplete="off" maxLength={80} required />
            </Campo>
            {escolha('porte', 'Porte', portes)}
          </div>
          {dados.especie === 'Gato' && (
            <p className="mt-4 rounded-xl bg-areia p-4">Para gatos, confirme pelo WhatsApp se o serviço escolhido está disponível.</p>
          )}

          <h3 className={`${grupo} mt-10`}>Agendamento</h3>
          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            <Campo nome="servico" rotulo="Serviço desejado" erro={erros.servico} className="sm:col-span-2">
              <select {...props('servico')} className="campo seta" required>
                <option value="" disabled>Escolha um serviço</option>
                {opcoesAgendamento.map((o) => <option key={o}>{o}</option>)}
              </select>
            </Campo>
            <Campo nome="data" rotulo="Data pretendida" erro={erros.data}>
              <input {...props('data')} type="date" {...limites} required />
            </Campo>
            <Campo nome="horario" rotulo="Horário pretendido" erro={erros.horario}>
              <input {...props('horario')} type="time" required />
            </Campo>
            <Campo nome="observacoes" rotulo="Observações (opcional)" erro={erros.observacoes} ajuda="Alergias, medos, nós no pelo ou outro detalhe importante." className="sm:col-span-2">
              <textarea {...props('observacoes', true)} rows={3} maxLength={LIMITE_OBSERVACOES} className="campo h-auto py-3" />
            </Campo>
          </div>

          <div role="alert">
            {total > 0 && (
              <p className="mt-6 flex items-center gap-3 rounded-xl bg-[#fdecea] p-4 font-medium text-[#8c1d18]">
                <CircleAlert aria-hidden className="size-5 shrink-0" />
                {total === 1 ? 'Falta corrigir 1 campo.' : `Falta corrigir ${total} campos.`}
              </p>
            )}
          </div>

          <button type="submit" className={`${classeBotao()} mt-6 w-full cursor-pointer text-lg`}>
            <IconeWhatsApp />
            Solicitar agendamento
          </button>
          <p className="mt-3 text-[15px] text-[#50615f]">
            Seus dados vão só para a conversa no WhatsApp e não ficam guardados no site.{' '}
            <a href="/privacidade/" className="underline underline-offset-4">Saiba mais</a>
          </p>

          {enviada && (
            <div ref={aviso} tabIndex={-1} role="status" className="mt-6 rounded-2xl bg-[#e4f3ea] p-5 sm:p-6">
              <p className="flex gap-3 font-titulo text-xl font-semibold text-[#0b5a30]">
                <CircleCheck aria-hidden className="mt-0.5 size-6 shrink-0" />
                Mensagem pronta! Agora toque em enviar no WhatsApp.
              </p>
              <p className="mt-2">O pedido só chega ao pet shop depois do envio, e o horário depende da nossa confirmação.</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a href={linkWhatsApp(enviada)} target="_blank" rel="noopener" className={classeBotao('escuro')}>
                  <IconeWhatsApp />
                  Abrir o WhatsApp
                </a>
                <button type="button" onClick={copiar} className={`${classeBotao('contorno')} cursor-pointer`}>
                  <Copy aria-hidden className="size-5" />
                  Copiar mensagem
                </button>
              </div>
              {copia && <p className="mt-3 font-medium">{copia}</p>}
            </div>
          )}
        </form>
      </div>
    </section>
  )
}
