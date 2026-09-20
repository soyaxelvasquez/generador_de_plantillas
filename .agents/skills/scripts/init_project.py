import os
import sys
import shutil

def get_gitignore_content(template):
    common = """# System Files
desktop.ini
Thumbs.db
.DS_Store

# IDE and Tools
.agents/
.gemini/
*.bak
"""
    if template == "python":
        return common + """
# Python specific
__pycache__/
*.py[cod]
*$py.class
.venv/
venv/
ENV/
env/
.env
"""
    elif template == "web" or template == "node":
        return common + """
# Node specific
node_modules/
npm-debug.log*
yarn-debug.log*
yarn-error.log*
.env
"""
    return common

def init_project(project_name, template_type):
    base_projects_dir = 'C:\\Users\\Axel\\Desktop\\AxelProjects'
    obsidian_projects_dir = 'C:\\Users\\Axel\\OneDrive - HITSS\\OBSIDIAN\\1. Proyectos'
    global_config_skills = 'C:\\Users\\Axel\\.gemini\\config\\skills'
    
    project_path = os.path.join(base_projects_dir, project_name)
    obsidian_path = os.path.join(obsidian_projects_dir, project_name)
    
    # 1. Create basic directories
    os.makedirs(project_path, exist_ok=True)
    os.makedirs(os.path.join(project_path, 'src'), exist_ok=True)
    os.makedirs(os.path.join(project_path, 'tests'), exist_ok=True)
    os.makedirs(obsidian_path, exist_ok=True)
    print(f"Directories created for {project_name}.")
    
    # Create the main dashboard in Obsidian
    dashboard_path = os.path.join(obsidian_path, f"{project_name}.md")
    dashboard_content = f"""# 🚀 Dashboard de Proyecto: {project_name}

- **[[TLDR|📌 TL;DR]]**: Estado actual del desarrollo.
- **[[Resumen_Detallado|📝 Resumen Detallado]]**: Objetivo y alcances del proyecto.
- **[[Requerimientos_Tecnicos|📋 Requerimientos Técnicos]]**: Dependencias y prerrequisitos.
- **[[Instrucciones_Ejecucion|⚙️ Instrucciones de Ejecución]]**: Comandos para compilar, probar y desplegar.
- **[[Estructura_Proyecto|🛠️ Estructura del Proyecto]]**: Árbol de archivos y arquitectura.
- **[[Historial_Cambios_Decisiones|🪵 Historial de Cambios y Decisiones]]**: Log acumulativo de cambios.
"""
    with open(dashboard_path, 'w', encoding='utf-8') as f:
        f.write(dashboard_content)
        
    # Create modular notes
    with open(os.path.join(obsidian_path, 'TLDR.md'), 'w', encoding='utf-8') as f:
        f.write(f"# 📌 TL;DR - {project_name}\n\n- **Estado Actual:** Inicializado.\n- **Última Acción:** Creación del repositorio.\n")
        
    with open(os.path.join(obsidian_path, 'Resumen_Detallado.md'), 'w', encoding='utf-8') as f:
        f.write(f"# 📝 Resumen Detallado - {project_name}\n\n## Objetivo\nProyecto inicial para desarrollo de software.\n\n## Alcance\nDefinido por requerimientos de negocio.\n")
        
    with open(os.path.join(obsidian_path, 'Requerimientos_Tecnicos.md'), 'w', encoding='utf-8') as f:
        f.write(f"# 📋 Requerimientos Técnicos - {project_name}\n\n- **Stack:** {template_type}\n- **Dependencias:** Ver archivos de configuración en repositorio.\n")
        
    with open(os.path.join(obsidian_path, 'Instrucciones_Ejecucion.md'), 'w', encoding='utf-8') as f:
        f.write(f"# ⚙️ Instrucciones de Ejecución - {project_name}\n\n- **Build:** N/A\n- **Run:** N/A\n")
        
    with open(os.path.join(obsidian_path, 'Estructura_Proyecto.md'), 'w', encoding='utf-8') as f:
        f.write(f"# 🛠️ Estructura del Proyecto - {project_name}\n\n```text\n{project_name}/\n├── src/\n├── tests/\n└── docs/ (Junction Point)\n```\n")
        
    with open(os.path.join(obsidian_path, 'Historial_Cambios_Decisiones.md'), 'w', encoding='utf-8') as f:
        f.write(f"# 🪵 Historial de Cambios y Decisiones - {project_name}\n\n| Fecha | Acción Realizada | Motivo de la Decisión | Estado |\n| :--- | :--- | :--- | :--- |\n| 2026-07-02 | Inicialización de proyecto | Estructuración inicial | Completado |\n")
    
    # 2. Create Junction Link to Obsidian
    docs_junction_path = os.path.join(project_path, 'docs')
    if not os.path.exists(docs_junction_path):
        cmd = f'cmd.exe /c mklink /J "{docs_junction_path}" "{obsidian_path}"'
        os.system(cmd)
        print("Junction point created linking docs to Obsidian.")
        
    # 3. Create .agents directory structure
    agents_dir = os.path.join(project_path, '.agents')
    local_skills_dir = os.path.join(agents_dir, 'skills')
    os.makedirs(local_skills_dir, exist_ok=True)
    
    # 4. Copy skills ProjectBuilder and eficiencIA recursively
    shutil.copytree(
        os.path.join(global_config_skills, 'ProjectBuilder'),
        os.path.join(local_skills_dir, 'ProjectBuilder'),
        dirs_exist_ok=True
    )
    shutil.copytree(
        os.path.join(global_config_skills, 'eficiencIA'),
        os.path.join(local_skills_dir, 'eficiencIA'),
        dirs_exist_ok=True
    )
    print("Skills 'ProjectBuilder' and 'eficiencIA' installed recursively.")
    
    # 5. Apply project template
    template = template_type.lower()
    gitignore_content = get_gitignore_content(template)
    
    if template == "python":
        with open(os.path.join(project_path, 'requirements.txt'), 'w', encoding='utf-8') as f:
            f.write("# Dependencias de Python\n")
        with open(os.path.join(project_path, 'src', 'main.py'), 'w', encoding='utf-8') as f:
            f.write("def main():\n    print('Hello World')\n\nif __name__ == '__main__':\n    main()\n")
        tech_stack = "Python 3.x"
        
    elif template == "web" or template == "node":
        package_json = f"""{{
  "name": "{project_name.lower()}",
  "version": "1.0.0",
  "description": "",
  "main": "src/index.js",
  "scripts": {{
    "test": "echo \\"Error: no test specified\\" && exit 0"
  }},
  "dependencies": {{}}
}}
"""
        with open(os.path.join(project_path, 'package.json'), 'w', encoding='utf-8') as f:
            f.write(package_json)
        with open(os.path.join(project_path, 'src', 'index.js'), 'w', encoding='utf-8') as f:
            f.write("console.log('Hello World');\n")
        with open(os.path.join(project_path, 'index.html'), 'w', encoding='utf-8') as f:
            f.write("<!DOCTYPE html>\n<html>\n<head>\n    <title>Title</title>\n</head>\n<body>\n</body>\n</html>\n")
        tech_stack = "Node.js / Web Frontend"
        
    elif template == "docker":
        dockerfile = """FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
CMD ["python", "src/main.py"]
"""
        docker_compose = f"""version: '3.8'
services:
  app:
    build: .
    volumes:
      - .:/app
"""
        with open(os.path.join(project_path, 'Dockerfile'), 'w', encoding='utf-8') as f:
            f.write(dockerfile)
        with open(os.path.join(project_path, 'docker-compose.yml'), 'w', encoding='utf-8') as f:
            f.write(docker_compose)
        with open(os.path.join(project_path, 'requirements.txt'), 'w', encoding='utf-8') as f:
            f.write("# Dependencias de Python\n")
        with open(os.path.join(project_path, 'src', 'main.py'), 'w', encoding='utf-8') as f:
            f.write("def main():\n    print('Hello Docker')\n\nif __name__ == '__main__':\n    main()\n")
        tech_stack = "Docker / Python Container"
        
    else:
        tech_stack = "General"
        
    # Write gitignore
    with open(os.path.join(project_path, '.gitignore'), 'w', encoding='utf-8') as f:
        f.write(gitignore_content)
        
    # Create README.md
    readme_content = f"# {project_name}\n\nProyecto inicializado con la skill ProjectBuilder de AntiGravity.\n"
    with open(os.path.join(project_path, 'README.md'), 'w', encoding='utf-8') as f:
        f.write(readme_content)
        
    # 6. Create local AGENTS.md rules file
    agents_md_content = f"""# Reglas Locales del Proyecto: {project_name}

## Stack Tecnológico
- {tech_stack}

## Reglas y Estilo de Código
- Mantén el código limpio, estructurado y modular.
- Escribe pruebas unitarias para cada nueva funcionalidad en la carpeta `tests/`.

## Gestión de Documentación (Obsidian)
- Toda la documentación del proyecto reside en la carpeta `docs/`, la cual está enlazada físicamente a tu bóveda de Obsidian en `1. Proyectos/{project_name}/`.
"""
    with open(os.path.join(agents_dir, 'AGENTS.md'), 'w', encoding='utf-8') as f:
        f.write(agents_md_content)
        
    # 7. Update Obsidian Index 000_HOME.md
    home_md_path = 'C:\\OneDrive\\OBSIDIAN\\000_HOME.md'
    if not os.path.exists(home_md_path):
        home_md_path = 'C:\\Users\\Axel\\OneDrive - HITSS\\OBSIDIAN\\000_HOME.md'
    if os.path.exists(home_md_path):
        with open(home_md_path, 'r', encoding='utf-8') as f:
            home_content = f.read()
            
        project_link = f"- **[[1. Proyectos/{project_name}/{project_name}|{project_name}]]**"
        if project_link not in home_content:
            target_marker = "## ⚡ Proyectos Activos"
            insertion = f"## ⚡ Proyectos Activos\n\n- **[[1. Proyectos/{project_name}/{project_name}|{project_name}]]**:\n  - *Descripción:* Proyecto de {tech_stack}.\n  - *Estado:* Activo / Inicializado."
            home_content = home_content.replace(target_marker, insertion)
            with open(home_md_path, 'w', encoding='utf-8') as f:
                f.write(home_content)
            print("Obsidian index (000_HOME.md) updated.")
            
    print(f"Project '{project_name}' successfully initialized!")

if __name__ == '__main__':
    if len(sys.argv) < 3:
        print("Usage: python init_project.py <project_name> <template_type>")
        sys.exit(1)
    init_project(sys.argv[1], sys.argv[2])
