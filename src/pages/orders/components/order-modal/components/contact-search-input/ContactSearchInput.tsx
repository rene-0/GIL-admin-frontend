import { Loader2, Phone, X } from "lucide-react"
import { useEffect, useState } from "react"
import { AxiosHttpClient } from "../../../../../../helpers/axios-http-client"
import { Contact } from "../../../../../../models/types/Contact"

type ContactSearchInputProps = {
	value: Contact | undefined
	onChange: (contact: Contact | undefined) => void
}

export function ContactSearchInput({ value, onChange }: ContactSearchInputProps) {
	const [search, setSearch] = useState("")
	const [loading, setLoading] = useState(false)
	const [contacts, setContacts] = useState<Contact[]>([])

	useEffect(() => {
		const fetchContacts = async () => {
			try {
				setLoading(true)
				const contacts = await AxiosHttpClient.request<Contact[]>({
					url: '/contacts',
					params: { query: search }
				})
				setContacts(contacts)
				setLoading(false)
			} catch (error) {
				console.log('Error', error)
				setContacts([])
			}
		}
		fetchContacts()
	}, [search])

	return (
		<div className="relative">
			{!value && (
				<div className="rounded-2xl border border-[#23252b] bg-[#181a1f] p-4">
					<div className="h-12 rounded-xl border border-[#23252b] bg-[#111214] px-4 flex items-center gap-3">
						<Phone size={18} className="text-zinc-500" />
						<input
							type="text"
							value={search}
							onChange={(e) => setSearch(e.target.value)}
							placeholder="Digite nome ou telefone..."
							className="min-w-0 w-full flex-1 bg-transparent outline-none text-white placeholder:text-zinc-600"
						/>
						{loading && (
							<Loader2
								size={16}
								className="animate-spin text-zinc-500"
							/>
						)}
					</div>
				</div>
			)}
			{!!contacts.length && !value && search && (
				<div className="absolute z-20 w-full mt-2 rounded-2xl border border-[#23252b] bg-[#181a1f] max-h-[45dvh] overflow-y-auto shadow-2xl">
					{contacts.map((contact) => (
						<button
							key={contact.id}
							onClick={() => {
								onChange(contact)
								setSearch("")
							}}
							className="cursor-pointer w-full px-5 py-4 border-b border-[#23252b] last:border-none hover:bg-[#20232a] transition text-left"
						>
							<div className="flex flex-wrap items-center justify-between gap-2">
								<div>
									<p className="break-words text-sm font-medium text-white">{contact.name}</p>
									<p className="text-xs text-zinc-500 mt-1">{contact.phoneNumber}</p>
								</div>
								<div className="text-xs text-zinc-500">Selecionar</div>
							</div>
						</button>
					))}
				</div>
			)}
			{value && (
				<div className="mt-4 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-4 flex flex-wrap items-center justify-between gap-2">
					<div>
						<p className="break-words text-sm font-medium text-white">{value.name}</p>
						<p className="text-xs text-emerald-300 mt-1">{value.phoneNumber}</p>
					</div>
					<button onClick={() => onChange(undefined)} className="text-zinc-400 hover:text-white cursor-pointer">
						<X size={16} />
					</button>
				</div>
			)}
		</div>
	)
}
