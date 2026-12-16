import { intentLabel, returnPath } from '@/lib/auth/return-path'
import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { AuthShell } from '@/components/auth/AuthShell'
import { LoginForm } from '@/components/auth/LoginForm'

export const metadata: Metadata = {
  title: '登录 · 智印联创',
  description: '登录智印联创账户，继续使用印刷产业协同服务。',
}

export const dynamic = 'force-dynamic'

interface LoginPageProps {
  searchParams: Promise<{ [key: string]: string | undefined }>
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams
  const from = returnPath(params.from)
  const nextStep = <p>登录后将前往{intentLabel(from)}，仍需手动确认提交。</p>

  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return <AuthShell>{nextStep}<p role="status">登录服务尚未配置。请按照项目 README 配置自己的 Supabase 后再使用账号功能。</p></AuthShell>
  }

  const supabase = await createClient()
  const {
    data: { session },
  } = await supabase.auth.getSession()
  if (session) {
    redirect(from || '/')
  }

  return (
    <AuthShell>
      {from !== '/' && nextStep}
      <LoginForm from={from} />
    </AuthShell>
  )
}
