import { somLigado } from './settings'

// Sons sintetizados na hora (Web Audio): nenhum arquivo para baixar, funciona offline.

let ctx: AudioContext | null = null

function audio(): AudioContext | null {
  if (!somLigado.value) return null
  if (!ctx || ctx.state === 'closed') {
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AC) return null
    ctx = new AC()
  }
  // Não só 'suspended': o Safari usa 'interrupted' depois de uma ligação ou de trocar para o Zoom,
  // e sem retomar o som ficaria mudo até recarregar a página.
  if (ctx.state !== 'running') ctx.resume().catch(() => {})
  return ctx
}

function nota(c: AudioContext, freq: number, inicio: number, dur: number, tipo: OscillatorType = 'sine', vol = 0.18, freqFim?: number) {
  const t = c.currentTime + inicio
  const osc = c.createOscillator()
  const g = c.createGain()
  osc.type = tipo
  osc.frequency.setValueAtTime(freq, t)
  if (freqFim) osc.frequency.exponentialRampToValueAtTime(freqFim, t + dur)
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(vol, t + 0.01)
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  osc.connect(g).connect(c.destination)
  osc.start(t)
  osc.stop(t + dur + 0.02)
}

export const sfx = {
  toque() {
    const c = audio()
    if (c) nota(c, 660, 0, 0.08, 'triangle', 0.12)
  },
  passo() {
    const c = audio()
    if (c) nota(c, 440, 0, 0.1, 'square', 0.06)
  },
  bonk() {
    const c = audio()
    if (c) nota(c, 220, 0, 0.25, 'sawtooth', 0.12, 70)
  },
  /** Peça que não pode andar (Q46): curto e macio, não é bronca. */
  nao() {
    const c = audio()
    if (!c) return
    nota(c, 330, 0, 0.07, 'triangle', 0.1)
    nota(c, 262, 0.08, 0.1, 'triangle', 0.1)
  },
  // Q53: o som de cada figura que funciona ao toque. Curtos, e só no toque da criança.
  decolar() {
    const c = audio()
    if (!c) return
    ;[0, 0.25, 0.5].forEach((t) => nota(c, 880, t, 0.08, 'square', 0.06))
    nota(c, 70, 0.6, 1.2, 'sawtooth', 0.1, 40)
    nota(c, 200, 0.8, 1.6, 'triangle', 0.12, 900)
  },
  brotar() {
    const c = audio()
    if (!c) return
    ;[0.3, 0.55, 0.8].forEach((t) => nota(c, 1200, t, 0.06, 'sine', 0.08, 600))
    ;[523, 659, 784, 1047].forEach((f, i) => nota(c, f, 1.3 + i * 0.12, 0.2, 'triangle', 0.14))
  },
  torrar() {
    const c = audio()
    if (!c) return
    nota(c, 300, 0, 0.06, 'square', 0.08)
    nota(c, 110, 0.2, 1.6, 'triangle', 0.05)
    nota(c, 1568, 2.25, 0.6, 'sine', 0.18)
  },
  bolhas() {
    const c = audio()
    if (!c) return
    ;[0, 0.12, 0.2, 0.35, 0.5].forEach((t, i) => nota(c, 300 + i * 60, t, 0.1, 'sine', 0.1, 900 + i * 80))
    ;[659, 784, 988].forEach((f, i) => nota(c, f, 0.9 + i * 0.15, 0.18, 'triangle', 0.12))
  },
  chocar() {
    const c = audio()
    if (!c) return
    ;[0.2, 0.5, 0.8].forEach((t) => nota(c, 180, t, 0.05, 'square', 0.1))
    nota(c, 1400, 1.4, 0.12, 'sine', 0.14, 1900)
    nota(c, 1400, 1.6, 0.12, 'sine', 0.14, 1900)
  },
  reacao() {
    const c = audio()
    if (!c) return
    nota(c, 160, 0, 2.2, 'triangle', 0.06, 260)
    ;[2.2, 2.32, 2.44, 2.56].forEach((t) => nota(c, 500, t, 0.04, 'square', 0.08))
    nota(c, 200, 2.75, 0.4, 'sine', 0.14, 700)
    nota(c, 1319, 3.1, 1, 'sine', 0.18)
    nota(c, 1976, 3.1, 0.8, 'sine', 0.08)
  },
  luzes() {
    const c = audio()
    if (!c) return
    nota(c, 900, 0, 0.04, 'square', 0.1)
    ;[523, 659, 784, 1047].forEach((f, i) => nota(c, f, 0.5 + i * 0.4, 0.2, 'triangle', 0.12))
  },
  ligar() {
    const c = audio()
    if (!c) return
    nota(c, 120, 0, 1.4, 'sawtooth', 0.05, 600)
    nota(c, 784, 1.9, 0.15, 'square', 0.08)
    nota(c, 1175, 2.05, 0.3, 'square', 0.08)
  },
  acerto() {
    const c = audio()
    if (!c) return
    ;[523, 659, 784, 1047].forEach((f, i) => nota(c, f, i * 0.09, 0.18, 'triangle', 0.16))
  },
  /** O "jeito" do robô (Q15): cada um tem seu som de comemoração. */
  jeito(n: number) {
    const c = audio()
    if (!c) return
    if (n === 0) [392, 523, 659, 784].forEach((f, i) => nota(c, f, i * 0.08, 0.16, 'triangle'))
    else if (n === 1) [880, 440, 880, 660].forEach((f, i) => nota(c, f, i * 0.12, 0.1, 'square', 0.08))
    else if (n === 2) [0, 1, 2, 3, 4, 5].forEach((i) => nota(c, i % 2 ? 784 : 988, i * 0.06, 0.08, 'sine'))
    else nota(c, 300, 0, 0.5, 'triangle', 0.18, 1200)
  },
}
