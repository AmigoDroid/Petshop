import { empresa, horarios } from '../config/empresa.ts'
import { servicos } from '../config/servicos.ts'

export type Pagina = { caminho: string; titulo: string; descricao: string; indexar?: boolean }

export const paginas: Pagina[] = [
  {
    caminho: '/',
    titulo: 'Pet Shop em Paço do Lumiar: banho e tosa | Amor Canino',
    descricao:
      'Pet shop na Vila Nazaré, em Paço do Lumiar (MA): banho, tosa e hidratação para cães, rações e acessórios. Solicite seu horário pelo WhatsApp.',
  },
  {
    caminho: '/agendamento/',
    titulo: 'Agendar banho e tosa em Paço do Lumiar | Amor Canino',
    descricao:
      'Preencha os dados do seu pet e envie a solicitação de banho, tosa ou hidratação direto para o WhatsApp do Pet Shop Amor Canino.',
  },
  ...servicos.map((s) => ({
    caminho: `/servicos/${s.slug}/`,
    titulo: `${s.tituloSeo} | Amor Canino`,
    descricao: s.descricaoSeo,
  })),
  {
    caminho: '/privacidade/',
    titulo: 'Privacidade e créditos | Pet Shop Amor Canino',
    descricao: 'Como o site do Pet Shop Amor Canino trata os dados do formulário e a autoria das fotos.',
    indexar: false,
  },
]

export const paginaNaoEncontrada: Pagina = {
  caminho: '/404',
  titulo: 'Página não encontrada | Pet Shop Amor Canino',
  descricao: 'A página que você procura não existe.',
  indexar: false,
}

const escapar = (t: string) =>
  t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Dados estruturados: somente informações confirmadas. */
function schemaLoja(dominio: string) {
  const e = empresa.endereco
  return {
    '@context': 'https://schema.org',
    '@type': 'PetStore',
    name: empresa.nome,
    telephone: `+${empresa.whatsapp}`,
    ...(dominio && { '@id': `${dominio}/#loja`, url: `${dominio}/`, image: `${dominio}/compartilhar.jpg` }),
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${e.rua}, ${e.bairro}`,
      addressLocality: e.cidade,
      addressRegion: e.uf,
      postalCode: e.cep,
      addressCountry: 'BR',
    },
    hasMap: empresa.googleMaps,
    ...(empresa.instagram && { sameAs: [`https://www.instagram.com/${empresa.instagram}/`] }),
    ...(horarios.length && {
      openingHoursSpecification: horarios.map((h) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: h.diasGoogle,
        opens: h.abre,
        closes: h.fecha,
      })),
    }),
    makesOffer: servicos.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': s.agendar ? 'Service' : 'Product', name: s.nome },
    })),
  }
}

export function gerarHead(p: Pagina, dominio: string) {
  const url = dominio + p.caminho
  const linhas = [
    `<title>${escapar(p.titulo)}</title>`,
    `<meta name="description" content="${escapar(p.descricao)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="pt_BR" />`,
    `<meta property="og:site_name" content="${escapar(empresa.nome)}" />`,
    `<meta property="og:title" content="${escapar(p.titulo)}" />`,
    `<meta property="og:description" content="${escapar(p.descricao)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ]
  if (p.indexar === false) linhas.push('<meta name="robots" content="noindex, follow" />')
  if (dominio) {
    linhas.push(
      `<meta property="og:image" content="${dominio}/compartilhar.jpg" />`,
      '<meta property="og:image:width" content="1200" />',
      '<meta property="og:image:height" content="630" />',
    )
    if (p !== paginaNaoEncontrada)
      linhas.push(`<link rel="canonical" href="${url}" />`, `<meta property="og:url" content="${url}" />`)
  }
  if (p.indexar !== false) {
    const json = JSON.stringify(schemaLoja(dominio)).replace(/</g, '\\u003c')
    linhas.push(`<script type="application/ld+json">${json}</script>`)
  }
  return linhas.join('\n    ')
}
