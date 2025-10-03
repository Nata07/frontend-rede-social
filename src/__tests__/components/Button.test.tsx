import { render, screen, fireEvent } from '@testing-library/react'
import { Button } from '../../components/ui/Button'

describe('Button Component', () => {
  it('renderiza o botão com texto', () => {
    render(<Button>Clique aqui</Button>)
    expect(screen.getByRole('button', { name: /clique aqui/i })).toBeInTheDocument()
  })

  it('aplica a variante primary por padrão', () => {
    render(<Button>Botão</Button>)
    const button = screen.getByRole('button')
    expect(button).toHaveClass('btn--primary')
  })

  it('aplica a variante correta', () => {
    render(<Button variant="secondary">Botão</Button>)
    const button = screen.getByRole('button')
    expect(button).toHaveClass('btn--secondary')
  })

  it('aplica o tamanho correto', () => {
    render(<Button size="lg">Botão</Button>)
    const button = screen.getByRole('button')
    expect(button).toHaveClass('btn--lg')
  })

  it('mostra loading spinner quando loading é true', () => {
    render(<Button loading>Carregando</Button>)
    const button = screen.getByRole('button')
    expect(button).toHaveClass('btn--loading')
    expect(button).toBeDisabled()
  })

  it('fica desabilitado quando disabled é true', () => {
    render(<Button disabled>Desabilitado</Button>)
    const button = screen.getByRole('button')
    expect(button).toBeDisabled()
    expect(button).toHaveClass('btn--disabled')
  })

  it('chama onClick quando clicado', () => {
    const handleClick = vi.fn()
    render(<Button onClick={handleClick}>Clique</Button>)
    
    fireEvent.click(screen.getByRole('button'))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('não chama onClick quando desabilitado', () => {
    const handleClick = vi.fn()
    render(<Button onClick={handleClick} disabled>Clique</Button>)
    
    fireEvent.click(screen.getByRole('button'))
    expect(handleClick).not.toHaveBeenCalled()
  })

  it('não chama onClick quando loading', () => {
    const handleClick = vi.fn()
    render(<Button onClick={handleClick} loading>Clique</Button>)
    
    fireEvent.click(screen.getByRole('button'))
    expect(handleClick).not.toHaveBeenCalled()
  })
})
