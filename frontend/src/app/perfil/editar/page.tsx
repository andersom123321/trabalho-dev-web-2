'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { toast } from 'react-toastify'
import Header from '@/components/Header'
import ProtectedRoute from '@/components/ProtectedRoute'
import { getAvatarDisplayUrl } from '@/utils/avatar'

interface UserData {
  id: number
  nome: string
  sobrenome: string
  email: string
  biografia: string
  avatar_url?: string
}

export default function EditarPerfilPage() {
  const { user, login } = useAuth()
  const router = useRouter()
  const [formData, setFormData] = useState({
    nome: '',
    sobrenome: '',
    email: '',
    biografia: '',
    avatar_base64: '',
  })
  const [isLoading, setIsLoading] = useState(false)
  const [isLoadingUser, setIsLoadingUser] = useState(true)
  const [avatarPreview, setAvatarPreview] = useState<string>('')

  const fetchUser = async () => {
    setIsLoadingUser(true)
    try {
      const response = await fetch(`http://localhost:3000/api/users/getUserById?id=${user?.id}`)
      const data = await response.json()

      if (response.ok) {
        setFormData({
          nome: data.nome || '',
          sobrenome: data.sobrenome || '',
          email: data.email || '',
          biografia: data.biografia || '',
          avatar_base64: data.avatar_base64 || '',
        })
        // Se há avatar_url, construir a URL completa
        const avatarUrl = getAvatarDisplayUrl(data.avatar_url)
        setAvatarPreview(avatarUrl)
      } else {
        toast.error('Erro ao carregar dados do usuário')
      }
    } catch (error) {
      console.error('Erro na requisição:', error)
      toast.error('Erro de conexão. Verifique sua internet.')
    } finally {
      setIsLoadingUser(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // Validar tipo de arquivo
      if (!file.type.startsWith('image/')) {
        toast.error('Por favor, selecione apenas arquivos de imagem')
        return
      }

      // Validar tamanho (máximo 5MB)
      if (file.size > 5 * 1024 * 1024) {
        toast.error('A imagem deve ter no máximo 5MB')
        return
      }

      const reader = new FileReader()
      reader.onload = (event) => {
        const result = event.target?.result as string
        setFormData({
          ...formData,
          avatar_base64: result,
        })
        setAvatarPreview(result)
      }
      reader.readAsDataURL(file)
    }
  }

  const removeAvatar = () => {
    setFormData({
      ...formData,
      avatar_base64: '',
    })
    setAvatarPreview('')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await fetch('http://localhost:3000/api/users/updateUser', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: user?.id,
          nome: formData.nome,
          sobrenome: formData.sobrenome,
          email: formData.email,
          biografia: formData.biografia,
          avatar_base64: formData.avatar_base64,
        }),
      })

      const data = await response.json()

      if (response.ok) {
        // Atualizar dados do usuário no contexto
        const updatedUser = {
          id: user?.id || '',
          email: formData.email,
          nome: formData.nome,
          sobrenome: formData.sobrenome,
        }
        login(updatedUser)
        
        toast.success('Perfil atualizado com sucesso!')
        router.push('/posts')
      } else if (response.status === 400) {
        toast.error(data.message || 'Dados inválidos')
      } else if (response.status === 500) {
        toast.error('Erro inesperado. Tente novamente.')
      } else {
        toast.error(data.message || 'Erro ao atualizar perfil')
      }
    } catch (error) {
      console.error('Erro na requisição:', error)
      toast.error('Erro de conexão. Verifique sua internet.')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    if (user) {
      fetchUser()
    }
  }, [user])

  if (isLoadingUser) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-background">
          <Header />
          <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-gray-600">Carregando dados do usuário...</p>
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
            <h1 className="text-3xl font-bold text-primary">Editar Perfil</h1>
            <p className="text-gray-600 mt-2">Atualize suas informações pessoais</p>
          </div>

          <form onSubmit={handleSubmit} className="card">
            <div className="space-y-6">
              {/* Seção de Avatar */}
              <div className="flex flex-col items-center space-y-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Foto de Perfil
                </label>
                
                <div className="relative">
                  <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-gray-200 flex items-center justify-center bg-gray-100">
                    {avatarPreview ? (
                      <img 
                        src={avatarPreview} 
                        alt="Preview do avatar" 
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="text-gray-400 text-4xl">
                        👤
                      </div>
                    )}
                  </div>
                  
                  {avatarPreview && (
                    <button
                      type="button"
                      onClick={removeAvatar}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm hover:bg-red-600 transition-colors"
                    >
                      ×
                    </button>
                  )}
                </div>
                
                <div className="flex flex-col items-center space-y-2">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                    id="avatar-upload"
                  />
                  <label
                    htmlFor="avatar-upload"
                    className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-600 transition-colors cursor-pointer"
                  >
                    {avatarPreview ? 'Alterar Foto' : 'Adicionar Foto'}
                  </label>
                  <p className="text-xs text-gray-500 text-center">
                    Formatos aceitos: JPG, PNG, GIF<br />
                    Tamanho máximo: 5MB
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="nome" className="block text-sm font-medium text-gray-700 mb-2">
                    Nome *
                  </label>
                  <input
                    id="nome"
                    name="nome"
                    type="text"
                    required
                    className="input-field"
                    placeholder="Seu nome"
                    value={formData.nome}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label htmlFor="sobrenome" className="block text-sm font-medium text-gray-700 mb-2">
                    Sobrenome *
                  </label>
                  <input
                    id="sobrenome"
                    name="sobrenome"
                    type="text"
                    required
                    className="input-field"
                    placeholder="Seu sobrenome"
                    value={formData.sobrenome}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="input-field"
                  placeholder="seu@email.com"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label htmlFor="biografia" className="block text-sm font-medium text-gray-700 mb-2">
                  Biografia
                </label>
                <textarea
                  id="biografia"
                  name="biografia"
                  rows={4}
                  className="input-field resize-none"
                  placeholder="Conte um pouco sobre você..."
                  value={formData.biografia}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="flex justify-end space-x-4 mt-8">
              <button
                type="button"
                onClick={() => router.push('/posts')}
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
