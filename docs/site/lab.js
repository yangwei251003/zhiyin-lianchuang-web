(() => {
  const root = document.querySelector('#lab')
  const el = id => root.querySelector('#' + id)
  const say = text => { el('feedback').textContent = text }
  function choose(id, callback) {
    const buttons = [...el(id).querySelectorAll('button')]
    buttons.forEach((b,i) => b.onclick = () => {
      buttons.forEach(item => item.setAttribute('aria-pressed', String(b === item)))
      callback(i)
    })
  }
  const key = 'zhiyin.sample.v1'
  let role = 0, spec = null
  function draw() {
    say(spec ? 'ZY–01 / ' + spec.paper + ' · ' + spec.count + ' 份' : '请先暂存一份规格。')
    el('next').textContent = !spec ? '' : role ? '待确认 · 纸张克重、折线压痕和打样时间。未收到印刷文件，暂不报价。' : '发送前 · 补充纸张克重、交付时间与折页方向。这里不会发给印刷厂。'
  }
  choose('roles',i => { role = i; draw() })
  function update(action) {
    try {
      if (action === 'clear') {
        localStorage.removeItem(key)
        spec = null
        el('paper').selectedIndex = 0
        el('count').value = ''
      } else {
        const data = action === 'load' ? JSON.parse(localStorage.getItem(key) || 'null') :
          {paper:el('paper').value,count:el('count').valueAsNumber}
        if (action === 'load' && !data) return
        if (!Array.from(el('paper').options).some(o=>o.value===data.paper) ||
          !Number.isInteger(data.count) || data.count < 1 || data.count > 1000000) {
          el('state').textContent = '请核对纸张与份数（1 到 100 万的整数）。'
          return
        }
        if (action === 'save') localStorage.setItem(key,JSON.stringify(data))
        spec = data
        el('paper').value = data.paper
        el('count').value = data.count
      }
      el('state').textContent = spec ? '已读取本机样单。' : '已清除。'
      draw()
    } catch { el('state').textContent = '本机存储不可用或样单损坏，可尝试清除。' }
  }
  el('save').onclick = () => update('save')
  el('clear').onclick = () => update('clear')
  for (const id of ['count','paper']) el(id).oninput = () => { el('state').textContent = '更改尚未暂存。' }
  update('load')
})()
