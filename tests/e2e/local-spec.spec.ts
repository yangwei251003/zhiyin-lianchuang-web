import { test, expect } from '@playwright/test'
test('local guest specification survives reload without posting',async({page})=>{
 const writes:string[]=[]
 page.on('request',r=>{if(r.method()==='POST' && r.url().includes('/api/business/'))writes.push(r.url())})
 await page.goto('/orders')
 await page.locator('summary').filter({hasText:'暂存规格'}).click()
 await page.getByLabel('份数').fill('355')
 await page.getByText('保存到本机',{exact:true}).click()
 await expect(page.getByText('铜版纸 · 355 份')).toBeVisible()
 await page.reload()
 await page.locator('summary').filter({hasText:'暂存规格'}).click()
 await page.getByText('查看暂存',{exact:true}).click()
 await expect(page.getByText('铜版纸 · 355 份')).toBeVisible()
 await page.getByText('清除暂存',{exact:true}).click()
 await expect(page.getByText('铜版纸 · 355 份')).toHaveCount(0)
 expect(writes).toEqual([])
})
