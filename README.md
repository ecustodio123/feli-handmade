# Feli Handmade

Tienda React + Vite independiente con `@ecustodio123/kafka-commerce@0.3.0`, instalada desde GitHub Packages. React 19 es compatible con sus peer dependencies. Se añade únicamente el cliente Supabase requerido y TypeScript para comprobar tipos del JavaScript existente.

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

La integración importa `CommerceStore` y `isValidWhatsAppPhone` del paquete real, además de `@ecustodio123/kafka-commerce/styles.css`. Los exports, props y funcionalidades se revisaron en `package.json`, las declaraciones `.d.ts` y el bundle distribuido de la versión 0.3.0. El README del paquete contiene ejemplos antiguos con otro nombre y referencias a funcionalidades pendientes que ya existen en esta versión; se priorizó la API distribuida.

La tienda usa el catálogo por secciones y habilita `search`, `filters` y `cart`. El paquete incluye categorías, ofertas, ordenamiento, favoritos y carrito persistidos por tienda, y checkout por WhatsApp con revalidación de productos. Sus consultas leen `kafka_commerce_products` y `categories`, filtrando por `store_id`. La aplicación no introduce tablas, escrituras, autenticación ni pagos.

No existe una vista de detalle individual de producto ni una prop para abrirla en `ProductCard` en la versión 0.3.0. No se implementó un flujo adicional ni se modificó la librería.

## Resultado de las comprobaciones

- `npm view`: última versión publicada 0.3.0; React 19 compatible.
- `npm run typecheck`: comprueba el código de aplicación y las props contra los tipos publicados.
- `npm run typecheck`, `npm run lint` y `npm run build`: completados correctamente. Vite advierte que el chunk principal supera 500 kB (aproximadamente 1.94 MB / 1.09 MB gzip con el bundle distribuido); no bloquea el build.
- Supabase: lectura con las funciones exportadas `fetchProducts` y `fetchCategories`, sin errores; ambas devolvieron 0 filas para la tienda configurada.
- Navegador móvil: tienda y estado vacío visibles, búsqueda, menú de categorías sin filas, filtros, favoritos vacíos y apertura de carrito vacío; checkout desactivado sin productos.
- El catálogo poblado, filtrado de resultados, añadir favoritos/carrito, persistencia y checkout con productos reales quedan pendientes: no hay filas visibles. Una respuesta vacía no permite distinguir entre tienda sin datos, ID incorrecto o filas ocultas por RLS.
- No se crearon datos de prueba ni se enviaron mensajes por WhatsApp. No se modificaron tablas, RLS, Edge Functions ni el código del paquete. No se hizo commit, push, deploy ni publicación.
