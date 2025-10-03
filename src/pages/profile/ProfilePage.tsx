/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { userService, type UserProfile } from '../../services/api'
import './ProfilePage.css'

export const ProfilePage = () => {
  const { logout } = useAuth()
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [loading, setLoading] = useState(false)
  const [loadingProfile, setLoadingProfile] = useState(true)
  const [formData, setFormData] = useState({
    name: '',
    bio: ''
  })
  const [errors, setErrors] = useState<{[key: string]: string}>({})

  useEffect(() => {
    loadProfile()
  }, [])

  const loadProfile = async () => {
    try {
      setLoadingProfile(true)
      
      const response = await userService.getProfile()
      
      if (response.success) {
        setProfile(response.data.user)
        setFormData({
          name: response.data.user.name,
          bio: response.data.user.bio || ''
        })
      }
    } catch (error) {
      console.error('Erro ao carregar perfil:', error)
    } finally {
      setLoadingProfile(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {}
    
    if (!formData.name.trim()) {
      newErrors.name = 'Nome é obrigatório'
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Nome deve ter pelo menos 2 caracteres'
    }
    
    if (formData.bio && formData.bio.length > 160) {
      newErrors.bio = 'Bio deve ter no máximo 160 caracteres'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSave = async () => {
    if (!validateForm()) return
    
    try {
      setLoading(true)
      
      const response = await userService.updateProfile({
        name: formData.name.trim(),
        bio: formData.bio.trim() || undefined
      })
      
      if (response.success) {
        setProfile(response.data.user)
        setIsEditing(false)
        alert('Perfil atualizado com sucesso!')
      } else {
        alert('Erro ao atualizar perfil: ' + (response.message || 'Erro desconhecido'))
      }
    } catch (error: unknown) {
      console.error('Erro ao atualizar perfil:', error)
      const message = (error as any)?.response?.data?.message || (error as Error)?.message || 'Erro ao atualizar perfil'
      alert(message)
    } finally {
      setLoading(false)
    }
  }

  const handleCancel = () => {
    if (profile) {
      setFormData({
        name: profile.name,
        bio: profile.bio || ''
      })
    }
    setIsEditing(false)
    setErrors({})
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    })
  }

  if (loadingProfile) {
    return (
      <div className="profile-page">
        <div className="loading-profile">
          <div className="loading-spinner"></div>
          <p>Carregando perfil...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="profile-page">
      <header className="profile-header">
        <div className="header-container">
          <div className="header-left">
            <h1 className="profile-logo">👤 Meu Perfil</h1>
          </div>
          
          <div className="header-right">
            <Button variant="ghost" size="sm" onClick={() => window.history.back()}>
              Voltar
            </Button>
            <Button variant="ghost" size="sm" onClick={logout}>
              Sair
            </Button>
          </div>
        </div>
      </header>

      <main className="profile-main">
        <div className="profile-container">
          <div className="profile-card">
            <div className="profile-avatar-section">
              <div className="profile-avatar-large">
                {profile?.name.charAt(0).toUpperCase()}
              </div>
              <div className="profile-info">
                <h2>{profile?.name}</h2>
                <p className="profile-email">{profile?.email}</p>
                <p className="profile-joined">
                  Membro desde {profile ? formatDate(profile.createdAt) : ''}
                </p>
              </div>
            </div>

            <div className="profile-bio-section">
              <div className="section-header">
                <h3>Sobre mim</h3>
                {!isEditing && (
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => setIsEditing(true)}
                  >
                    Editar
                  </Button>
                )}
              </div>

              {isEditing ? (
                <div className="edit-form">
                  <Input
                    label="Nome"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    error={errors.name}
                    placeholder="Seu nome completo"
                    required
                  />

                  <div className="bio-field">
                    <label htmlFor="bio" className="bio-label">
                      Bio
                    </label>
                    <textarea
                      id="bio"
                      name="bio"
                      value={formData.bio}
                      onChange={handleInputChange}
                      placeholder="Conte um pouco sobre você..."
                      className={`bio-textarea ${errors.bio ? 'error' : ''}`}
                      rows={4}
                      maxLength={160}
                    />
                    <div className="bio-footer">
                      <span className={`char-count ${formData.bio.length > 160 ? 'error' : ''}`}>
                        {formData.bio.length}/160
                      </span>
                    </div>
                    {errors.bio && (
                      <span className="error-message">{errors.bio}</span>
                    )}
                  </div>

                  <div className="form-actions">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={handleCancel}
                      disabled={loading}
                    >
                      Cancelar
                    </Button>
                    <Button 
                      variant="primary" 
                      size="sm" 
                      onClick={handleSave}
                      loading={loading}
                      disabled={loading}
                    >
                      {loading ? 'Salvando...' : 'Salvar'}
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="bio-display">
                  {profile?.bio ? (
                    <p className="bio-text">{profile.bio}</p>
                  ) : (
                    <p className="bio-empty">
                      Nenhuma bio adicionada ainda. Clique em "Editar" para adicionar uma descrição sobre você.
                    </p>
                  )}
                </div>
              )}
            </div>

            <div className="profile-stats-section">
              <h3>Estatísticas</h3>
              <div className="stats-grid">
                <div className="stat-item">
                  <span className="stat-number">0</span>
                  <span className="stat-label">Posts</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">0</span>
                  <span className="stat-label">Curtidas</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">0</span>
                  <span className="stat-label">Seguidores</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
