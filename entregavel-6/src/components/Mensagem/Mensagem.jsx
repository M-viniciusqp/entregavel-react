import Button from '../Button/Button'

// Tela amigável usada para "não encontrado", "erro" e "nada buscado ainda"
function Mensagem({ emoji, titulo, texto, botao, onClick, variante = 'primary' }) {
  return (
    <div className="rounded-xl bg-white p-8 text-center shadow-lg">
      <div className="text-6xl">{emoji}</div>
      <h2 className="mt-3 text-2xl font-bold text-gray-800">{titulo}</h2>
      <p className="mt-2 text-gray-600">{texto}</p>
      {botao && (
        <Button variant={variante} className="mt-5" onClick={onClick}>
          {botao}
        </Button>
      )}
    </div>
  )
}

export default Mensagem
