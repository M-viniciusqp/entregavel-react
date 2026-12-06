import { useState } from 'react'
import Input from '../Input/Input'
import Button from '../Button/Button'

function FormularioBusca({ onBuscar, carregando }) {
  const [texto, setTexto] = useState('')

  function enviar(e) {
    e.preventDefault()
    if (texto.trim() === '') return
    onBuscar(texto)
  }

  return (
    <form onSubmit={enviar} className="flex gap-2">
      <div className="flex-1">
        <Input
          id="busca"
          placeholder="Ex: Arduino, drone, Boston Dynamics"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          aria-label="Buscar tema de robótica"
        />
      </div>
      <Button type="submit" disabled={carregando || texto.trim() === ''}>
        Buscar
      </Button>
    </form>
  )
}

export default FormularioBusca
