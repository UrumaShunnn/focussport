const variants = {
  primary:
    'bg-primary hover:bg-secondary text-foreground glow-primary hover:glow-accent ' +
    'border border-primary hover:border-secondary',
  ghost:
    'bg-transparent hover:bg-primary/10 text-secondary hover:text-accent ' +
    'border border-secondary hover:border-accent',
}

const sizes = {
  sm: 'px-4 py-1.5 text-sm',
  md: 'px-6 py-2.5 text-base',
  lg: 'px-8 py-3 text-lg',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}) {
  return (
    <button
      className={[
        'inline-flex items-center justify-center gap-2',
        'font-body font-semibold tracking-wide rounded-lg',
        'transition-all duration-200 cursor-pointer',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        variants[variant] ?? variants.primary,
        sizes[size] ?? sizes.md,
        className,
      ].join(' ')}
      {...props}
    >
      {children}
    </button>
  )
}
