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
- `dev` y `main` se actualizan por PR con merge commit y el check `verify`, que agrega la política de ramas (job `branch-policy`). Sin push directo, force-push ni borrado.
- Los PR no despliegan ni publican.

## Restricciones

- Conservar contratos NestJS y compatibilidad con foodly-notes-front.
- Preservar límites, cancelación, fallback y saneamiento del cliente HTTP Axios.
- No activar proveedores, efectos reales o despliegues como parte de checks locales.
- Seguir los flujos OIDC y artifacts definidos en DEVELOPMENT.md para entregas autorizadas.

## Releases

- Antes de cortar `release/X.Y.Z` desde `dev`, integrar en `dev` (PR `feat/*` o `fix/*`): actualizar la versión de la raíz y de los tres workspaces, sus dependencias internas, el lockfile y `packages/contracts/src/openapi.ts`; notas en la sección `## X.Y.Z` de `CHANGELOG.md`; luego `node scripts/release.mjs check release/X.Y.Z` en la rama de release.
- `build-and-deploy.yml` publica el tag anotado y la GitHub Release mediante `release.yml`, solo después de desplegar y verificar; el reintento es ese mismo workflow desde `main`. No mueve tags ni duplica; `0.0.0` no se publica.
- No hay sincronización automática de `main` a `dev`: versión, lockfiles y notas se integran en `dev` antes de cortar `release/X.Y.Z`, así `main` solo suma el merge commit de la release. Si GitHub pide actualizar la rama de release, comprobar que `git diff --stat origin/dev origin/release/X.Y.Z` queda vacío. Si `git log --no-merges --oneline origin/dev..origin/main` muestra contenido ausente en `dev`, abrir a mano `fix/sync-main-<sha12>` (12 primeros caracteres del commit de `main`) hacia `dev` e integrarlo con merge commit.
