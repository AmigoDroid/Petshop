import { horarios } from '../config/empresa.ts'

export function Horarios() {
  if (!horarios.length) return <p>Consulte o horário de hoje pelo WhatsApp antes de sair de casa.</p>
  return (
    <ul>
      {horarios.map((h) => (
        <li key={h.dias}>
          {h.dias}: {h.abre} às {h.fecha}
        </li>
      ))}
    </ul>
  )
}
