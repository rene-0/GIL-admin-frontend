export type OptionItem<T extends string> = {
  label: string
  value: T
}

type OptionSelectorProps<T extends string> = {
  value: T
  options: OptionItem<T>[]
  onChange: (value: T) => void
  className?: string
}

export function OptionSelector<T extends string>({
  value,
  options,
  onChange,
  className = '',
}: OptionSelectorProps<T>) {
  return (
    <div className={`flex flex-wrap gap-2 sm:gap-3 ${className}`.trim()}>
      {options.map(option => (
        <button
          key={option.value}
          type="button"
          onClick={() => onChange(option.value)}
          className={`min-w-0 flex-1 basis-24 cursor-pointer rounded-xl border px-4 py-2 text-sm transition ${
            value === option.value
              ? 'border-white bg-white text-black'
              : 'border-[#23252b] bg-[#111214] text-zinc-300 hover:border-zinc-600'
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
