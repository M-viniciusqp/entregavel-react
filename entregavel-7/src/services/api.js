const USUARIO = 'M-viniciusqp'

export const PERFIL_GITHUB = `https://github.com/${USUARIO}`

// Busca meus repositórios públicos na API do GitHub, do mais recente para o mais antigo
export async function buscarRepositorios() {
  const resposta = await fetch(
    `https://api.github.com/users/${USUARIO}/repos?sort=updated&per_page=100`,
  )

  // fetch só rejeita em falha de rede; erros HTTP precisam ser checados aqui
  if (!resposta.ok) throw new Error(`Erro HTTP ${resposta.status}`)

  const repositorios = await resposta.json()
  // deixa de fora os forks e os projetos "agata"
  return repositorios.filter((repo) => !repo.fork && !repo.name.toLowerCase().includes('agata'))
}
