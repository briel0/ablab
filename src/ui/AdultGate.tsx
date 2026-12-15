import { useState } from 'preact/hooks'
import { NUMEROS_POR_EXTENSO, t } from '../strings'

// Porta para adultos (Q24): continha escrita por extenso, exige saber ler e somar.
function novaConta() {
  const a = 3 + Math.floor(Math.random() * 7)
  const b = 3 + Math.floor(Math.random() * 7)
  return { a, b }
}

export function AdultGate({ onPassar }: { onPassar: () => void }) {
  const [conta, setConta] = useState(novaConta)
  const [resposta, setResposta] = useState('')
  const [errou, setErrou] = useState(false)

  const enviar = (e: Event) => {
    e.preventDefault()
    if (Number(resposta) === conta.a + conta.b) return onPassar()
    setErrou(true)
    setResposta('')
    setConta(novaConta())
  }

  return (
    <form class="porta" onSubmit={enviar}>
      <h1>{t.porta.titulo}</h1>
      {errou && <p class="aviso">{t.porta.errado}</p>}
      <label for="porta-resposta">
        {t.porta.pergunta(NUMEROS_POR_EXTENSO[conta.a], NUMEROS_POR_EXTENSO[conta.b])}
      </label>
      <div class="porta-linha">
        <input
          id="porta-resposta"
          inputMode="numeric"
          pattern="[0-9]*"
          autoComplete="off"
          aria-label={t.porta.resposta}
          value={resposta}
          onInput={(e) => setResposta((e.target as HTMLInputElement).value)}
        />
        <button type="submit" class="botao">
          {t.porta.entrar}
        </button>
      </div>
    </form>
  )
}
