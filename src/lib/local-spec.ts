export const papers = ['铜版纸','哑粉纸','白卡纸','牛皮纸']
export function previewSpec(value: unknown) {
  if (!value || typeof value !== 'object') return null
  const { paper, count } = value as Record<string, unknown>
  if (typeof paper !== 'string' || !papers.includes(paper) ||
    typeof count !== 'number' || !Number.isInteger(count) || count < 1 || count > 1000000) return null
  return `${paper} · ${count} 份`
}
