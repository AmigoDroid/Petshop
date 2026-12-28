/**
 * DADOS DO PET SHOP: este é o arquivo para editar informações do negócio.
 * Tudo no site (cabeçalho, rodapé, botões, Google) usa o que está aqui.
 */

export type Horario = {
  /** Texto exibido no site. Ex.: 'Segunda a sexta' */
  dias: string
  /** 'HH:MM' */
  abre: string
  /** 'HH:MM' */
  fecha: string
  /** Dias em inglês, usados pelo Google. Ex.: ['Monday', 'Tuesday'] */
  diasGoogle: string[]
}

export type Avaliacao = {
  nome: string
  texto: string
  /** De 1 a 5 */
  nota: number
}

export const empresa = {
  nome: 'Pet Shop Amor Canino',

  /** Só números: 55 + DDD + telefone. Muda todos os botões de WhatsApp do site. */
  whatsapp: '5598985640606',
  /** Como o número aparece escrito no site. */
  whatsappExibicao: '(98) 98564-0606',

  /** Usuário do Instagram, sem @. Deixe vazio para esconder. */
  instagram: 'pet.amorcanino',

  endereco: {
    rua: 'Avenida José Buhatem',
    bairro: 'Vila Nazaré',
    cidade: 'Paço do Lumiar',
    uf: 'MA',
    cep: '65130-000',
  },

  /** Link do perfil do pet shop no Google Maps. */
  googleMaps: 'https://maps.app.goo.gl/KGVTSCZLTL1vL5mDA?g_st=ac',
  /** Nome exato do cadastro no Google Maps, usado no mapa e na rota. */
  buscaNoMapa:
    'PET SHOP AMOR CANINO, Av. José Buhatem, Vila Nazare, Paço do Lumiar - MA, 65130-000',

  /**
   * Domínio do site, sem barra no final. Ex.: 'https://www.seudominio.com.br'
   * Preencha antes de publicar: o sitemap e as tags do Google dependem dele.
   */
  dominio: '',
}

/**
 * HORÁRIOS: ainda não confirmados. Enquanto a lista estiver vazia, o site
 * convida o cliente a consultar pelo WhatsApp. Modelo para preencher:
 *
 * { dias: 'Segunda a sexta', abre: '08:00', fecha: '18:00',
 *   diasGoogle: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] },
 */
export const horarios: Horario[] = []

/**
 * AVALIAÇÕES: copie aqui somente avaliações reais do Google. Enquanto a
 * lista estiver vazia, o site mostra o convite para ler no Google Maps. Modelo:
 *
 * { nome: 'Nome do cliente', texto: 'Texto da avaliação', nota: 5 },
 */
export const avaliacoes: Avaliacao[] = []
