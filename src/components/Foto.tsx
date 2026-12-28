type Props = { nome: string; alt: string; className?: string; sizes?: string; prioridade?: boolean }

/** Foto otimizada: "nome" é o arquivo em fotos-originais/, sem extensão. */
export function Foto({ nome, alt, className, sizes = '100vw', prioridade }: Props) {
  return (
    <img
      src={`/fotos/${nome}-1000.webp`}
      srcSet={`/fotos/${nome}-480.webp 480w, /fotos/${nome}-1000.webp 1000w`}
      sizes={sizes}
      alt={alt}
      loading={prioridade ? 'eager' : 'lazy'}
      fetchPriority={prioridade ? 'high' : undefined}
      decoding="async"
      className={`object-cover ${className ?? ''}`}
    />
  )
}
