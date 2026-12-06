import clsx from 'clsx'

function Card({ titulo, children, className }) {
  return (
    <article
      className={clsx(
        'rounded-xl bg-white p-5 shadow transition-shadow hover:shadow-md dark:bg-gray-800',
        className,
      )}
    >
      {titulo && (
        <h2 className="mb-2 text-xl font-semibold text-indigo-600 dark:text-indigo-300">
          {titulo}
        </h2>
      )}
      {children}
    </article>
  )
}

export default Card
