import { stockInputClassName } from '../../../../stock/stock-helpers'

type RecipeNumberFieldProps = {
  label: string
  value: number
  min?: number
  step: number
  onChange: (value: number) => void
}

export function RecipeNumberField({ label, value, min = 0, step, onChange }: RecipeNumberFieldProps) {
  return (
    <label className="block text-sm text-zinc-400">
      {label}
      <input
        required
        type="number"
        min={min}
        step={step}
        value={Number.isFinite(value) ? value : ''}
        onChange={(event) => onChange(event.target.valueAsNumber)}
        className={stockInputClassName}
      />
    </label>
  )
}
