import clsx from "clsx"

type Variant = "success" | "warn" | "info" | "danger" | "neutral"

export function Badge({ variant = "neutral", children }: { variant?: Variant; children: React.ReactNode }) {
	const styles: Record<Variant, string> = {
		success: "border-emerald-500/30 bg-emerald-500/15 text-emerald-300",
		warn: "border-amber-500/30 bg-amber-500/15 text-amber-300",
		info: "border-sky-500/30 bg-sky-500/15 text-sky-300",
		danger: "border-rose-500/30 bg-rose-500/15 text-rose-300",
		neutral: "border-zinc-700 bg-zinc-800/40 text-zinc-300",
	}

	return (
		<span className={clsx("inline-flex items-center rounded-full border px-2.5 py-1 text-xs", styles[variant])}>
			{children}
		</span>
	)
}
