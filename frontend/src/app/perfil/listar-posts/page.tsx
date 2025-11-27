'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { toast } from 'react-toastify'
import Header from '@/components/Header'
import ProtectedRoute from '@/components/ProtectedRoute'
import Link from 'next/link'

interface Post {
  id: number
  titulo: string
  corpo: string
  data_criacao: string
  likes_count: number
}

export default function ListarPostsPage() {
  const { user } = useAuth()
  const router = useRouter()
  const [posts, setPosts] = useState<Post[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [deletingId, setDeletingId] = useState<number | null>(null)

  const fetchPosts = async () => {
    setIsLoading(true)
    try {
      const response = await fetch(`http://localhost:3000/api/posts/getAllPostsByUserId?user_id=${user?.id}`)
      const data = await response.json()

      if (response.ok) {
        setPosts(data)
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

  const handleDelete = async (postId: number) => {
    if (!confirm('Tem certeza que deseja deletar este post?')) {
      return
    }

    setDeletingId(postId)
    try {
      const response = await fetch('http://localhost:3000/api/posts/deletePost', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: postId,
        }),
      })

      const data = await response.json()

      if (response.ok) {
        toast.success('Post deletado com sucesso!')
        setPosts(posts.filter(post => post.id !== postId))
      } else {
        toast.error(data.message || 'Erro ao deletar post')
      }
    } catch (error) {
      console.error('Erro na requisição:', error)
      toast.error('Erro de conexão. Verifique sua internet.')
    } finally {
      setDeletingId(null)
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
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold text-primary">Meus Posts</h1>
                <p className="text-gray-600 mt-2">Gerencie seus posts</p>
              </div>
              <button
                onClick={() => router.push('/perfil/criar-post')}
                className="btn-primary"
              >
                Criar Novo Post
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
              <p className="text-gray-600 text-lg mb-4">Você ainda não criou nenhum post.</p>
              <button
                onClick={() => router.push('/perfil/criar-post')}
                className="btn-primary"
              >
                Criar Primeiro Post
              </button>
            </div>
          ) : (
            <div className="card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Título
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Data
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Likes
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Ações
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {posts.map((post) => (
                      <tr key={post.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900 max-w-xs truncate">
                            {post.titulo}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {formatDate(post.data_criacao)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {post.likes_count}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                          <Link
                            href={`/perfil/editar-post/${post.id}`}
                            className="text-primary hover:text-primary-600"
                          >
                            Editar
                          </Link>
                          <button
                            onClick={() => handleDelete(post.id)}
                            disabled={deletingId === post.id}
                            className="text-red-600 hover:text-red-800 disabled:opacity-50"
                          >
                            {deletingId === post.id ? 'Deletando...' : 'Deletar'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      </div>
    </ProtectedRoute>
  )
}
