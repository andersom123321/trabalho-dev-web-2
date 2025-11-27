'use client'

import { useAuth } from '@/contexts/AuthContext'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function Header() {
  const { user, logout } = useAuth()
  const router = useRouter()

  const handleLogout = () => {
    logout()
    router.push('/')
  }

  if (!user) {
    return null
  }

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div>
            <Link href="/posts" className="text-2xl font-bold text-primary">
              Blog Acadêmico
            </Link>
          </div>
          
          <nav className="hidden md:flex space-x-8">
            <Link 
              href="/posts" 
              className="text-gray-600 hover:text-primary font-medium transition-colors"
            >
              Ver Posts
            </Link>
            <Link 
              href="/perfil/listar-posts" 
              className="text-gray-600 hover:text-primary font-medium transition-colors"
            >
              Meus Posts
            </Link>
            <Link 
              href="/perfil/editar" 
              className="text-gray-600 hover:text-primary font-medium transition-colors"
            >
              Perfil
            </Link>
          </nav>

          <div className="flex items-center space-x-4">
            <span className="text-gray-600">
              Olá, {user.nome} {user.sobrenome}
            </span>
            <button
              onClick={handleLogout}
              className="text-gray-600 hover:text-primary font-medium transition-colors"
            >
              Sair
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
