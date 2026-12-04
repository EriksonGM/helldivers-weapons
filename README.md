# Arsenal de Helldivers 2

Catálogo comunitario en español de **144 armas de Helldivers 2**: 57 primarias, 26 secundarias, 35 de apoyo, 24 arrojadizas y 2 civiles. La aplicación incluye los datos y las ilustraciones en el proyecto; la búsqueda, los filtros, el orden y las fichas funcionan sin consultar servicios externos.

## Qué puedes consultar

- **Tabla:** compara el daño base, la munición por cargador, la cantidad de cargadores, la munición total, la cadencia, el costo y la forma de desbloqueo. Pulsa un encabezado para ordenar.
- **Tarjetas:** consulta las mismas estadísticas con una imagen más grande. Usa el selector «Ordenar por» y el botón de dirección para cambiar el orden.
- **Búsqueda y filtros:** busca por nombre, subcategoría o información de desbloqueo. La búsqueda ignora mayúsculas y tildes. Filtra por categoría, subcategoría o armas con accesorios registrados. Al cambiar de vista se conservan los filtros, el orden y la página actual. Cada página muestra hasta 15 armas.
- **Ficha individual:** abre el nombre del arma para ver su imagen, estadísticas, notas, accesorios compatibles con sus efectos y requisitos de desbloqueo, patrones cosméticos cuando estén disponibles y un enlace a la ficha de The Helldivers Wiki.

- **Comparación de armas:** abre el menú «Comparar» junto a cada arma en la tabla, en una tarjeta o en su ficha. Añade dos o tres armas y pulsa «Ver comparación» para ver sus estadísticas e imágenes lado a lado. La selección se conserva al cambiar de vista, página o filtros. Puedes quitar un arma desde su menú o desde la comparación, o usar «Limpiar selección».

## Puesta en marcha

Se recomienda **Node.js 24.15 o posterior de la rama 24** y **pnpm 11.25.0**. El rango de Node.js declarado en `package.json` también admite `^22.22.3` y `>=26.0.0`.

Desde la carpeta que contiene `package.json`:

```bash
pnpm install --frozen-lockfile
pnpm run dev
```

Abre [http://localhost:3000](http://localhost:3000) o la URL que muestre Nuxt. Si ejecutas `pnpm run dev` antes de instalar, el script instala las dependencias cuando el ejecutable local de Nuxt no está disponible. La instalación requiere acceso al registro de npm.

Para compilar y previsualizar la versión de producción:

```bash
pnpm run build
pnpm run preview
```

La compilación se guarda en `.output/`. El proyecto usa Nuxt **4.6.0**, Vue **3.5.46**, TypeScript y CSS, con el servidor experimental de Vite configurado en `nuxt.config.ts`. No requiere base de datos, claves de API ni un archivo de variables de entorno.

## Datos y criterios

El catálogo conserva la fecha de referencia del **29 de noviembre de 2026**. Las cifras de daño proceden de la versión `2026-11-29.10d0ce6a` de Helldivers 2 Data API, que recopila los datos de The Helldivers Wiki. La aplicación no actualiza este catálogo automáticamente.

| Dato | Cómo se interpreta |
| --- | --- |
| **Daño base** | Valor estándar publicado. Si hay modos o componentes diferenciados, se muestran por separado (por ejemplo, impacto, explosión o fuego). «Por s» indica daño por segundo. El orden usa el mayor valor puntual publicado, sin sumar componentes ni multiplicar fragmentos; las armas con solo daño por segundo se ordenan aparte, al final. `0` es un valor publicado y `—` indica que no hay dato o que no aplica. |
| **Munición** | Corresponde a la configuración base y la capacidad máxima. El total incluye el cargador instalado; para la recarga individual, suma la capacidad interna y la reserva suelta. Las arrojadizas se expresan en unidades. Para armas de calor, la capacidad puede expresarse en segundos o disparos; `∞` significa que el arma puede volver a usarse al enfriarse. |
| **Cadencia** | Se indica en disparos o golpes por minuto. Cuando hay varios valores, se ordena por el mayor publicado. |
| **Costo y desbloqueo** | El costo corresponde al arma. Los bonos de guerra prémium pueden tener un costo de acceso adicional. El orden agrupa por moneda y después por importe. |
| **Accesorios** | Las fichas distinguen los accesorios pendientes de verificación de los casos en que la ficha del arma no registra ninguno. |

## Estructura del proyecto

| Ruta | Contenido |
| --- | --- |
| `app/app.vue` | Catálogo, filtros, orden, paginación y vistas de tabla y tarjetas. |
| `app/components/` | Ficha individual, listas de accesorios e imágenes de armas. |
| `app/data/catalogo.json` | Registros de armas, estadísticas, desbloqueos, procedencia, accesorios y patrones cosméticos. |
| `app/data/arsenal.ts` | Tipos, categorías, columnas y reglas de formato y orden. |
| `app/assets/styles.css` | Estilos y adaptación a pantallas pequeñas. |
| `public/armas/` | Una ilustración WebP por arma, con el nombre `<id>.webp`. |
| `scripts/ensure-dependencies.mjs` | Instalación con el archivo de bloqueo si falta Nuxt al ejecutar `pnpm run dev`. |

Para actualizar el catálogo, edita `app/data/catalogo.json` y comprueba los valores con la ficha enlazada en `url`. Mantén el `id` de cada registro estable: lo usa la aplicación para ubicar su ilustración. Tras modificar los datos, ejecuta `pnpm run build`.

## Créditos y licencia de los datos

- [The Helldivers Wiki](https://helldivers.wiki.gg/wiki/Weapons) y su [tabla de compatibilidad de accesorios](https://helldivers.wiki.gg/wiki/Module:Weapon_Attach/data_weapons.json).
- [Helldivers 2 Data API](https://helldivers-api.dionatha.com.br/), de [Dionatha Goulart](https://github.com/DionathaGoulart), colecciones de [armas](https://helldivers-api.dionatha.com.br/v1/weapons.json) y [estratagemas](https://helldivers-api.dionatha.com.br/v1/stratagems.json).
- Datos adaptados bajo [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Las ilustraciones del juego son de Arrowhead Game Studios y se reproducen para identificar el equipo.

Proyecto comunitario no oficial, sin afiliación con Arrowhead Game Studios.
