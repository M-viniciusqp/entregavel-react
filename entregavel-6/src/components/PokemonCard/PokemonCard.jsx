import clsx from 'clsx'

// classes escritas por inteiro para o Tailwind gerar o CSS de cada uma
const coresTipo = {
  fire: 'bg-orange-500',
  water: 'bg-blue-500',
  grass: 'bg-green-500',
  electric: 'bg-yellow-400 text-gray-900',
  psychic: 'bg-pink-500',
  ice: 'bg-cyan-400 text-gray-900',
  dragon: 'bg-indigo-600',
  dark: 'bg-gray-800',
  fairy: 'bg-pink-300 text-gray-900',
  fighting: 'bg-red-700',
  poison: 'bg-purple-500',
  ground: 'bg-amber-600',
  flying: 'bg-sky-400 text-gray-900',
  bug: 'bg-lime-500 text-gray-900',
  rock: 'bg-stone-500',
  ghost: 'bg-violet-700',
  steel: 'bg-slate-400 text-gray-900',
  normal: 'bg-gray-400 text-gray-900',
}

const estatisticas = {
  hp: 'HP',
  attack: 'Ataque',
  defense: 'Defesa',
  speed: 'Velocidade',
}

function PokemonCard({ pokemon }) {
  const imagem =
    pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default

  return (
    <article className="overflow-hidden rounded-xl bg-white shadow-lg">
      <div className="bg-indigo-50 p-4 text-center">
        <img src={imagem} alt={pokemon.name} className="mx-auto h-56 w-56 object-contain" />
      </div>

      <div className="p-6">
        <p className="text-sm text-gray-500">#{String(pokemon.id).padStart(3, '0')}</p>
        <h2 className="text-3xl font-bold capitalize text-gray-800">{pokemon.name}</h2>

        <div className="mt-3 flex flex-wrap gap-2">
          {pokemon.types.map(({ type }) => (
            <span
              key={type.name}
              className={clsx(
                'rounded-full px-3 py-0.5 text-sm font-semibold capitalize text-white',
                coresTipo[type.name] ?? 'bg-gray-500',
              )}
            >
              {type.name}
            </span>
          ))}
        </div>

        <div className="mt-4 flex gap-6 text-gray-700">
          <p>Altura: {pokemon.height / 10} m</p>
          <p>Peso: {pokemon.weight / 10} kg</p>
        </div>

        <div className="mt-4 space-y-2">
          {pokemon.stats
            .filter(({ stat }) => estatisticas[stat.name])
            .map(({ stat, base_stat }) => (
              <div key={stat.name}>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>{estatisticas[stat.name]}</span>
                  <span className="font-semibold">{base_stat}</span>
                </div>
                <div className="h-2 rounded-full bg-gray-200">
                  <div
                    className="h-2 rounded-full bg-indigo-500"
                    style={{ width: `${Math.min(base_stat, 150) / 1.5}%` }}
                  />
                </div>
              </div>
            ))}
        </div>
      </div>
    </article>
  )
}

export default PokemonCard
