# KmYa Conservación (antes PK-GEOLOC)

Versión de KmYa para conservación y vigilancia de carreteras, publicada en `datacamp1.vercel.app`.

- `index.html` — **el mismo archivo que KmYa** (repositorio `kmya`). No se edita aquí: se cambia en KmYa y se copia.
- `perfil.js` — activa la versión de conservación. `prefijo: 'pkgeoloc'` e `idb: 'pkgeoloc_v2'` son el almacenamiento de PK-GEOLOC: **no cambiarlos** o los usuarios verían la app vacía.
- `licencias.json` — códigos de acceso (`"CODIGO": "AAAA-MM-DD"`). `licencias-core.js` — comprobación del código y del móvil (claves `pkgeoloc_session_v3` y `pk_device_unique_id`, no cambiarlas).
- `informes-core.js` — lógica de los informes (PDF, ZIP, Excel). Test: `node test-informes-core.js`.
- `sw.js` — service worker. **Sube `kmya-cons-v1` → `kmya-cons-v2`… en cada publicación** (aquí y `cache` en perfil.js). Si cambian `informes-core.js` o `licencias-core.js`, sube también `version` en perfil.js.
- `PK_SEED_para_app.js`, `pk-geoloc-v2.html` — de la versión anterior; se pueden borrar cuando todos hayan actualizado.
