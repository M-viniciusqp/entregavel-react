import Button from '../Button/Button'

// Mensagem usada para "nada encontrado", "erro" e "nada buscado ainda"
function Mensagem({ titulo, texto, botao, onClick, variante = 'primary' }) {
  return (
    <div className="rounded-xl bg-white p-8 text-center shadow dark:bg-gray-800">
      <h2 className="text-2xl font-bold">{titulo}</h2>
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
