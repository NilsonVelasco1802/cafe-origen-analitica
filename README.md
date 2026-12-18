# Café Origen — Motor de Analítica de Ventas

Motor de análisis en JavaScript (Node.js) para **Café Origen**. Procesa los 12 registros base de `src/datos.js` y ventas sintéticas de `src/generador.js`, y emite el reporte en consola.

---

## Qué responde

Secciones que imprime `src/reporte.js`:

1. **Resumen general:** registros totales, ventas válidas (`cantidad > 0` y `precio > 0`), total vendido y ticket promedio.
2. **Ventas por ciudad:** total vendido por ciudad, normalizando mayúsculas y espacios.
3. **Unidades por producto:** unidades vendidas de cada producto.
4. **Top 3 productos por valor:** los 3 productos con mayor facturación.
5. **Resumen del día:** una fecha con ventas (`2026-09-01`) y una sin ventas (`2026-09-07`, total `$0`).
6. **Clientes recurrentes:** clientes distintos, recurrentes (más de una compra), porcentaje y listado.
7. **Producto estrella por ciudad:** producto con más transacciones en cada ciudad.
8. **Combo de regalo:** par de productos que suma exactamente `$87.000`.
9. **Cliente para cupón de regreso:** primer cliente con una única compra.
10. **Mejor semana:** bloque de 7 días consecutivos con mayor facturación. Si las ventas cubren menos de 7 días (dataset base: 6 días), usa los totales diarios de septiembre de `ventasDiarias` en `src/optimizadas.js` (en miles de pesos).
11. **Tiempo de ejecución por sección.**

Además, `src/optimizadas.js` incluye `parMasCercano(catalogo, presupuesto)` (par de productos que maximiza la suma sin superar el presupuesto). Al importar el módulo se prueba con presupuestos de `$100.000`, `$140.000` y `$40.000`; esto ocurre también al ejecutar `src/reporte.js`.

---

## Requisitos y ejecución

- **Node.js**. `package.json` no declara dependencias externas.

```bash
node src/reporte.js            # datos base (12 registros)
node src/reporte.js 10000      # 10.000 ventas generadas
node src/reporte.js 100000     # 100.000 ventas generadas (acepta 100.000 o 100_000)
```

### Scripts adicionales

```bash
node src/explorar.js           # inspección del dataset base
node src/verificar.js          # compara versiones con ciclos vs. métodos de arreglo
node src/complejidadTotales.js # totalCiudadCadena vs. totalCiudadUnaPasada (10.000 ventas)
node src/medir.js              # conteo de operaciones de 4 funciones (100 a 100.000 ventas)
node src/recurrente.js         # clientesRecurrentes O(n²); mide 100.000 y 1.000.000 ventas
```

La prueba de 1.000.000 ventas de `recurrente.js` es O(n²); según `bitacora.md` tardó aproximadamente 55 minutos.

`src/analitica.js` y `src/optimizadas.js` imprimen resultados de pruebas al ser importados, por lo que `src/reporte.js` muestra esa salida antes del encabezado del reporte.

---

## Estructura del proyecto

```text
cafe-origen-analitica/
├── index.html                  # HTML mínimo que carga src/datos.js y src/explorar.js
├── package.json                # Metadatos; sin dependencias
├── README.md                   # Este documento
├── README-antiguo.md           # Versión anterior del README
├── RENDIMIENTO.md              # Tablas de rendimiento, Big-O, proyecciones y plan de optimización
├── bitacora.md                 # Bitácora de desarrollo, trazas y decisiones
└── src/
    ├── datos.js                # 12 ventas base (2026-09-01 a 2026-09-06) con casos borde
    ├── catalogo.js             # Catálogo de 8 productos con precio unitario
    ├── generador.js            # generarVentas(n) y funciones instrumentadas con contador de operaciones
    ├── analitica.js            # Funciones base (ciclos), versiones con métodos de arreglo (…M), agrupaciones y ventasDelDia
    ├── optimizadas.js          # Set, Map, ventana deslizante, dos punteros y datos ventasDiarias
    ├── recurrente.js           # clientesRecurrentes O(n²) y medición con 100.000 y 1.000.000 ventas
    ├── complejidadTotales.js   # Compara totalCiudadCadena (4 recorridos) vs. totalCiudadUnaPasada (1 recorrido)
    ├── medir.js                # Conteo de operaciones de totalVendido, ventaMayor, totalPorCiudad y primeraVenta
    ├── explorar.js             # Inspección inicial del dataset base
    ├── verificar.js            # Verifica totalVendido, unidadesVendidas y ventasPorCiudad contra sus versiones …M
    ├── prueba.js               # Ejercicios sueltos de práctica
    ├── testM.js                # Ejercicios sueltos de práctica
    └── reporte.js              # Orquestador: emite el reporte y mide tiempos por sección
```

---

## Rendimiento

El proyecto incluye versiones con `Set`/`Map`, recorridos de una pasada, ventana deslizante y dos punteros. Según `RENDIMIENTO.md`, el reporte v1.0 tarda **42,12 ms con 10.000 ventas** y **255,08 ms con 100.000 ventas** en la máquina de las mediciones. El detalle de complejidades, proyecciones y comparativas está en [`RENDIMIENTO.md`](./RENDIMIENTO.md).
