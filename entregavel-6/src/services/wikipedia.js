const API_BUSCA = 'https://pt.wikipedia.org/w/rest.php/v1/search/page'
const API_RESUMO = 'https://pt.wikipedia.org/api/rest_v1/page/summary'

// Erro usado quando a busca não encontra nenhum artigo
export class NaoEncontradoError extends Error {}

async function pegarJson(url) {
  const resposta = await fetch(url)

  // fetch só rejeita em falha de rede; erros HTTP (404, 500) precisam ser checados aqui
  if (resposta.status === 404) throw new NaoEncontradoError('Não encontrado')
  if (!resposta.ok) throw new Error(`Erro HTTP ${resposta.status}`)

  return resposta.json()
}

export async function buscarArtigo(termo) {
  // 1) procura o artigo que melhor combina com o termo digitado
  const busca = await pegarJson(`${API_BUSCA}?limit=1&q=${encodeURIComponent(termo)}`)
  if (busca.pages.length === 0) throw new NaoEncontradoError('Nenhum resultado')

  // 2) pega o resumo desse artigo
  return pegarJson(`${API_RESUMO}/${encodeURIComponent(busca.pages[0].key)}`)
}
