/* KmYa Conservación (antes PK-GEOLOC)
   Mismo index.html que KmYa; este archivo activa la versión de conservación.
   · prefijo / idb: el almacenamiento de PK-GEOLOC (no cambiar: ahí están los datos de los usuarios).
   · cache: igual que CACHE en sw.js — súbelo en los dos sitios en cada publicación.
   · version: súbelo cuando cambien informes-core.js o licencias-core.js. */
window.KMY_PERFIL = {
  tipo: 'conservacion',
  prefijo: 'pkgeoloc',
  idb: 'pkgeoloc_v2',
  cache: 'kmya-cons-v1',
  version: '1'
};
