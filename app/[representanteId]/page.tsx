import RegistrationForm from "@/components/registration-form"

export const dynamic = "force-dynamic"

const SUPABASE_URL = "https://cktcebakwzwiohuthriq.supabase.co"
const SUPABASE_KEY = "sb_publishable_98xjOgi8OuiOfzGP5Xx5IQ_nfqofurm"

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
  let debugInfo = ""

  const idNumero = Number(representanteId)

  if (!Number.isInteger(idNumero)) {
    debugInfo = `ID inválido: ${representanteId}`
  } else {
    const endpoint =
      `${SUPABASE_URL}/rest/v1/representanteserivania03` +
      `?ID=eq.${encodeURIComponent(String(idNumero))}` +
      `&select=ID,NOME,WHATSAPP&limit=1`

    try {
      const res = await fetch(endpoint, {
        headers: { apikey: SUPABASE_KEY },
        cache: "no-store",
      })
      const body = await res.text()

      if (!res.ok) {
        debugInfo = `HTTP ${res.status}: ${body}`
      } else {
        const rows = JSON.parse(body) as RepresentanteDbRow[]
        const row = rows[0]
        if (row && row.NOME) {
          representante = {
            id: String(row.ID),
            nome: row.NOME,
            whatsapp: row.WHATSAPP ?? "",
          }
        } else {
          debugInfo = `200 vazio: ${body}`
        }
      }
    } catch (err) {
      debugInfo = `FETCH_ERR: ${err instanceof Error ? err.message : String(err)}`
    }
  }

  if (!representante) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex flex-col items-center justify-center py-6 md:py-12 px-2 md:px-4">
        <div className="mx-auto max-w-4xl w-full px-3 sm:px-6 md:px-8">
          <div className="bg-white rounded-lg shadow-xl p-4 sm:p-6 md:p-8">
            <p className="text-center text-red-600 text-xl">Representante não encontrado.</p>
            <p className="text-center text-xs text-gray-700 mt-3 break-all">{debugInfo}</p>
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
