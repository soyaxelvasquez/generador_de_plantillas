# Arquitectura · generador_de_plantillas

## Objetivo
Generador web de plantillas de tickets para la Mesa Multiskill de HITSS. El asesor llena los datos de la gestión (HFC EMTA, FTTH ONT, decos, repetidores) y obtiene el texto del ticket listo para copiar. Incluye herramientas de apoyo: bloc de notas, escáner OCR de recortes, generador de códigos A/B, convertidor de MAC y módulo de señal (SNR).

## Stack
- Sitio estático: HTML, CSS y JavaScript sin framework ni build de dependencias.
- Librerías por CDN: Font Awesome, Cropper.js y Tesseract.js 4.
- OCR: Tesseract en el navegador y la API en línea de OCR.Space (con un grupo de claves rotativas).
- Persistencia: localStorage (sesión, secciones guardadas). Acceso restringido con contraseña verificada por SHA-256 (Web Crypto).
- Ofuscación del código de producción con un script PowerShell. Sin Docker, sin pruebas.

## Estructura
```
index.html            interfaz: datos de la gestión, plantilla generada, bloc de notas, OCR, códigos, MAC, señal
app.src.js            código fuente de la lógica (plantillas, sesión, persistencia, acceso)
app.js                versión ofuscada de app.src.js que carga la página
ocr-extension.js      módulo OCR: recorte con Cropper, OCR.Space y Tesseract como alternativa
styles.css, favicon.svg
build-obfuscate.ps1   app.src.js -> app.js (rutas absolutas de otro equipo: hay que ajustarlas)
.agents/              skills ProjectBuilder y eficiencIA; .claude/flow.json  flujo ClaudIO
```

## Flujo de datos
```
asesor ──> formulario (tipo de servicio + datos de la gestión) ──> plantilla generada ──> copiar
   │            └─ nombre y usuario E guardados en localStorage; secciones recuperables con F5
   ├─ captura de pantalla ──> recorte (Cropper) ──> OCR (OCR.Space / Tesseract) ──> texto copiable
   └─ códigos A/B, MAC con ":" y evaluación de SNR (cálculos locales; códigos descargables en .txt)
```

## Cómo se ejecuta
```bash
# abrir index.html en el navegador, o con servidor local
python -m http.server 8000
# producción: ofuscar (editar antes $srcPath y $dstPath del script)
powershell -File build-obfuscate.ps1
```
Sin instalación, sin pruebas y sin despliegue en Docker. Requiere internet para las librerías por CDN y el OCR en línea.

## Estado
- Funciona como página estática; el último cambio de código real es del 2026-09-20 (adopción del flujo ClaudIO) y el commit del 2026-12-09 es un checkpoint automático.
- Pendiente: `app.js` y `app.src.js` pueden estar desfasados (el segundo es más grande; por confirmar), y `build-obfuscate.ps1` apunta a rutas de otro equipo.
- Revisar seguridad: el hash de la clave y las claves de la API OCR están en el código del repositorio.
