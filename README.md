# S.Q. Accesorios

La landing está en `/` y Kafka Commerce en `/tienda`. Usa npm y Node.js 22.12+ o 24 LTS.

## Desarrollo

El archivo `.npmrc` configura GitHub Packages para el scope privado. Exporta `GITHUB_TOKEN` en la terminal antes de ejecutar `npm ci`. Usa un token personal clásico de GitHub con `read:packages` y acceso a `@ecustodio123/kafka-commerce`. npm necesita la variable durante la instalación, antes de que Vite lea `.env.local`.

En una instalación nueva copia `.env.example` a `.env.local` y completa estas cinco variables públicas. Reinicia Vite después de cambiarlas.

| Variable | Valor |
| --- | --- |
| VITE_SUPABASE_URL | URL HTTPS del proyecto Kafka Core en Supabase |
| VITE_SUPABASE_ANON_KEY | Clave publishable o anon de ese proyecto |
| VITE_STORE_ID | ID de la tienda. Kafka Core usa bigint y el enlace anterior corresponde a 6, Accesorios Kafka. Verifica el catálogo antes de publicar. |
| VITE_WHATSAPP_PHONE | Número de destino con código de país, solo dígitos |
| VITE_STORE_NAME | S.Q. Accesorios |

Ejecuta `npm run dev` y abre `/tienda`. Si falta la conexión, la tienda o el teléfono, se muestra un enlace de consulta. El cliente público lee los productos y categorías existentes. No requiere migraciones. Nunca uses claves privadas, service_role ni contraseñas en Vite.

## Cloudflare Pages

1. Abre el proyecto en **Workers & Pages → Settings → Variables and Secrets**. Configura `GITHUB_TOKEN` como secreto de compilación en Production y, si utilizas despliegues de vista previa, también en Preview. Evita el prefijo `VITE_` para el token.
2. Define las cinco variables públicas de la tabla en cada entorno. Vite incorpora sus valores al JavaScript público.
3. Mantén la instalación automática de dependencias. Cloudflare ejecuta `npm clean-install` y lee `.npmrc` antes del build. Usa `npm run build` como comando de compilación y `dist` como directorio de salida.
4. Si cambias las variables después de un fallo, vuelve a ejecutar el despliegue.

Publica `dist/` en la raíz del dominio. El postbuild genera `tienda/index.html` para servidores con índices de directorio. Si el proveedor añade una barra final y quieres mantener la URL exacta, configura una reescritura interna de `/tienda` a `/tienda/index.html` con estado 200 antes de las redirecciones. Comprueba el acceso directo y la recarga.

Antes de publicar revisa los textos de demo, las fotografías ilustrativas y la etiqueta robots noindex de la landing original. Confirma el catálogo, el destino de WhatsApp y la cobertura de reparto. El formulario de Kafka Commerce 0.3.0 ofrece distritos de Lima aunque la landing anuncia envíos nacionales.
