// Versão mínima do WhatsApp Web anunciada ao ligar (PR #2939 do Baileys, 29/11/2026).
// O WhatsApp recusa com 405 as versões mais antigas, e a lista do Baileys pode estar atrasada.
export const VERSAO_MINIMA_WA = [2, 3000, 1056491763]

export function versaoSegura(v) {
  const a = Array.isArray(v) ? v : []
  for (let i = 0; i < 3; i++) {
    const d = (Number(a[i]) || 0) - VERSAO_MINIMA_WA[i]
    if (d > 0) return a
    if (d < 0) return VERSAO_MINIMA_WA
  }
  return a
}
