import Button from '../Button/Button'

// Tela amigável usada para "nada encontrado", "erro" e "nada buscado ainda"
function Mensagem({ emoji, titulo, texto, botao, onClick, variante = 'primary' }) {
  return (
    <div className="rounded-xl bg-white p-8 text-center shadow dark:bg-gray-800">
      <div className="text-6xl">{emoji}</div>
      <h2 className="mt-3 text-2xl font-bold">{titulo}</h2>
      <p className="mt-2 text-gray-600 dark:text-gray-300">{texto}</p>
      {botao && (
        <Button variant={variante} className="mt-5" onClick={onClick}>
          {botao}
        </Button>
      )}
    </div>
  )
}

export default Mensagem
