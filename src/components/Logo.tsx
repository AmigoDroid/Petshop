import { empresa } from '../config/empresa.ts'

/** Cachorro com focinho em forma de coração. */
export function Simbolo({ className = 'size-11' }: { className?: string }) {
  return (
    <svg viewBox="6 10 52 46" className={className} aria-hidden="true">
      <path d="M18 14c-9 1-13 11-11 22 1 5 6 6 9 2l6-20zM46 14c9 1 13 11 11 22-1 5-6 6-9 2l-6-20z" fill="#f5922f" />
      <path d="M32 11c-12 0-17 8-17 20 0 13 8 23 17 23s17-10 17-23c0-12-5-20-17-20z" fill="#fff" />
      <circle cx="24.5" cy="27" r="2.8" fill="#0d3b3e" />
      <circle cx="39.5" cy="27" r="2.8" fill="#0d3b3e" />
      <path
        d="M32 45c-5-3.300-7-5.600-7-8.200 0-2.100 1.600-3.500 3.500-3.500 1.500 0 2.800.8 3.500 2.200.7-1.400 2-2.200 3.500-2.200 1.900 0 3.500 1.400 3.500 3.500 0 2.600-2 4.900-7 8.200z"
        fill="#0d3b3e"
      />
    </svg>
  )
}

export function Logo() {
  return (
    <a href="/" className="flex items-center gap-3 text-white" aria-label={`${empresa.nome}, página inicial`}>
      <Simbolo />
      <span className="font-titulo leading-none">
        <span className="block text-sm text-areia-escura">Pet Shop</span>
        <span className="mt-0.5 block text-xl font-semibold sm:text-2xl">Amor Canino</span>
      </span>
    </a>
  )
}
