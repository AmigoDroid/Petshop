import { empresa } from '../config/empresa.ts'
import { opcoesAgendamento } from '../config/servicos.ts'

export type DadosAgendamento = {
  tutor: string
  telefone: string
  pet: string
  especie: string
  raca: string
  porte: string
  servico: string
  data: string
  horario: string
  observacoes: string
}
export type Erros = Partial<Record<keyof DadosAgendamento, string>>

export const especies = ['Cachorro', 'Gato']
export const portes = ['Pequeno', 'Médio', 'Grande']
export const LIMITE_OBSERVACOES = 500

export const vazio: DadosAgendamento = {
  tutor: '', telefone: '', pet: '', especie: '', raca: '', porte: '',
  servico: '', data: '', horario: '', observacoes: '',
}

/** Remove caracteres de controle, crases e espaços repetidos, para nada quebrar o formato da mensagem. */
const umaLinha = (t: string, max = 80) =>
  t.replace(/[`\p{Cc}\p{Cf}\u2028\u2029]/gu, ' ').replace(/\s+/g, ' ').trim().slice(0, max).trim()

const numeros = (t: string) => {
  const d = t.replace(/\D/g, '')
  return d.length > 11 && d.startsWith('55') ? d.slice(2) : d
}

/** (98) 98564-0606, formatado enquanto a pessoa digita. */
export function formatarTelefone(t: string) {
  const d = numeros(t).slice(0, 11)
  if (d.length <= 2) return d
  const meio = d.length === 11 ? 7 : 6
  return `(${d.slice(0, 2)}) ${d.slice(2, meio)}${d.length > meio ? '-' + d.slice(meio) : ''}`
}

/** Data local no formato AAAA-MM-DD (sem converter para UTC). */
export const dataLocal = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

export const limiteData = (agora: Date) =>
  dataLocal(new Date(agora.getFullYear() + 1, agora.getMonth(), agora.getDate()))

function dataValida(t: string) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t)
  return !!m && dataLocal(new Date(+m[1], +m[2] - 1, +m[3])) === t
}

export function validar(d: DadosAgendamento, agora = new Date()): Erros {
  const e: Erros = {}
  const temLetras = (t: string, n: number) => (umaLinha(t).match(/\p{L}/gu) ?? []).length >= n

  if (!temLetras(d.tutor, 4) || !umaLinha(d.tutor).includes(' ')) e.tutor = 'Informe seu nome e sobrenome.'
  if (!/^[1-9][1-9](9\d{8}|[2-5]\d{7})$/.test(numeros(d.telefone)))
    e.telefone = 'Informe um telefone com DDD. Ex.: (98) 91234-5678.'
  if (!temLetras(d.pet, 1)) e.pet = 'Informe o nome do pet.'
  if (!especies.includes(d.especie)) e.especie = 'Escolha cachorro ou gato.'
  if (!temLetras(d.raca, 2)) e.raca = 'Informe a raça. Se não souber, escreva "sem raça definida".'
  if (!portes.includes(d.porte)) e.porte = 'Escolha o porte do pet.'
  if (!(opcoesAgendamento as readonly string[]).includes(d.servico)) e.servico = 'Escolha um serviço.'

  const hoje = dataLocal(agora)
  if (!dataValida(d.data)) e.data = 'Escolha uma data.'
  else if (d.data < hoje) e.data = 'Escolha uma data a partir de hoje.'
  else if (d.data > limiteData(agora)) e.data = 'Escolha uma data dentro dos próximos 12 meses.'

  const hora = `${String(agora.getHours()).padStart(2, '0')}:${String(agora.getMinutes()).padStart(2, '0')}`
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(d.horario)) e.horario = 'Escolha um horário.'
  else if (d.data === hoje && d.horario <= hora) e.horario = 'Esse horário de hoje já passou.'

  if (d.observacoes.length > LIMITE_OBSERVACOES) e.observacoes = `Use até ${LIMITE_OBSERVACOES} caracteres.`
  return e
}

/** 2027-01-20 vira "quarta-feira, 20/01/2027". */
function dataPorExtenso(t: string) {
  const [ano, mes, dia] = t.split('-')
  const semana = new Date(+ano, +mes - 1, +dia).toLocaleDateString('pt-BR', { weekday: 'long' })
  return `${semana}, ${dia}/${mes}/${ano}`
}

/**
 * Usa a formatação do WhatsApp: *negrito*, _itálico_, "- " para lista e "> " para citação.
 * Sem emojis de propósito: em alguns computadores eles chegam trocados por "�" quando vêm de um link.
 */
export function montarMensagem(d: DadosAgendamento) {
  const obs = d.observacoes
    .split(/[\r\n]+/).map((l) => umaLinha(l, LIMITE_OBSERVACOES)).filter(Boolean).map((l) => `> ${l}`).join('\n')
  return `*SOLICITAÇÃO DE AGENDAMENTO*
${empresa.nome}

Olá! Gostaria de solicitar um horário para o meu pet.

*AGENDAMENTO*
- Serviço: ${d.servico}
- Data desejada: ${dataPorExtenso(d.data)}
- Horário desejado: ${d.horario}

*DADOS DO PET*
- Nome: ${umaLinha(d.pet)}
- Espécie: ${d.especie}
- Raça: ${umaLinha(d.raca)}
- Porte: ${d.porte}

*DADOS DO TUTOR*
- Nome: ${umaLinha(d.tutor)}
- Telefone: ${formatarTelefone(d.telefone)}

*OBSERVAÇÕES*
${obs || '> Nenhuma'}

_Aguardo a confirmação da disponibilidade. Agradeço desde já!_`
}
