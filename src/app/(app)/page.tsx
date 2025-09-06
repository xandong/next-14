import { AppLayout } from "@/components/layout/app-layout"
import Main from "@/components/layout/main"
import { getStrapiServerApi } from "@/services/strapi/server"
import { Organization } from "@/types/generated/strapi"
import qs from "qs"

export default async function Home() {
  let organization: Organization[] = []
  let error = null

  try {
    const api = await getStrapiServerApi()

    const query = qs.stringify({
      "populate[users][populate]": "*"
    })

    const response = await api.get(`/organizations?${query}`)
    organization = response.data.data
  } catch (e: unknown) {
    console.error(e)
    if (e instanceof Error) {
      error = e.message
    } else {
      error = "Failed to fetch organization data."
    }
  }

  console.log({ organization, error })

  return (
    <AppLayout>
      <Main>
        <div className="p-6 border-2 border-dashed rounded-xl mt-6 bg-white dark:bg-gray-900 shadow-md">
          <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-100 flex items-center gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-6 h-6 text-primary"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 6v6h4.5m4.5 0A9 9 0 11 3 12a9 9 0 0118 0z"
              />
            </svg>
            Organizações
          </h2>
          {error ? (
            <div className="text-red-500 bg-red-50 dark:bg-red-900/30 p-4 rounded mb-4">
              <p className="font-semibold">Ocorreu um erro:</p>
              <pre className="whitespace-pre-wrap break-all">{error}</pre>
            </div>
          ) : (
            <div>
              {organization.length === 0 ? (
                <div className="text-gray-500 text-center py-80">
                  Nenhuma organização encontrada.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {organization.map((org: Organization) => (
                    <div
                      key={org.id}
                      className="max-w-xl w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-5 shadow hover:shadow-lg transition-shadow flex flex-col gap-2"
                    >
                      <div className="flex flex-col items-center gap-2 mb-2">
                        <span className="text-lg font-semibold text-primary truncate">
                          {org.name || "Sem nome"}
                        </span>
                        <span className="ml-auto text-xs text-gray-400">
                          ID: {org.documentId}
                        </span>
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-300">
                        {org.description || "Sem descrição."}
                      </div>

                      <div className="text-sm text-gray-600 dark:text-gray-300">
                        {org.cnpj || "Sem CNPJ."}
                      </div>
                      {/* Adicione mais campos se necessário */}

                      {org.users && (
                        <div className="mt-2">
                          <span className="font-semibold text-gray-700 dark:text-gray-300">
                            Usuários:
                          </span>
                          <ul className="list-disc list-inside text-sm text-gray-600 dark:text-gray-400">
                            {org.users.map((user) => (
                              <li key={user.id}>
                                {user.username} ({user.email})
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </Main>
    </AppLayout>
  )
}
