// Incremental: máximo entre sesiones, sin sumar las pausas ni entradas recientes.
// https://github.com/GoogleChrome/web-vitals/blob/main/src/lib/LayoutShiftManager.ts
export function createCLS() {
  let first, last, score = 0, peak = 0
  return ({startTime, value, hadRecentInput}) => {
    if (hadRecentInput) return peak
    if (last === undefined || startTime - last >= 1000 || startTime - first >= 5000) {
      first = startTime
      score = 0
    }
    last = startTime
    score += value
    peak = Math.max(peak, score)
    return peak
  }
}
