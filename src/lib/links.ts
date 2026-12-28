import { empresa } from '../config/empresa.ts'

export const linkWhatsApp = (mensagem = `Olá! Vim pelo site do ${empresa.nome} e gostaria de mais informações.`) =>
  `https://wa.me/${empresa.whatsapp}?text=${encodeURIComponent(mensagem)}`

const busca = encodeURIComponent(empresa.buscaNoMapa)
export const linkRota = `https://www.google.com/maps/dir/?api=1&destination=${busca}`
export const linkMapaIncorporado = `https://www.google.com/maps?q=${busca}&hl=pt-BR&z=16&output=embed`

const e = empresa.endereco
export const enderecoCompleto = `${e.rua}, ${e.bairro}, ${e.cidade} - ${e.uf}, CEP ${e.cep}`
