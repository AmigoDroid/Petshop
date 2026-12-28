import { renderToString } from 'react-dom/server'
import { App } from './App.tsx'
import { empresa } from './config/empresa.ts'

export { gerarHead, paginas, paginaNaoEncontrada } from './lib/seo.ts'
export const dominioConfigurado = empresa.dominio
export const renderizar = (caminho: string) => renderToString(<App caminho={caminho} />)
