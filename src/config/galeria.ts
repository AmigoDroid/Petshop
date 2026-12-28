/**
 * GALERIA: para usar fotos reais do pet shop
 * 1. coloque o arquivo .jpg em fotos-originais/ (ex.: thor-banho.jpg)
 * 2. adicione uma linha abaixo com o nome do arquivo, sem extensão
 * 3. quando todas forem reais, mude fotosIlustrativas para false
 */

export type FotoGaleria = { foto: string; alt: string; legenda: string }

/** Enquanto for true, o site avisa que as fotos são ilustrativas. */
export const fotosIlustrativas = true

export const galeria: FotoGaleria[] = [
  { foto: 'galeria-gatinho-toalha', alt: 'Gatinho laranja e branco enrolado em uma toalha depois do banho', legenda: 'Toalha quentinha' },
  { foto: 'galeria-pelagem', alt: 'Cachorro de pelagem longa e escovada, em pé', legenda: 'Pelagem escovada' },
  { foto: 'galeria-filhote-banho', alt: 'Filhote de golden retriever tomando banho em uma pia', legenda: 'Primeiro banho' },
  { foto: 'galeria-branquinho', alt: 'Cachorro branco de pelo cacheado com a língua para fora', legenda: 'Branquinho feliz' },
  { foto: 'galeria-filhote-seco', alt: 'Filhote de shih-tzu com maltês de pelo seco e fofo', legenda: 'Seco e fofinho' },
  { foto: 'galeria-yorkshire', alt: 'Yorkshire deitado ao sol com a língua para fora', legenda: 'Descanso merecido' },
  { foto: 'galeria-gato', alt: 'Gato branco e cinza de pelo longo sentado', legenda: 'Pose de respeito' },
  { foto: 'galeria-maltes', alt: 'Cachorro branco de porte pequeno deitado em uma colcha vermelha', legenda: 'Pronto para o colo' },
]
