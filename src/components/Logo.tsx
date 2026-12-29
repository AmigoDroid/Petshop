import { empresa } from '../config/empresa.ts'

/** Logo oficial, em vetor. A versão completa tem fundo amarelo e a frase "Banho · Tosa · Rações · Acessórios". */
export function Logo({ completa = false, className = 'h-16' }: { completa?: boolean; className?: string }) {
  const [src, largura, altura] = completa ? ['/logo-completa.svg', 1032, 620] : ['/logo.svg', 856, 463]
  const frase = completa ? ': banho, tosa, rações e acessórios' : ''
  return (
    <a href="/" className="inline-block shrink-0">
      <img src={src} width={largura} height={altura} alt={`${empresa.nome}${frase}, página inicial`} className={`w-auto ${className}`} />
    </a>
  )
}
