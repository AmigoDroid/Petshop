import { empresa } from '../config/empresa.ts'

/** Logo da fachada, redesenhada em vetor (public/logo.svg). */
export function Logo({ className = 'h-[4.1rem]' }: { className?: string }) {
  return (
    <a href="/" className="inline-block shrink-0">
      <img src="/logo.svg" width="880" height="572" alt={`${empresa.nome}, página inicial`} className={`w-auto ${className}`} />
    </a>
  )
}
