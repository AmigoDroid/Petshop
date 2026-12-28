/**
 * GALERIA: para usar fotos reais do pet shop
 * 1. coloque o arquivo .jpg em fotos-originais/ (ex.: thor-banho.jpg)
 * 2. adicione uma linha abaixo com o nome do arquivo, sem extensão
 */

export type FotoGaleria = { foto: string; alt: string; legenda: string }

/** Mude para true se incluir fotos que não são do pet shop: o site passa a avisar. */
export const fotosIlustrativas = false

export const galeria: FotoGaleria[] = [
  { foto: 'pet-gravata-amarela', alt: 'Cachorro branco com gravata amarela em frente ao banner do pet shop', legenda: 'Gravata amarela' },
  { foto: 'pet-dupla-lulus', alt: 'Dois lulus da Pomerânia lado a lado, com laços no pescoço', legenda: 'Dupla de laço' },
  { foto: 'pet-lacinhos-vermelhos', alt: 'Cachorro de pelo longo com lacinhos vermelhos ao lado do banner do pet shop', legenda: 'Lacinhos vermelhos' },
]
