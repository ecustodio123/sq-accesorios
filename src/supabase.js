import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL?.trim()
const key = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim()
export const storeId = import.meta.env.VITE_STORE_ID?.trim()

function isPublicKey(value) {
  if (/^sb_publishable_[\w-]+$/.test(value)) return true
  try {
    const parts = value.split('.')
    return parts.length === 3 &&
      JSON.parse(atob(parts[1].replace(/-/g, '+').replace(/_/g, '/'))).role === 'anon'
  } catch {
    return false
  }
}

// Kafka Core uses bigint IDs. Other stores may use UUIDs.
const validId = /^(?:[1-9]\d*|[a-f\d]{8}-(?:[a-f\d]{4}-){3}[a-f\d]{12})$/i.test(storeId)
const validUrl = /^https:\/\/[a-z\d-]+\.supabase\.co\/?$/i.test(url)

export const supabase = validId && validUrl && isPublicKey(key)
  ? createClient(url, key, { auth: { persistSession: false, detectSessionInUrl: false, autoRefreshToken: false } })
  : null
