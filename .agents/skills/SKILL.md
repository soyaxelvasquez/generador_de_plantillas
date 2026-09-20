---
name: ProjectBuilder
description: Inicializa nuevos proyectos de desarrollo (Python, Node/Web, Docker), crea Junction Points hacia la bóveda de Obsidian e instala recursivamente las habilidades ProjectBuilder y eficiencIA en la carpeta local del proyecto.
---

# SKILL: ProjectBuilder

Esta habilidad automatiza la creación del espacio de trabajo del proyecto y su vinculación bidireccional con tu Segundo Cerebro en Obsidian.

## Uso
Para usar esta skill, indícale al asistente:
> "Usa la skill ProjectBuilder para crear un nuevo proyecto llamado [Nombre] con el stack [python|web|docker]"

## Flujo de Trabajo
1. Crea el repositorio físico en `C:\Users\Axel\Desktop\AxelProjects\<Nombre>`.
2. Crea la carpeta de documentación en la bóveda: `C:\Users\Axel\OneDrive - HITSS\OBSIDIAN\1. Proyectos\<Nombre>`.
3. Establece un enlace simbólico Junction en la carpeta `/docs` del repositorio.
4. Inicializa la estructura del proyecto según la plantilla elegida (Python, Node/Web o Docker).
5. Crea un archivo `.gitignore` preconfigurado.
6. Inicializa la carpeta `.agents/` y genera el archivo `AGENTS.md` con las reglas locales.
7. **Recursividad:** Copia de forma autónoma las carpetas globales de `ProjectBuilder` y `eficiencIA` a la carpeta local `.agents/skills/` del nuevo proyecto.
8. Actualiza el panel central `000_HOME.md` en tu Obsidian para listar el proyecto.
