import axios from "axios"

import { createClient } from "@/utils/supabase/server"
import envs from "@/utils/envs"

export async function getStrapiServerApi() {
  const supabase = await createClient()

  const {
    data: { session }
  } = await supabase.auth.getSession()

  const strapiServerApi = axios.create({
    baseURL: envs.strapiBaseUrl
  })

  if (session) {
    strapiServerApi.defaults.headers["x-supabase-auth"] =
      `Bearer ${session.access_token}`
  }

  return strapiServerApi
}
