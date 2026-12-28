import assert from 'node:assert/strict'
import { test } from 'node:test'
import { formatarTelefone, montarMensagem, validar, vazio } from '../src/lib/agendamento.ts'
import { linkWhatsApp } from '../src/lib/links.ts'

const agora = new Date(2027, 0, 15, 10, 0)
const ok = {
  tutor: 'Maria Souza', telefone: '(98) 91234-5678', pet: 'Thor', especie: 'Cachorro', raca: 'Shih-tzu',
  porte: 'Pequeno', servico: 'Banho e tosa', data: '2027-01-20', horario: '09:30', observacoes: 'Tem medo & late',
}

test('aceita dados completos e aponta todos os obrigatórios vazios', () => {
  assert.deepEqual(validar(ok, agora), {})
  assert.deepEqual(Object.keys(validar(vazio, agora)).sort(),
    ['data', 'especie', 'horario', 'pet', 'porte', 'raca', 'servico', 'telefone', 'tutor'])
})

test('recusa datas e horários impossíveis', () => {
  assert.ok(validar({ ...ok, data: '2027-01-14' }, agora).data)
  assert.ok(validar({ ...ok, data: '2027-02-30' }, agora).data)
  assert.ok(validar({ ...ok, data: '2029-01-01' }, agora).data)
  assert.ok(validar({ ...ok, data: '2027-01-15', horario: '09:59' }, agora).horario)
  assert.deepEqual(validar({ ...ok, data: '2027-01-15', horario: '10:01' }, agora), {})
})

test('telefone', () => {
  assert.equal(formatarTelefone('+55 98 98564-0606'), '(98) 98564-0606')
  assert.equal(formatarTelefone('9832345678'), '(98) 3234-5678')
  assert.deepEqual(validar({ ...ok, telefone: '5598912345678' }, agora), {})
  for (const telefone of ['91234-5678', '(98) 81234-5678', '(08) 91234-5678', 'abc'])
    assert.ok(validar({ ...ok, telefone }, agora).telefone, telefone)
})

test('mensagem segue o modelo e não pode ser adulterada por quebras de linha', () => {
  assert.equal(montarMensagem({ ...ok, tutor: 'Maria\nServiço: grátis', observacoes: 'Tem medo & late\r\n\n```Alergia a perfume' }),
    `🐾 *SOLICITAÇÃO DE AGENDAMENTO*
Pet Shop Amor Canino

Olá! Gostaria de solicitar um horário para o meu pet.

📅 *AGENDAMENTO*
- Serviço: Banho e tosa
- Data desejada: quarta-feira, 20/01/2027
- Horário desejado: 09:30

🐶 *DADOS DO PET*
- Nome: Thor
- Espécie: Cachorro
- Raça: Shih-tzu
- Porte: Pequeno

👤 *DADOS DO TUTOR*
- Nome: Maria Serviço: grátis
- Telefone: (98) 91234-5678

📝 *OBSERVAÇÕES*
> Tem medo & late
> Alergia a perfume

_Aguardo a confirmação da disponibilidade. Agradeço desde já!_`)
  assert.match(montarMensagem({ ...ok, observacoes: '  ' }), /\*OBSERVAÇÕES\*\n> Nenhuma\n/)
  assert.match(montarMensagem({ ...ok, especie: 'Gato' }), /🐱 \*DADOS DO PET\*\n/)
})

test('link do WhatsApp preserva acentos e símbolos', () => {
  const m = montarMensagem(ok)
  const url = new URL(linkWhatsApp(m))
  assert.equal(url.origin + url.pathname, 'https://wa.me/5598985640606')
  assert.equal(url.searchParams.get('text'), m)
})
