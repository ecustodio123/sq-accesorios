# S.Q. Accesorios

La landing está en `/` y Kafka Commerce en `/tienda`. Usa npm y Node.js 22.12+ o 24 LTS.

## Desarrollo

El archivo `.npmrc` dirige el scope privado a GitHub Packages. Usa una cuenta con acceso a @ecustodio123/kafka-commerce y un token con `read:packages`. Si ya tienes autenticación en tu configuración de usuario, ejecuta `npm ci`. En otro caso usa el método de CI descrito abajo.

En una instalación nueva copia `.env.example` a `.env.local` y completa estas cinco variables públicas. Reinicia Vite después de cambiarlas.

| Variable | Valor |
| --- | --- |
| VITE_SUPABASE_URL | URL HTTPS del proyecto Kafka Core en Supabase |
| VITE_SUPABASE_ANON_KEY | Clave publishable o anon de ese proyecto |
| VITE_STORE_ID | ID de la tienda. Kafka Core usa bigint y el enlace anterior corresponde a 6, Accesorios Kafka. Verifica el catálogo antes de publicar. |
| VITE_WHATSAPP_PHONE | Número de destino con código de país, solo dígitos |
| VITE_STORE_NAME | S.Q. Accesorios |

Ejecuta `npm run dev` y abre `/tienda`. Si falta la conexión, la tienda o el teléfono, se muestra un enlace de consulta. El cliente público lee los productos y categorías existentes. No requiere migraciones. Nunca uses claves privadas, service_role ni contraseñas en Vite.

## Publicación

Configura las cinco variables en el entorno de compilación. Vite incorpora esos valores al JavaScript público. Guarda `GITHUB_TOKEN` como secreto exclusivo de la instalación, sin prefijo VITE_. La configuración de CI usa una referencia a la variable y conserva la autenticación local.

```sh
npm ci --userconfig="$PWD/.npmrc.ci"
npm run build
```

Publica `dist/` en la raíz del dominio. El postbuild genera `tienda/index.html` para servidores con índices de directorio. Si el proveedor añade una barra final y quieres mantener la URL exacta, configura una reescritura interna de `/tienda` a `/tienda/index.html` con estado 200 antes de las redirecciones. Comprueba el acceso directo y la recarga.

Antes de publicar revisa los textos de demo, las fotografías ilustrativas y la etiqueta robots noindex de la landing original. Confirma el catálogo, el destino de WhatsApp y la cobertura de reparto. El formulario de Kafka Commerce 0.3.0 ofrece distritos de Lima aunque la landing anuncia envíos nacionales.
