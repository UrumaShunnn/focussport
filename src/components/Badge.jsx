const categoryColors = {
  Basketball:  'bg-orange-500/20 text-orange-300 border-orange-500/40',
  Football:    'bg-green-500/20 text-green-300 border-green-500/40',
  Tennis:      'bg-yellow-500/20 text-yellow-300 border-yellow-500/40',
  Mental:      'bg-blue-500/20 text-blue-300 border-blue-500/40',
  Nutrition:   'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
  Force:       'bg-red-500/20 text-red-300 border-red-500/40',
  Cardio:      'bg-pink-500/20 text-pink-300 border-pink-500/40',
  Boxe:        'bg-red-700/20 text-red-400 border-red-700/40',
  Athlétisme:  'bg-amber-500/20 text-amber-300 border-amber-500/40',
  Hockey:      'bg-sky-500/20 text-sky-300 border-sky-500/40',
  F1:          'bg-gray-400/20 text-gray-300 border-gray-400/40',
  Natation:    'bg-cyan-500/20 text-cyan-300 border-cyan-500/40',
  Gymnastique: 'bg-fuchsia-500/20 text-fuchsia-300 border-fuchsia-500/40',
  Cyclisme:    'bg-lime-500/20 text-lime-300 border-lime-500/40',
}

const defaultColor = 'bg-secondary/20 text-secondary border-secondary/40'

export default function Badge({ label, className = '' }) {
  const colorClass = categoryColors[label] ?? defaultColor

  return (
    <span
      className={[
        'inline-flex items-center px-2.5 py-0.5',
        'rounded-full text-xs font-body font-semibold tracking-wide',
        'border',
        colorClass,
        className,
      ].join(' ')}
    >
      {label}
    </span>
  )
}
