'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { toast } from 'react-toastify'
import Header from '@/components/Header'
import ProtectedRoute from '@/components/ProtectedRoute'

export default function CriarPostPage() {
  const { user } = useAuth()
  const router = useRouter()
  const [formData, setFormData] = useState({
    titulo: '',
    corpo: '',
  })
  const [isLoading, setIsLoading] = useState(false)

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
      const response = await fetch('http://localhost:3000/api/posts/createPost', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          user_id: user?.id,
          titulo: formData.titulo,
          corpo: formData.corpo,
        }),
      })

      const data = await response.json()

      if (response.ok) {
        toast.success('Post criado com sucesso!')
        router.push('/perfil/listar-posts')
      } else if (response.status === 400) {
        toast.error(data.message || 'Dados inválidos')
      } else if (response.status === 500) {
        toast.error('Erro inesperado. Tente novamente.')
      } else {
        toast.error(data.message || 'Erro ao criar post')
      }
    } catch (error) {
      console.error('Erro na requisição:', error)
      toast.error('Erro de conexão. Verifique sua internet.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-primary">Criar Novo Post</h1>
            <p className="text-gray-600 mt-2">Compartilhe seu conhecimento com a comunidade</p>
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
                {isLoading ? 'Criando...' : 'Criar Post'}
              </button>
            </div>
          </form>
        </main>
      </div>
    </ProtectedRoute>
  )
}
