# DevTasks

Aplicación web de gestión de tareas desarrollada con **Next.js 16.5.1**, TypeScript y Tailwind CSS, como parte de una actividad académica utilizando la metodología **Vibe Coding**.

## 🚀 Aplicación publicada

La aplicación está desplegada en Vercel y disponible públicamente:

**https://devtasks-one.vercel.app**

## Funcionalidades

- Gestión de tareas.
- Agregar, completar y eliminar actividades.
- Almacenamiento local mediante LocalStorage.
- Página de información y contacto.
- API interna de consejos de productividad.
- Diseño responsive adaptable a diferentes dispositivos.
- Estados de carga y manejo de errores.

## Tecnologías utilizadas

- Next.js 16.5.1
- React
- TypeScript
- Tailwind CSS
- App Router
- API Route Handlers
- LocalStorage
- Vercel

## Instalación y ejecución local

Clonar el repositorio:

```bash
git clone https://github.com/Chablox/devtasks.git
```

Ingresar a la carpeta:

```bash
cd devtasks
```

Instalar dependencias:

```bash
npm install
```

Ejecutar el servidor de desarrollo:

```bash
npm run dev
```

Abrir en el navegador:

```text
http://localhost:3000
```

## Rutas de la aplicación

| Ruta | Descripción |
|---|---|
| `/` | Página principal |
| `/tareas` | Gestión de tareas |
| `/nosotros` | Información del proyecto |
| `/contacto` | Formulario de contacto |
| `/consejo` | Consejos de productividad |
| `/api/consejo` | API interna de consejos |

## API interna

La aplicación incluye una API desarrollada mediante Route Handlers de Next.js.

**Endpoint:** `/api/consejo`

**Método:** GET

Devuelve una respuesta JSON con un consejo de productividad y la fecha correspondiente.

## Despliegue

El proyecto está desplegado en **Vercel**:

https://devtasks-one.vercel.app

## Repositorio

Código fuente disponible en GitHub:

https://github.com/Chablox/devtasks

## Autor

Proyecto académico desarrollado mediante la metodología **Vibe Coding**, utilizando asistencia de inteligencia artificial durante el proceso de planificación, desarrollo y corrección.