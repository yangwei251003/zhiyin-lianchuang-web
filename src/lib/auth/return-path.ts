export function returnPath(value: unknown): string {
  if (typeof value !== 'string' || !value.startsWith('/') || /[\\\x00-\x1f]/.test(value)) return '/'
  try {
    const url = new URL(value, 'https://app.invalid')
    if (url.origin !== 'https://app.invalid' || value.startsWith('//') ||
        url.pathname.startsWith('//') || /^\/login\/?$/.test(url.pathname)) return '/'
    return url.pathname + url.search + url.hash
  } catch {
    return '/'
  }
}

export function intentLabel(path: string): string {
  switch (path.split(/[?#]/)[0]) {
    case '/orders/publish': return '发布需求'
    case '/orders/publish-capacity': return '发布供给'
    default: return path === '/' ? '首页' : '上次访问的页面'
  }
}
