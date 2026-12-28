/** SERVIÇOS: cada item vira um card na página inicial e uma página própria. */

export type Servico = {
  /** Endereço da página: /servicos/<slug>/ */
  slug: string
  nome: string
  /** Nome do arquivo em fotos-originais, sem extensão. */
  foto: string
  fotoAlt: string
  /** Parte da foto que aparece quando ela é cortada (horizontal_vertical). */
  enquadramento?: string
  /** Texto curto do card. */
  resumo: string
  /** Título e descrição para o Google. */
  tituloSeo: string
  descricaoSeo: string
  /** Texto da página do serviço, um parágrafo por item. */
  texto: string[]
  /** O que o cliente deve informar ao pedir. */
  informe: string[]
  /** Opção pré-selecionada no formulário. Sem ela, o botão abre só a conversa. */
  agendar?: OpcaoAgendamento
  /** Mensagem enviada pelo botão de WhatsApp. */
  mensagem: string
}

/** Opções do campo "Serviço desejado" no formulário de agendamento. */
export const opcoesAgendamento = [
  'Banho',
  'Banho e tosa',
  'Tosa',
  'Hidratação',
  'Outros serviços (mediante confirmação)',
] as const
export type OpcaoAgendamento = (typeof opcoesAgendamento)[number]

export const servicos: Servico[] = [
  {
    slug: 'banho',
    nome: 'Banho',
    foto: 'pet-dupla-lulus',
    fotoAlt: 'Dois lulus da Pomerânia limpos e escovados, com laços coloridos no pescoço',
    resumo: 'Pelo limpo e cheiroso para o seu cão voltar para casa mais confortável.',
    tituloSeo: 'Banho para cachorro em Paço do Lumiar',
    descricaoSeo:
      'Banho para cachorro na Vila Nazaré, em Paço do Lumiar (MA). Solicite o horário pelo WhatsApp do Pet Shop Amor Canino.',
    texto: [
      'O banho remove sujeira, odores e pelos soltos, e faz parte da rotina de higiene do seu cão.',
      'A frequência ideal muda de um animal para outro: depende do tipo de pelo, da pele e da rotina. Conte para a gente como é o dia a dia do seu pet e combine o melhor momento pelo WhatsApp.',
    ],
    informe: [
      'Raça e porte do seu cão',
      'Alergias, feridas ou tratamento de pele em andamento',
      'Se ele tem medo de água, secador ou de outros animais',
    ],
    agendar: 'Banho',
    mensagem: 'Olá! Gostaria de informações sobre o serviço de banho.',
  },
  {
    slug: 'tosa',
    nome: 'Tosa',
    foto: 'pet-amor-canino-dourado',
    fotoAlt: 'Cachorro cinza recém-tosado, com laço e gravata de bolinhas, sorrindo',
    enquadramento: 'object-[50%_52%]',
    resumo: 'Pelo aparado no comprimento combinado com você, do jeito que o seu cão precisa.',
    tituloSeo: 'Tosa de cachorro em Paço do Lumiar',
    descricaoSeo:
      'Tosa de cachorro na Vila Nazaré, em Paço do Lumiar (MA). Combine o corte e solicite o horário pelo WhatsApp do Pet Shop Amor Canino.',
    texto: [
      'A tosa mantém o pelo no comprimento certo, ajuda a evitar nós e facilita a escovação em casa.',
      'O corte é combinado com você antes de começar. Se tiver uma foto de referência, envie pelo WhatsApp junto com o pedido.',
    ],
    informe: [
      'Raça, porte e comprimento atual do pelo',
      'Se há nós ou pelos embolados',
      'O corte que você imagina, com foto se tiver',
    ],
    agendar: 'Tosa',
    mensagem: 'Olá! Gostaria de informações sobre o serviço de tosa.',
  },
  {
    slug: 'hidratacao',
    nome: 'Hidratação',
    foto: 'pet-lacinhos-vermelhos',
    fotoAlt: 'Cachorro de pelo longo e liso, com lacinhos vermelhos, ao lado do banner do pet shop',
    resumo: 'Um cuidado extra para deixar o pelo mais macio e fácil de pentear.',
    tituloSeo: 'Hidratação de pelos para cachorro em Paço do Lumiar',
    descricaoSeo:
      'Hidratação de pelos para cães na Vila Nazaré, em Paço do Lumiar (MA). Peça informações pelo WhatsApp do Pet Shop Amor Canino.',
    texto: [
      'A hidratação é um cuidado com a pelagem que deixa os fios mais macios e fáceis de escovar.',
      'Costuma ser procurada para cães de pelo longo ou ressecado. Pergunte pelo WhatsApp se ela é indicada para o seu.',
    ],
    informe: [
      'Raça e tipo de pelo',
      'Alergias a produtos ou problemas de pele',
      'Se deseja fazer junto com banho ou tosa',
    ],
    agendar: 'Hidratação',
    mensagem: 'Olá! Gostaria de informações sobre o serviço de hidratação.',
  },
  {
    slug: 'racoes',
    nome: 'Rações',
    foto: 'racoes',
    fotoAlt: 'Grãos de ração coloridos vistos de perto, alguns em formato de ossinho',
    resumo: 'Ração para o seu pet perto de casa. Consulte marcas e tamanhos disponíveis.',
    tituloSeo: 'Rações para pets em Paço do Lumiar',
    descricaoSeo:
      'Rações no Pet Shop Amor Canino, na Vila Nazaré, em Paço do Lumiar (MA). Consulte marcas e disponibilidade pelo WhatsApp.',
    texto: [
      'Compre a ração do seu pet no bairro. Mande a marca e o peso do pacote pelo WhatsApp e confirme se tem na loja antes de sair de casa.',
      'Vai trocar de ração? Faça a mudança aos poucos, misturando a nova com a antiga, e converse com o veterinário se o seu pet tem alguma restrição.',
    ],
    informe: [
      'Marca e sabor que o seu pet come hoje',
      'Idade e porte do animal',
      'Tamanho do pacote que você procura',
    ],
    mensagem: 'Olá! Gostaria de consultar as rações disponíveis.',
  },
  {
    slug: 'acessorios',
    nome: 'Acessórios',
    foto: 'pet-laco-rosa',
    fotoAlt: 'Filhote caramelo com laço rosa no pescoço',
    enquadramento: 'object-[50%_35%]',
    resumo: 'Itens para a rotina do seu pet. Pergunte o que há na loja hoje.',
    tituloSeo: 'Acessórios para pets em Paço do Lumiar',
    descricaoSeo:
      'Acessórios para pets no Pet Shop Amor Canino, na Vila Nazaré, em Paço do Lumiar (MA). Consulte os itens disponíveis pelo WhatsApp.',
    texto: [
      'Diga o que você procura e a gente confirma pelo WhatsApp o que há disponível na loja.',
      'Para itens de vestir ou de passeio, meça antes o pescoço e o peito do seu pet com uma fita métrica. Assim fica mais fácil acertar o tamanho.',
    ],
    informe: [
      'O tipo de acessório que você procura',
      'Porte do animal e medidas de pescoço e peito',
      'Cor ou estilo de preferência',
    ],
    mensagem: 'Olá! Gostaria de consultar os acessórios disponíveis.',
  },
]
