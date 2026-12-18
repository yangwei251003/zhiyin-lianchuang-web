'use client'

import Link from 'next/link'
import { useState } from 'react'
import { papers, previewSpec } from '@/lib/local-spec'

const key = 'zhiyin.paper.v1'
export function LocalSpec({ append }: { append?: (line: string) => boolean }) {
  const [preview, show] = useState('')
  const [message, tell] = useState('')
  function handle(action: 'clear' | 'load' | 'save', spec?: unknown) {
    show('')
    try {
      if (action === 'clear') {
        localStorage.removeItem(key)
        tell('本机暂存已清除，已带入的表单内容仍保留。')
        return
      }
      const value = action === 'load' ? JSON.parse(localStorage.getItem(key) || 'null') : spec
      const line = previewSpec(value)
      if (!line) return tell(action === 'load' ? '没有可用暂存，请到订单大厅填写。' : '请填写 1 至 100 万之间的整数。')
      if (action === 'save') localStorage.setItem(key, JSON.stringify(value))
      show(line)
      tell(action === 'save' ? '已更新本机暂存。' : '请确认这是你的规格。')
    } catch {
      tell('本机存储受限或内容损坏，请清除或手动填写。')
    }
  }

  return <details className="mb-6 rounded-xl border border-line bg-white p-5 text-sm text-ink-primary">
    <summary className="cursor-pointer font-bold">{append ? '从本机预览印刷规格' : '暂存规格 · 无需登录'}</summary>
    <p className="my-3">只在此浏览器保留一份规格。共用设备请用后清除。暂存不会发布订单。</p>
    {!append && <form className="flex flex-wrap items-end gap-3" onSubmit={event => {
      event.preventDefault()
      const data = new FormData(event.currentTarget)
      handle('save', { paper: data.get('paper'), count: Number(data.get('count')) })
    }}>
      <label>纸张<select name="paper" className="block rounded border p-2">{papers.map(p => <option key={p}>{p}</option>)}</select></label>
      <label>份数<input name="count" className="block w-32 rounded border p-2" type="number" min={1} max={1000000} required /></label>
      <button className="rounded bg-primary px-4 py-2 text-white">保存到本机</button>
    </form>}
    <div className="flex flex-wrap gap-5 py-3">
      <button type="button" className="underline" onClick={() => handle('load')}>查看暂存</button>
      <button type="button" className="underline" onClick={() => handle('clear')}>清除暂存</button>
    </div>
    <p role="status">{message} <strong>{preview}</strong></p>
    {preview && (append ? <button type="button" className="mt-3 underline" onClick={() => {
      tell(append('印刷规格：' + preview) ? '已追加到描述，请补齐其他要求后再提交。' : '描述已含相同规格或追加后超过 500 字。')
      show('')
    }}>确认追加到需求描述</button> : <Link className="mt-3 inline-block underline" href="/orders/publish">登录后到发布页核对规格</Link>)}
  </details>
}
