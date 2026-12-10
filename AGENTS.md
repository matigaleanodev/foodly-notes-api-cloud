# foodly-notes-api-cloud

## Contexto de trabajo

Si existe un workspace con AGENTS.md en los directorios padre, leerlo explícitamente antes de editar y seguir sus referencias. Una raíz Git anidada puede impedir la herencia automática. Fuera de ese entorno, este archivo y el README deben ser suficientes para trabajar.

## Estructura y contratos

- TypeScript ESM, AWS Lambda/HTTP API v2, Middy, AJV y MongoDB/Mongoose.
- packages/contracts contiene metadata neutral, JSON Schema, tipos derivados y OpenAPI.
- packages/runtime contiene handlers, servicios, persistencia y clientes externos.
- packages/infrastructure declara CDK y consume contratos sin cargar clientes runtime.
- Un lockfile raíz; respetar exports y límites de los tres workspaces privados npm.
- Cuatro grupos Lambda: health, catalog, detail e ingredients; dos ZIP: health y recipes.
- Mantener rutas explícitas; sin ANY, $default ni proxy genérico.
- Favoritos, listas de compras e i18n de interfaz pertenecen al frontend.

## Desarrollo y verificación

- Usar Node indicado en .nvmrc y requisitos de DEVELOPMENT.md.
- Instalar con npm ci --ignore-scripts; verificar con npm run check.
- npm test y npm run typecheck verifican runtime y contratos.
- npm run openapi genera contratos; npm run build empaqueta los ZIP.
- npm run synth:local sintetiza con parámetros ficticios, sin lookups AWS.
- No confundir síntesis, pruebas con dobles y smoke de paquetes con validación productiva.

## Ramas y checks

- `dev` es la rama de trabajo: `feat/*` y `fix/*` salen de `dev`; `release/X.Y.Z` va a `main`.
- `dev` y `main` se actualizan por PR con merge commit y los checks `verify` y `branch-policy`. Sin push directo, force-push ni borrado.
- Los PR no despliegan ni publican.

## Restricciones

- Conservar contratos NestJS y compatibilidad con foodly-notes-front.
- Preservar límites, cancelación, fallback y saneamiento del cliente HTTP Axios.
- No activar proveedores, efectos reales o despliegues como parte de checks locales.
- Seguir los flujos OIDC y artifacts definidos en DEVELOPMENT.md para entregas autorizadas.

## Releases

- En `release/X.Y.Z`: actualizar la versión de la raíz y de los tres workspaces, sus dependencias internas, el lockfile y `packages/contracts/src/openapi.ts`; notas en la sección `## X.Y.Z` de `CHANGELOG.md` y `node scripts/release.mjs check release/X.Y.Z`.
- `build-and-deploy.yml` publica el tag anotado y la GitHub Release mediante `release.yml`, solo después de desplegar y verificar; el reintento es ese mismo workflow desde `main`. No mueve tags ni duplica; `0.0.0` no se publica.
- `sync-dev.yml` abre `fix/sync-main-<sha>` hacia `dev` con auto-merge. Requiere el secret `DEV_SYNC_PAT`; sin él falla e indica cómo abrir el PR a mano.
