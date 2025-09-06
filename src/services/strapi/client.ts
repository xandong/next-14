import axios from "axios"

import { createClient } from "@/utils/supabase/client"
import envs from "@/utils/envs"

export const strapiClientApi = axios.create({
  baseURL: envs.strapiBaseUrl
})

strapiClientApi.interceptors.request.use(
  async (config) => {
    const client = createClient()
    const {
      data: { session }
    } = await client.auth.getSession()

    if (session) {
      config.headers["x-supabase-auth"] = `Bearer ${session.access_token}`
    }

    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)
