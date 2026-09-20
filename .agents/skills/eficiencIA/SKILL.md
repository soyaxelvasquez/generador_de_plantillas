---
name: eficiencIA
description: Ejecuta pruebas de código de forma iterativa y corrige errores de manera autónoma hasta lograr que el código de salida de los tests sea 0 (éxito), limitando las iteraciones y previniendo bucles infinitos.
---

# SKILL: eficiencIA (Depurador y Mejorador Continuo Autónomo)

Esta habilidad instruye al agente sobre cómo iterar de forma autónoma en el repositorio local para corregir errores de código hasta que todas las pruebas pasen con éxito.

## Configuración y Límites
- **Modelo Sugerido:** `gemini-2.5-pro` (por su ventana de contexto y capacidad de razonamiento).
- **Temperatura Sugerida:** `0.1` (determinismo).
- **Límite de Iteraciones Máximas:** 15.
- **Política Anti-Bucles:** Si el mismo mensaje de error exacto persiste durante 3 iteraciones consecutivas, detén el ciclo, revierte los cambios al último estado estable y solicita asistencia humana.

## Flujo de Ejecución (Execution Loop)

### Paso 1: Descubrimiento (Discovery)
1. Ejecuta el comando de pruebas del proyecto (`npm test`, `pytest`, etc.).
2. Si el código de salida es `0`, detén el bucle y reporta éxito.
3. Si falla, captura el stack trace y los logs de error de la terminal.

### Paso 2: Análisis (Analysis)
1. Lee las líneas exactas del código fuente que causaron la excepción o el fallo.
2. Identifica la causa raíz del fallo sin asumir, imaginar o alucinar que el código funciona. La única verdad es el resultado real de la consola.

### Paso 3: Remediación (Remediation)
1. Antes de modificar cualquier archivo, crea una copia de seguridad ejecutando:
   `python "C:\Users\Axel\.gemini\config\skills\eficiencIA\scripts\backup.py" backup <ruta_archivo>`
2. Aplica la estrategia **"un error a la vez" (one_error_at_a_time)**: realiza modificaciones mínimas necesarias para resolver el error actual, evitando refactorizaciones masivas.

### Paso 4: Verificación (Verification)
1. Vuelve a ejecutar el **Paso 1**.
2. Si las pruebas fallan con un nuevo error, procede a la siguiente iteración.
3. Si el cambio empeora las cosas o causa nuevos errores colaterales inaceptables, restaura el archivo usando:
   `python "C:\Users\Axel\.gemini\config\skills\eficiencIA\scripts\backup.py" restore <ruta_archivo>`
4. Si el mismo error persiste durante 3 iteraciones, detén el ciclo, restaura el último backup estable y solicita ayuda.
5. Si todas las pruebas pasan, elimina los archivos `.bak` temporales con:
   `python "C:\Users\Axel\.gemini\config\skills\eficiencIA\scripts\backup.py" clean <ruta_archivo>`
   y concluye exitosamente con un resumen de los cambios realizados.
