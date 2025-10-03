import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { Button } from '../../components/ui/Button'
import { postService, type Post } from '../../services/api'
import './FeedPage.css'

export const FeedPage = () => {
  const { user, logout } = useAuth()
  const [posts, setPosts] = useState<Post[]>([])
  const [newPost, setNewPost] = useState('')
  const [loading, setLoading] = useState(false)
  const [loadingPosts, setLoadingPosts] = useState(true)

  useEffect(() => {
    loadPosts()
  }, [])

  const loadPosts = async () => {
    try {
      setLoadingPosts(true)
      
      const response = await postService.getPosts(1, 20)
      
      if (response.success) {
        setPosts(response.data)
      }
    } catch (error) {
      console.error('Erro ao carregar posts:', error)
    } finally {
      setLoadingPosts(false)
    }
  }

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!newPost.trim()) return
    
    try {
      setLoading(true)
      
      const response = await postService.createPost({ content: newPost })
      
      if (response.success && response.data?.post) {
        const newPostComplete: Post = {
          id: response.data.post.id,
          content: response.data.post.content,
          createdAt: response.data.post.createdAt,
          updatedAt: response.data.post.updatedAt,
          userId: response.data.post.userId,
          user: {
            id: user!.id,
            name: user!.name,
            email: user!.email
          }
        }
        
        setPosts(prev => [newPostComplete, ...prev])
        setNewPost('')
      } else {
        alert('Erro ao criar post: ' + (response.message || 'Erro desconhecido'))
      }
    } catch (error) {
      console.error('Erro ao criar post:', error)
      alert('Erro ao criar post. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60))
    
    if (diffInMinutes < 1) return 'Agora'
    if (diffInMinutes < 60) return `${diffInMinutes}m`
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h`
    return `${Math.floor(diffInMinutes / 1440)}d`
  }

  return (
    <div className="feed-page">
      <header className="feed-header">
        <div className="header-container">
          <div className="header-left">
            <h1 className="feed-logo">🚀 Linx Social</h1>
          </div>
          
          <div className="header-right">
            <Link to="/profile" className="user-info">
              <div className="user-avatar">
                {user?.name.charAt(0).toUpperCase()}
              </div>
              <span className="user-name">{user?.name}</span>
            </Link>
            
            <Button variant="ghost" size="sm" onClick={logout}>
              Sair
            </Button>
          </div>
        </div>
      </header>

      <main className="feed-main">
        <div className="feed-container">
          <div className="create-post-card">
            <div className="create-post-header">
              <div className="user-avatar">
                {user?.name.charAt(0).toUpperCase()}
              </div>
              <h3>O que você está pensando, {user?.name}?</h3>
            </div>
            
            <form onSubmit={handleCreatePost} className="create-post-form">
              <textarea
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                placeholder="Compartilhe algo interessante..."
                className="post-textarea"
                rows={3}
                maxLength={280}
              />
              
              <div className="create-post-footer">
                <span className="char-count">
                  {newPost.length}/280
                </span>
                
                <Button 
                  type="submit" 
                  variant="primary" 
                  size="sm"
                  loading={loading}
                  disabled={!newPost.trim()}
                >
                  {loading ? 'Publicando...' : 'Publicar'}
                </Button>
              </div>
            </form>
          </div>

          <div className="posts-feed">
            {loadingPosts ? (
              <div className="loading-posts">
                <div className="loading-spinner"></div>
                <p>Carregando posts...</p>
              </div>
            ) : posts.length === 0 ? (
              <div className="empty-feed">
                <div className="empty-icon">📝</div>
                <h3>Nenhum post ainda</h3>
                <p>Seja o primeiro a compartilhar algo!</p>
              </div>
            ) : (
              posts.map(post => (
                <div key={post.id} className="post-card">
                  <div className="post-header">
                    <div className="post-author">
                      <div className="user-avatar">
                        {post.user.name.charAt(0).toUpperCase()}
                      </div>
                      <div className="author-info">
                        <h4>{post.user.name}</h4>
                        <span className="post-time">{formatDate(post.createdAt)}</span>
                      </div>
                    </div>
                    
                    {post.user.id === user?.id && (
                      <div className="post-actions">
                        <button className="action-btn">⋯</button>
                      </div>
                    )}
                  </div>
                  
                  <div className="post-content">
                    <p>{post.content}</p>
                  </div>
                  
                  <div className="post-footer">
                    <button className="interaction-btn">
                      <span>❤️</span>
                      <span>Curtir</span>
                    </button>
                    <button className="interaction-btn">
                      <span>💬</span>
                      <span>Comentar</span>
                    </button>
                    <button className="interaction-btn">
                      <span>🔄</span>
                      <span>Compartilhar</span>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
