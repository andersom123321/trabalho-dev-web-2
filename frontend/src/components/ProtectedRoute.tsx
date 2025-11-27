'use client'

import { useAuth } from '@/contexts/AuthContext'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

interface ProtectedRouteProps {
  children: React.ReactNode
  requireAuth?: boolean
  redirectTo?: string
}

export default function ProtectedRoute({ 
  children, 
  requireAuth = true, 
  redirectTo = '/' 
}: ProtectedRouteProps) {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading) {
      if (requireAuth && !user) {
        // Usuário não autenticado tentando acessar rota protegida
        router.push(redirectTo)
      } else if (!requireAuth && user) {
        // Usuário autenticado tentando acessar rota de login/registro
        router.push('/posts')
      }
    }
  }, [user, isLoading, requireAuth, redirectTo, router])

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

  // Se não requer autenticação e usuário está autenticado, não renderiza
  if (!requireAuth && user) {
    return null
  }

  // Se requer autenticação e usuário não está autenticado, não renderiza
  if (requireAuth && !user) {
    return null
  }

  return <>{children}</>
}
