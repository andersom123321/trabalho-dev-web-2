'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { toast } from 'react-toastify'
import Header from '@/components/Header'
import ProtectedRoute from '@/components/ProtectedRoute'
import Link from 'next/link'
import { getAvatarDisplayUrl } from '@/utils/avatar'

interface User {
  id: number
  nome: string
  avatar_url?: string
}

interface Post {
  id: number
  titulo: string
  corpo: string
  data_criacao: string
  user: User
  likes_count: number
  liked_by_user: boolean
}

export default function PostsPage() {
  const { user } = useAuth()
  const [posts, setPosts] = useState<Post[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const fetchPosts = async (searchTitle?: string) => {
    setIsLoading(true)
    try {
      let url = `http://localhost:3000/api/posts/getAllPosts?user_id=${user?.id}`
      if (searchTitle) {
        url = `http://localhost:3000/api/posts/getPostByTitle?title=${encodeURIComponent(searchTitle)}&user_id=${user?.id}`
      }

      const response = await fetch(url)
      const data = await response.json()

      if (response.ok) {
        setPosts(data)
        if (searchTitle) {
          toast.success(`${data.length} post(s) encontrado(s) para "${searchTitle}"`)
        }
      } else {
        toast.error('Erro ao carregar posts')
      }
    } catch (error) {
      console.error('Erro na requisição:', error)
      toast.error('Erro de conexão. Verifique sua internet.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleSearch = () => {
    fetchPosts(searchTerm)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

  useEffect(() => {
    if (user) {
      fetchPosts()
    }
  }, [user])

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    })
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-primary mb-6">Todos os Posts</h1>
            
            <div className="flex gap-4 mb-6">
              <input
                type="text"
                placeholder="Buscar posts por título..."
                className="input-field flex-1"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyPress={handleKeyPress}
              />
              <button
                onClick={handleSearch}
                disabled={isLoading}
                className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Buscando...' : 'Buscar'}
              </button>
            </div>
          </div>

          {isLoading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-gray-600">Carregando posts...</p>
            </div>
          ) : posts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">Nenhum post encontrado.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {posts.map((post) => (
                <Link key={post.id} href={`/posts/${post.id}`}>
                  <div className="card hover:shadow-md transition-shadow cursor-pointer">
                    <h3 className="text-xl font-semibold text-primary mb-3 line-clamp-2">
                      {post.titulo}
                    </h3>
                    
                    <div className="flex items-center mb-4">
                      <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center mr-3">
                        {post.user.avatar_url ? (
                          <img 
                            src={getAvatarDisplayUrl(post.user.avatar_url)} 
                            alt={post.user.nome}
                            className="w-10 h-10 rounded-full object-cover"
                          />
                        ) : (
                          <span className="text-gray-600 font-medium">
                            {post.user.nome?.charAt(0)}
                          </span>
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">
                          {post.user.nome}
                        </p>
                        <p className="text-sm text-gray-500">
                          {formatDate(post.data_criacao)}
                        </p>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 line-clamp-3">
                      {post.corpo}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </main>
      </div>
    </ProtectedRoute>
  )
}