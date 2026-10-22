import { CommerceStore } from '@ecustodio123/kafka-commerce'
import '@ecustodio123/kafka-commerce/styles.css'
import { commerceConfig, configurationErrors, supabase } from './config/commerce.js'
import './App.css'

export default function App() {
  if (!supabase) {
    return (
      <main className="configuration-state">
        <h1>La tienda aún no está configurada</h1>
        <p>Completa las variables de entorno indicadas en el README y reinicia Vite.</p>
        <ul>{configurationErrors.map((message) => <li key={message}>{message}</li>)}</ul>
      </main>
    )
  }

  return (
    <main className="storefront">
      <CommerceStore
        supabase={supabase}
        storeId={commerceConfig.storeId}
        storeName="Feli Handmade"
        title="Feli Handmade"
        description="Explora el catálogo, guarda tus favoritos y prepara tu pedido por WhatsApp."
        navigationMode="standalone"
        layout="sections"
        features={{ search: true, filters: true, cart: true }}
        checkout={{ type: 'whatsapp', phone: commerceConfig.whatsappPhone }}
        theme={{
          primary: '#985E63',
          primaryText: '#FFFDF9',
          background: '#FFFDF9',
          surface: '#FAF5F0',
          text: '#574039',
          mutedText: '#74574F',
          border: '#EAC7C7',
          radius: '16px',
          fontFamily: "ui-rounded, 'Avenir Next', system-ui, sans-serif",
        }}
      />
    </main>
  )
}
