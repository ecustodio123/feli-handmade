import { createClient } from '@supabase/supabase-js'
import { isValidWhatsAppPhone } from '@ecustodio123/kafka-commerce'

// CommerceStore recibe el identificador de la tienda en storeId.
export const commerceConfig = {
  supabaseUrl: import.meta.env.VITE_CUEVA_SUPABASE_URL?.trim() ?? '',
  supabaseKey: import.meta.env.VITE_CUEVA_SUPABASE_PUBLISHABLE_KEY?.trim() ?? '',
  storeId: import.meta.env.VITE_CUEVA_STORE_ID?.trim() ?? '',
  whatsappPhone: import.meta.env.VITE_CUEVA_WHATSAPP_PHONE?.trim() ?? '',
}

/** @type {string[]} */
export const configurationErrors = []
for (const [name, value] of Object.entries(commerceConfig)) {
  if (!value) configurationErrors.push(`Falta configurar ${name}.`)
}
if (commerceConfig.supabaseUrl && !/^https?:\/\/[^/]+/.test(commerceConfig.supabaseUrl)) {
  configurationErrors.push('La URL de Supabase no es válida.')
}
if (commerceConfig.whatsappPhone && !isValidWhatsAppPhone(commerceConfig.whatsappPhone)) {
  configurationErrors.push('Configura un teléfono de WhatsApp internacional válido.')
}
if (commerceConfig.supabaseKey.startsWith('sb_secret_')) {
  configurationErrors.push('Configura una clave pública de Supabase.')
}

export const supabase = configurationErrors.length === 0
  ? createClient(commerceConfig.supabaseUrl, commerceConfig.supabaseKey, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    })
  : null
