# Reglas Locales del Proyecto: generador_de_plantillas

Estas reglas extienden las globales y definen el comportamiento de AntiGravity para este repositorio.

## 1. Mantenimiento Modular de Documentación
- Al realizar cualquier cambio de código, actualiza las notas correspondientes en `docs/` (`TLDR.md`, `Historial_Cambios_Decisiones.md`, `Requerimientos_Tecnicos.md`, `Instrucciones_Ejecucion.md`, `Estructura_Proyecto.md`).
- Sincroniza `WORKDETAIL.md` local y su equivalente en Obsidian al final de cada turno.

## 2. Conservación del Código de Producción
- El archivo `app.js` es autogenerado / ofuscado mediante `build-obfuscate.ps1`.
- Cualquier modificación de lógica de JavaScript debe realizarse sobre `app.src.js` y posteriormente compilarse a `app.js` con el script.
- No edites directamente `app.js` a menos que sea para solucionar un issue crítico del build.
