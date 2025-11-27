'use client'

import Link from 'next/link'
import { useAuth } from '@/contexts/AuthContext'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function Home() {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && user) {
      router.push('/posts')
    }
  }, [user, isLoading, router])

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando...</p>
        </div>
      </div>
    )
  }

  if (user) {
    return null
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="max-w-md w-full mx-auto p-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-primary mb-4">
            Blog Acadêmico
          </h1>
          <p className="text-gray-600 text-lg">
            Uma plataforma moderna para compartilhar conhecimento
          </p>
        </div>
        
        <div className="space-y-4">
          <Link 
            href="/login" 
            className="btn-primary w-full block text-center"
          >
            Fazer Login
          </Link>
          
          <Link 
            href="/register" 
            className="btn-secondary w-full block text-center"
          >
            Criar Conta
          </Link>
        </div>
      </div>
    </div>
  )
}
