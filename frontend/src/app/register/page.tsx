'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { toast } from 'react-toastify'
import Link from 'next/link'
import ProtectedRoute from '@/components/ProtectedRoute'

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    nome: '',
    sobrenome: '',
    email: '',
    senha: '',
    biografia: '',
    avatar_base64: '',
  })
  const [isLoading, setIsLoading] = useState(false)
  const [avatarPreview, setAvatarPreview] = useState<string>('')
  const { login } = useAuth()
  const router = useRouter()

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
      const response = await fetch('http://localhost:3000/api/users/createUser', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (response.ok) {
        // Registro bem-sucedido
        const userData = {
          id: data.id.toString(),
          email: data.email,
          nome: data.nome,
          sobrenome: data.sobrenome,
        }
        
        login(userData)
        toast.success('Conta criada com sucesso!')
        router.push('/posts')
      } else if (response.status === 400) {
        // Dados inválidos
        toast.error(data.message || 'Dados inválidos')
      } else if (response.status === 500) {
        // Erro interno
        toast.error('Erro inesperado. Tente novamente.')
      } else {
        // Outros erros
        toast.error(data.message || 'Erro ao criar conta')
      }
    } catch (error) {
      console.error('Erro na requisição:', error)
      toast.error('Erro de conexão. Verifique sua internet.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <ProtectedRoute requireAuth={false}>
      <div className="min-h-screen bg-background flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-primary">
            Criar Conta
          </h2>
          <p className="mt-2 text-gray-600">
            Preencha os dados abaixo para criar sua conta
          </p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            {/* Seção de Avatar */}
            <div className="flex flex-col items-center space-y-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Foto de Perfil (opcional)
              </label>
              
              <div className="relative">
                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-gray-200 flex items-center justify-center bg-gray-100">
                  {avatarPreview ? (
                    <img 
                      src={avatarPreview} 
                      alt="Preview do avatar" 
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="text-gray-400 text-2xl">
                      👤
                    </div>
                  )}
                </div>
                
                {avatarPreview && (
                  <button
                    type="button"
                    onClick={removeAvatar}
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs hover:bg-red-600 transition-colors"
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
                  id="avatar-upload-register"
                />
                <label
                  htmlFor="avatar-upload-register"
                  className="px-3 py-1 bg-primary text-white rounded-lg hover:bg-primary-600 transition-colors cursor-pointer text-sm"
                >
                  {avatarPreview ? 'Alterar Foto' : 'Adicionar Foto'}
                </label>
                <p className="text-xs text-gray-500 text-center">
                  Formatos: JPG, PNG, GIF (máx. 5MB)
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="nome" className="block text-sm font-medium text-gray-700 mb-2">
                  Nome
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
                  Sobrenome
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
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="input-field"
                placeholder="seu@email.com"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div>
              <label htmlFor="senha" className="block text-sm font-medium text-gray-700 mb-2">
                Senha
              </label>
              <input
                id="senha"
                name="senha"
                type="password"
                autoComplete="new-password"
                required
                className="input-field"
                placeholder="Sua senha"
                value={formData.senha}
                onChange={handleChange}
              />
            </div>

            <div>
              <label htmlFor="biografia" className="block text-sm font-medium text-gray-700 mb-2">
                Biografia (opcional)
              </label>
              <textarea
                id="biografia"
                name="biografia"
                rows={3}
                className="input-field resize-none"
                placeholder="Conte um pouco sobre você..."
                value={formData.biografia}
                onChange={handleChange}
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Criando conta...' : 'Criar Conta'}
            </button>
          </div>

          <div className="text-center">
            <p className="text-gray-600">
              Já tem uma conta?{' '}
              <Link href="/login" className="text-primary hover:text-primary-600 font-medium">
                Fazer login
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
    </ProtectedRoute>
  )
}
