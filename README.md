# Feli Handmade

Tienda React + Vite independiente con `@ecustodio123/kafka-commerce@0.6.0`, instalada desde GitHub Packages. React 19 es compatible con sus peer dependencies. Se añade únicamente el cliente Supabase requerido y TypeScript para comprobar tipos del JavaScript existente.

## Ejecutar localmente

Requisitos: Node.js 22.12+ y npm. Las dependencias ya están instaladas.

```bash
npm run dev
```

Abre la URL que indique Vite (normalmente http://localhost:5173/). La ruta `/` monta `CommerceStore` y usa sus estilos, navegación standalone y diseño responsive.

Para una instalación limpia, crea `.env.local` a partir de `.env.example` y completa las variables. No sobrescribas el archivo local existente.

```bash
node scripts/npm-with-env.mjs ci
npm run typecheck
npm run lint
npm run build
npm run preview
```

El wrapper carga `.env.local`, después `.env`, sin sobreescribir variables ya exportadas. npm por sí mismo no carga archivos `.env`. Si el token ya está exportado en la terminal, también puedes usar `npm ci` directamente.

## Variables

| Variable | Uso |
| --- | --- |
| `GITHUB_PACKAGES_TOKEN` | Token clásico de GitHub con `read:packages` y acceso al paquete. Solo instalación; no se expone al navegador. |
| `VITE_CUEVA_SUPABASE_URL` | URL de la infraestructura Supabase existente. |
| `VITE_CUEVA_SUPABASE_PUBLISHABLE_KEY` | Clave pública anon/publishable de esa infraestructura. |
| `VITE_CUEVA_STORE_ID` | ID de la tienda que debe atender esta aplicación. |
| `VITE_CUEVA_WHATSAPP_PHONE` | Número internacional del negocio, sin `+`, espacios ni guiones. |

Se conservan los nombres `VITE_CUEVA_*` de la configuración local proporcionada. `VITE_CUEVA_STORE_VERIFIED` no pertenece a la API de Kafka Commerce y no se utiliza.

`src/config/commerce.js` centraliza las variables, valida la configuración y crea una sola instancia de Supabase sin persistencia de autenticación. Para cambiar de cliente basta actualizar `VITE_CUEVA_STORE_ID` y su teléfono en `.env.local`, y reiniciar Vite. La API publicada recibe `storeId`; no ofrece resolución por slug.

`.npmrc` utiliza `${GITHUB_PACKAGES_TOKEN}` para el scope privado. `.env` y `.env.*` están ignorados por Git, excepto `.env.example`. Las variables `VITE_*` son públicas: nunca colocar el token de GitHub ni claves service_role en ellas.

## API utilizada y alcance

La integración importa `CommerceStore`, `isValidWhatsAppPhone` y `@ecustodio123/kafka-commerce/styles.css`. La versión 0.6.0 mantiene las props utilizadas por la tienda.

La tienda usa el catálogo por secciones y habilita `search`, `filters` y `cart`. El paquete incluye categorías, ofertas, ordenamiento, favoritos y carrito persistidos por tienda, y checkout por WhatsApp con revalidación de productos. Sus consultas leen `kafka_commerce_products` y `categories`, filtrando por `store_id`. La aplicación no introduce tablas, escrituras, autenticación ni pagos.

Las tarjetas predeterminadas abren la ficha del producto en la misma ruta. El paquete carga galerías y variantes de talla y color según `has_gallery` y `has_variants` de cada producto de la tienda.

## Resultado de las comprobaciones

- `npm run typecheck`, `npm run lint` y `npm run build`: completados correctamente con 0.6.0. Vite advierte que el chunk principal supera 500 kB.
- `fetchProducts` devolvió 79 productos para la tienda configurada. Ninguno tenía las opciones de galería o variantes habilitadas, por lo que falta verificarlas con datos reales.
