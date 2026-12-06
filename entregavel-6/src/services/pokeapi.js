const URL_BASE = 'https://pokeapi.co/api/v2/pokemon'

// Erro usado quando a API responde 404 (Pokémon não existe)
export class NaoEncontradoError extends Error {}

export async function buscarPokemon(nome) {
  const resposta = await fetch(`${URL_BASE}/${encodeURIComponent(nome)}`)

  // fetch só rejeita em falha de rede; erros HTTP (404, 500) precisam ser checados aqui
  if (resposta.status === 404) throw new NaoEncontradoError('Pokémon não encontrado')
  if (!resposta.ok) throw new Error(`Erro HTTP ${resposta.status}`)

  return resposta.json()
}
