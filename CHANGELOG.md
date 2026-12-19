# Changelog

Las notas de cada versión publicada van en una sección `## X.Y.Z`.

## Sin publicar

- Tope diario de unidades de Spoonacular por cliente (`PROVIDER_CLIENT_DAILY_LIMIT`, 30 por defecto) para que un único cliente anónimo no agote el presupuesto global; al superarlo responde 429 con `Retry-After`, sin consumir el global. Sin otros cambios de contrato.

## 1.1.2

- Dependencias de runtime actualizadas (mongoose 9.13, mongodb 7.9) y de infraestructura (aws-cdk-lib 2.279) por alertas de seguridad; sin cambios en los contratos HTTP. El tope de tiempo del ping de Mongo usa una señal porque `timeoutMS` no tiene efecto desde mongodb 7.9.
- Procedimiento de release sin `sync-dev.yml` y permisos mínimos en la validación de CI.
