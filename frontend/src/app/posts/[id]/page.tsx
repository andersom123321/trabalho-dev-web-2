'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { toast } from 'react-toastify'
import Header from '@/components/Header'
import ProtectedRoute from '@/components/ProtectedRoute'
import { useParams } from 'next/navigation'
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

export default function PostDetailPage() {
  const { user } = useAuth()
  const params = useParams()
  const postId = params.id as string
  
  const [post, setPost] = useState<Post | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isLiking, setIsLiking] = useState(false)

  const fetchPost = async () => {
    setIsLoading(true)
    try {
      const response = await fetch(`http://localhost:3000/api/posts/getPostById?id=${postId}&user_id=${user?.id}`)
      const data = await response.json()

      if (response.ok) {
        setPost(data)
      } else {
        toast.error('Erro ao carregar post')
      }
    } catch (error) {
      console.error('Erro na requisição:', error)
      toast.error('Erro de conexão. Verifique sua internet.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleLike = async () => {
    if (!post || isLiking) return

    setIsLiking(true)
    try {
      const response = await fetch('http://localhost:3000/api/posts/updatelikes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          user_id: user?.id,
          post_id: post.id,
        }),
      })

      const data = await response.json()

      if (response.ok) {
        setPost(prev => prev ? {
          ...prev,
          likes_count: data.likes_count,
          liked_by_user: data.liked_by_user
        } : null)
        
        toast.success(post.liked_by_user ? 'Like removido!' : 'Post curtido!')
      } else {
        toast.error('Erro ao curtir post')
      }
    } catch (error) {
      console.error('Erro na requisição:', error)
      toast.error('Erro de conexão. Verifique sua internet.')
    } finally {
      setIsLiking(false)
    }
  }

  useEffect(() => {
    if (user && postId) {
      fetchPost()
    }
  }, [user, postId])

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {isLoading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-gray-600">Carregando post...</p>
            </div>
          ) : post ? (
            <article className="card">
              <header className="mb-8">
                <h1 className="text-3xl font-bold text-primary mb-4">
                  {post.titulo}
                </h1>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center mr-4">
                      {post.user.avatar_url ? (
                        <img 
                          src={getAvatarDisplayUrl(post.user.avatar_url)} 
                          alt={post.user.nome}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                      ) : (
                        <span className="text-gray-600 font-medium text-lg">
                          {post.user.nome?.charAt(0)}
                        </span>
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 text-lg">
                        {post.user.nome}
                      </p>
                      <p className="text-gray-500">
                        {formatDate(post.data_criacao)}
                      </p>
                    </div>
                  </div>
                  
                  <button
                    onClick={handleLike}
                    disabled={isLiking}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors disabled:opacity-50 ${
                      post.liked_by_user 
                        ? 'bg-primary text-white' 
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    <span className="text-lg">
                      {post.liked_by_user ? '👍' : '👍'}
                    </span>
                    <span>{post.likes_count}</span>
                  </button>
                </div>
              </header>
              
              <div className="prose max-w-none">
                <div className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                  {post.corpo}
                </div>
              </div>
            </article>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">Post não encontrado.</p>
            </div>
          )}
        </main>
      </div>
    </ProtectedRoute>
  )
}
