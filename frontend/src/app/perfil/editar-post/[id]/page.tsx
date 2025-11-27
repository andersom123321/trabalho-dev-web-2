'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { toast } from 'react-toastify'
import Header from '@/components/Header'
import ProtectedRoute from '@/components/ProtectedRoute'

interface Post {
  id: number
  titulo: string
  corpo: string
}

export default function EditarPostPage() {
  const { user } = useAuth()
  const router = useRouter()
  const params = useParams()
  const postId = params.id as string
  
  const [formData, setFormData] = useState({
    titulo: '',
    corpo: '',
  })
  const [isLoading, setIsLoading] = useState(false)
  const [isLoadingPost, setIsLoadingPost] = useState(true)

  const fetchPost = async () => {
    setIsLoadingPost(true)
    try {
      const response = await fetch(`http://localhost:3000/api/posts/getPostById?id=${postId}&user_id=${user?.id}`)
      const data = await response.json()

      if (response.ok) {
        setFormData({
          titulo: data.titulo,
          corpo: data.corpo,
        })
      } else {
        toast.error('Erro ao carregar post')
        router.push('/perfil/listar-posts')
      }
    } catch (error) {
      console.error('Erro na requisição:', error)
      toast.error('Erro de conexão. Verifique sua internet.')
      router.push('/perfil/listar-posts')
    } finally {
      setIsLoadingPost(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await fetch('http://localhost:3000/api/posts/updatePost', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: parseInt(postId),
          titulo: formData.titulo,
          corpo: formData.corpo,
        }),
      })

      const data = await response.json()

      if (response.ok) {
        toast.success('Post atualizado com sucesso!')
        router.push('/perfil/listar-posts')
      } else if (response.status === 400) {
        toast.error(data.message || 'Dados inválidos')
      } else if (response.status === 500) {
        toast.error('Erro inesperado. Tente novamente.')
      } else {
        toast.error(data.message || 'Erro ao atualizar post')
      }
    } catch (error) {
      console.error('Erro na requisição:', error)
      toast.error('Erro de conexão. Verifique sua internet.')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    if (user && postId) {
      fetchPost()
    }
  }, [user, postId])

  if (isLoadingPost) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-background">
          <Header />
          <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-gray-600">Carregando post...</p>
            </div>
          </main>
        </div>
      </ProtectedRoute>
    )
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-primary">Editar Post</h1>
            <p className="text-gray-600 mt-2">Atualize o conteúdo do seu post</p>
          </div>

          <form onSubmit={handleSubmit} className="card">
            <div className="space-y-6">
              <div>
                <label htmlFor="titulo" className="block text-sm font-medium text-gray-700 mb-2">
                  Título do Post *
                </label>
                <input
                  id="titulo"
                  name="titulo"
                  type="text"
                  required
                  className="input-field"
                  placeholder="Digite o título do seu post..."
                  value={formData.titulo}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label htmlFor="corpo" className="block text-sm font-medium text-gray-700 mb-2">
                  Conteúdo *
                </label>
                <textarea
                  id="corpo"
                  name="corpo"
                  rows={12}
                  required
                  className="input-field resize-none"
                  placeholder="Escreva o conteúdo do seu post aqui..."
                  value={formData.corpo}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="flex justify-end space-x-4 mt-8">
              <button
                type="button"
                onClick={() => router.push('/perfil/listar-posts')}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Salvando...' : 'Salvar Alterações'}
              </button>
            </div>
          </form>
        </main>
      </div>
    </ProtectedRoute>
  )
}
