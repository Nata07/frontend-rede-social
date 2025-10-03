import { Link } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { Button } from '../../components/ui/Button'
import './HomePage.css'

export const HomePage = () => {
  const { isAuthenticated, user, logout } = useAuth()
  return (
    <div className="home-page">
      <nav className="home-nav">
        <div className="nav-container">
          <div className="nav-logo">
            <h1>🚀 Linx Social</h1>
          </div>
          
          <div className="nav-actions">
            
            {isAuthenticated ? (
              <>
                <span className="user-welcome">
                  Olá, {user?.name}!
                </span>
                <Button variant="outline" size="sm" onClick={logout}>
                  Sair
                </Button>
              </>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="outline" size="sm">
                    Entrar
                  </Button>
                </Link>
                <Link to="/register">
                  <Button variant="primary" size="sm">
                    Criar conta
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              Conecte-se com sua
              <span className="hero-highlight"> comunidade</span>
            </h1>
            
            <p className="hero-description">
              Uma rede social moderna e elegante para compartilhar ideias, 
              conectar pessoas e construir relacionamentos significativos.
            </p>
            
            <div className="hero-actions">
              <Link to="/register">
                <Button variant="primary" size="lg">
                  Começar agora
                </Button>
              </Link>
              <Link to="/login">
                <Button variant="outline" size="lg">
                  Já tenho conta
                </Button>
              </Link>
            </div>
          </div>
          
          <div className="hero-visual">
            <div className="hero-card hero-card--1">
              <div className="card-avatar"></div>
              <div className="card-content">
                <div className="card-line card-line--title"></div>
                <div className="card-line card-line--text"></div>
                <div className="card-line card-line--text"></div>
              </div>
            </div>
            
            <div className="hero-card hero-card--2">
              <div className="card-avatar"></div>
              <div className="card-content">
                <div className="card-line card-line--title"></div>
                <div className="card-line card-line--text"></div>
              </div>
            </div>
            
            <div className="hero-card hero-card--3">
              <div className="card-avatar"></div>
              <div className="card-content">
                <div className="card-line card-line--title"></div>
                <div className="card-line card-line--text"></div>
                <div className="card-line card-line--text"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="features-container">
          <h2 className="features-title">Por que escolher o Linx Social?</h2>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🎨</div>
              <h3>Design Moderno</h3>
              <p>Interface elegante com tema escuro e cores roxas vibrantes.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>Seguro e Confiável</h3>
              <p>Autenticação JWT robusta e proteção de dados com as melhores práticas de segurança.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Rápido e Responsivo</h3>
              <p>Performance otimizada com React 19 e design responsivo para todos os dispositivos.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🌟</div>
              <h3>Experiência Única</h3>
              <p>Micro-interações suaves e animações que tornam cada ação prazerosa.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-container">
          <h2>Pronto para começar?</h2>
          <p>Junte-se a milhares de usuários que já fazem parte da nossa comunidade.</p>
          
          <div className="cta-actions">
            <Link to="/register">
              <Button variant="primary" size="lg">
                Criar conta gratuita
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <footer className="home-footer">
        <div className="footer-container">
          <div className="footer-content">
            <div className="footer-logo">
              <h3>🚀 Linx Social</h3>
              <p>Conectando pessoas, criando comunidades.</p>
            </div>
            
            <div className="footer-links">
              <div className="footer-section">
                <h4>Produto</h4>
                <Link to="/docs">Documentação</Link>
                <Link to="/login">Login</Link>
                <Link to="/register">Cadastro</Link>
              </div>
              
              <div className="footer-section">
                <h4>Suporte</h4>
                <a href="#help">Central de Ajuda</a>
                <a href="#contact">Contato</a>
                <a href="#status">Status</a>
              </div>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>&copy; 2025 Linx Social. Desenvolvido com ❤️ para o teste técnico.</p>
          </div>
        </div>
      </footer>

      <div className="home-bg-effects">
        <div className="bg-gradient bg-gradient--1"></div>
        <div className="bg-gradient bg-gradient--2"></div>
        <div className="bg-gradient bg-gradient--3"></div>
      </div>
    </div>
  )
}
