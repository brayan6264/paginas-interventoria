# Portal de aplicaciones

Página de acceso a las aplicaciones de la interventoría. Hecha con React, TypeScript y Vite. No tiene backend ni inicio de sesión: solo enlaza a cada aplicación.

## Agregar o editar una aplicación

Todo vive en `src/data/apps.ts`: nombre, descripción, URL, categoría, logos y palabras clave de búsqueda. Los logos van en `public/logos`.

## Comandos

```bash
npm install
npm run dev      # desarrollo en http://localhost:5173
npm test         # pruebas de la búsqueda
npm run build    # genera dist/
```

## Despliegue en Vercel

1. Sube la carpeta a un repositorio de GitHub.
2. En Vercel: Add New > Project, elige el repositorio. Vercel detecta Vite y usa `vercel.json`; no hay variables de entorno que configurar.
3. Deploy. Cada cambio en `main` se publica solo.

Sin GitHub: `npx vercel` desde esta carpeta, y `npx vercel --prod` para publicar.

Las contraseñas de las aplicaciones no se guardan en este proyecto.
