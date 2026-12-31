import RegistrationForm from "@/components/registration-form"

export const dynamic = "force-dynamic"

const SUPABASE_URL =
  process.env.SUPABASE_URL ||
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  "https://cktcebakwziohuthriq.supabase.co"

const SUPABASE_ANON_KEY =
  process.env.SUPABASE_ANON_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  "sb_publishable_98xjOgi8OuiOfzGP5Xx5IQ_nfqofurm"

type RepresentanteDbRow = {
  ID: number | string
  NOME: string | null
  WHATSAPP: string | null
}

export default async function RepresentantePage({
  params,
}: {
  params: Promise<{ representanteId: string }>
}) {
  const { representanteId } = await params

  let representante: { id: string; nome: string; whatsapp: string } | null = null

  const idNumero = Number(representanteId)

  if (Number.isInteger(idNumero)) {
    const endpoint =
      `${SUPABASE_URL}/rest/v1/representanteserivania03` +
      `?ID=eq.${encodeURIComponent(String(idNumero))}` +
      `&select=ID,NOME,WHATSAPP&limit=1`

    const res = await fetch(endpoint, {
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      },
      cache: "no-store",
    })

    if (res.ok) {
      const rows = (await res.json()) as RepresentanteDbRow[]
      const row = rows[0]
      if (row && row.NOME) {
        representante = {
          id: String(row.ID),
          nome: row.NOME,
          whatsapp: row.WHATSAPP ?? "",
        }
      }
    }
  }

  if (!representante) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex flex-col items-center justify-center py-6 md:py-12 px-2 md:px-4">
        <div className="mx-auto max-w-4xl w-full px-3 sm:px-6 md:px-8">
          <div className="bg-white rounded-lg shadow-xl p-4 sm:p-6 md:p-8">
            <p className="text-center text-red-600 text-xl">Representante não encontrado.</p>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex flex-col items-center justify-center py-6 md:py-12 px-2 md:px-4">
      <div className="mx-auto max-w-4xl w-full px-3 sm:px-6 md:px-8">
        <div className="bg-white rounded-lg shadow-xl p-4 sm:p-6 md:p-8">
          <RegistrationForm representante={representante} />
        </div>
        <footer className="text-center mt-6 md:mt-8 text-xs sm:text-sm text-gray-600 px-2">
          <p>{"2026 \u00A9 Federal Associados (CNPJ 29.383-343-0001/64) - Todos os direitos reservados |"}</p>
          <p className="mt-1">Você está sendo cadastrado por: {representante.nome}</p>
        </footer>
      </div>
    </main>
  )
}
