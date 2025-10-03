import { useState } from 'react'
import { Button } from '../../components/ui/Button'
import './DocsPage.css'

export const DocsPage = () => {
  const [count, setCount] = useState(0)
  const [loading, setLoading] = useState(false)

  const handleAsyncAction = async () => {
    setLoading(true)
    await new Promise(resolve => setTimeout(resolve, 2000))
    setLoading(false)
    setCount(prev => prev + 1)
  }

  return (
    <div className="docs-page">
      <header className="docs-header">
        <h1>📚 Design System - Documentação</h1>
      </header>

      <main className="docs-main">
        <section className="docs-section">
          <h2>🔘 Componente Button</h2>
          
          <div className="button-grid">
            <div className="button-group">
              <h3>Variantes</h3>
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
            </div>

            <div className="button-group">
              <h3>Tamanhos</h3>
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
            </div>

            <div className="button-group">
              <h3>Estados</h3>
              <Button disabled>Disabled</Button>
              <Button loading={loading} onClick={handleAsyncAction}>
                {loading ? 'Carregando...' : `Cliques: ${count}`}
              </Button>
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2>🎨 Paleta de Cores</h2>
          <div className="color-palette">
            <div className="color-item" style={{backgroundColor: 'var(--primary-500)'}}>
              <span>Primary 500</span>
            </div>
            <div className="color-item" style={{backgroundColor: 'var(--primary-600)'}}>
              <span>Primary 600</span>
            </div>
            <div className="color-item" style={{backgroundColor: 'var(--bg-secondary)'}}>
              <span>BG Secondary</span>
            </div>
            <div className="color-item" style={{backgroundColor: 'var(--bg-tertiary)'}}>
              <span>BG Tertiary</span>
            </div>
            <div className="color-item" style={{backgroundColor: 'var(--success)'}}>
              <span>Success</span>
            </div>
            <div className="color-item" style={{backgroundColor: 'var(--error)'}}>
              <span>Error</span>
            </div>
          </div>
        </section>

        <section className="docs-section">
          <h2>📝 Tipografia</h2>
          <div className="typography-demo">
            <h1>Heading 1 - var(--text-4xl)</h1>
            <h2>Heading 2 - var(--text-3xl)</h2>
            <h3>Heading 3 - var(--text-2xl)</h3>
            <h4>Heading 4 - var(--text-xl)</h4>
            <p>Parágrafo normal - var(--text-base)</p>
            <p className="text-secondary">Texto secundário - var(--text-secondary)</p>
            <p className="text-muted">Texto muted - var(--text-muted)</p>
          </div>
        </section>
      </main>
    </div>
  )
}
