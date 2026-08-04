# Gestor de tareas - Frontend

Interfaz web para consultar, crear y completar tareas. Está construida con React, TypeScript y Vite.

## Requisitos

- [Node.js](https://nodejs.org/) 20 o superior (se recomienda la versión LTS).
- npm, incluido con Node.js.
- Opcional: la API del proyecto `back` ejecutándose para persistir los cambios.

## Instalación y ejecución

Desde esta carpeta (`front`), ejecute:

```bash
npm install
npm run dev
```

Vite mostrará en la terminal la URL local de la aplicación, normalmente `http://localhost:5173`.

El servidor de desarrollo redirige las solicitudes que comienzan por `/api` a `http://localhost:5254`; por ello, inicie el backend en ese puerto para conectarlos.

## Ejecución con y sin backend

Con la API disponible, la aplicación usa estos endpoints:

- `GET /api/tareas`
- `POST /api/tareas`
- `PUT /api/tareas/{id}`

Si la API no responde, el frontend cambia automáticamente a datos simulados almacenados en memoria. Esto permite revisar la interfaz, pero los cambios no se guardan al recargar la página.

## Otros comandos

```bash
# Comprobar reglas de estilo
npm run lint

# Generar la compilación de producción en dist/
npm run build

# Previsualizar la compilación de producción
npm run preview
```

## Tecnologías

- React 19
- TypeScript
- Vite
- ESLint
