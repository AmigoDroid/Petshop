/**
 * GALERIA: para usar fotos reais do pet shop
 * 1. coloque o arquivo .jpg em fotos-originais/ (ex.: thor-banho.jpg)
 * 2. adicione uma linha abaixo com o nome do arquivo, sem extensão
 */

export type FotoGaleria = { foto: string; alt: string; legenda: string; /** Ocupa dois espaços na grade. */ larga?: boolean; /** Parte da foto que aparece quando ela é cortada. */ enquadramento?: string }

/** Mude para true se incluir fotos que não são do pet shop: o site passa a avisar. */
export const fotosIlustrativas = false

export const galeria: FotoGaleria[] = [
  { foto: 'pet-spayk', alt: 'Cachorro caramelo sorrindo, com bandana azul de ossinhos', legenda: 'Spayk e seu sorriCÃO' },
  { foto: 'pet-dupla-lulus', alt: 'Dois lulus da Pomerânia lado a lado, com laços no pescoço', legenda: 'Dupla de laço', larga: true },
  { foto: 'pet-theo', alt: 'Cachorro claro de cabeça inclinada, com bandana verde', legenda: 'Theo' },
  { foto: 'pet-bandana-amarela', alt: 'Filhote preto e caramelo deitado, com bandana amarela', legenda: 'Pequeno herói' },
  { foto: 'pet-laco-rosa', alt: 'Filhote caramelo deitado, com laço rosa no pescoço', legenda: 'Laço rosa' },
  { foto: 'pet-amor-canino-dourado', alt: 'Cachorro cinza com laço e gravata de bolinhas diante do letreiro dourado Amor Canino', legenda: 'Pose no nosso letreiro', enquadramento: 'object-[50%_75%]' },
  { foto: 'pet-laco-vermelho', alt: 'Cachorro branco de boca aberta, com laço vermelho', legenda: 'Laço vermelho' },
  { foto: 'pet-gravata-amarela', alt: 'Cachorro branco com gravata amarela em frente ao banner do pet shop', legenda: 'Gravata amarela' },
  { foto: 'pet-lacinhos-vermelhos', alt: 'Cachorro de pelo longo com lacinhos vermelhos ao lado do banner do pet shop', legenda: 'Lacinhos vermelhos', larga: true },
  { foto: 'pet-pelagem-caramelo', alt: 'Cachorro de pelo longo caramelo e branco visto de costas', legenda: 'Pelagem de respeito', enquadramento: 'object-[50%_30%]' },
]
