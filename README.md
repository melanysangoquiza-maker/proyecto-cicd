# Proyecto CI/CD - Node.js + Express + MongoDB + Render

Aplicación web con formulario simple, pipeline de integración y despliegue continuo (GitHub Actions) y despliegue en Render, conectada a MongoDB Atlas.

## 1. Requisitos previos

- Node.js 18+ instalado
- Cuenta gratuita en [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) (sin tarjeta)
- Cuenta gratuita en [Render](https://render.com) (login con GitHub, sin tarjeta)
- Cuenta de GitHub
- Visual Studio Code

## 2. Configuración local (Visual Studio Code)

1. Abre esta carpeta en VS Code.
2. Instala dependencias:
   ```bash
   npm install
   ```
3. Copia `.env.example` a `.env` y coloca tu connection string real de MongoDB Atlas:
   ```bash
   cp .env.example .env
   ```
4. Corre el servidor en modo desarrollo:
   ```bash
   npm run dev
   ```
5. Abre `http://localhost:3000` en el navegador. Deberías ver el formulario.

## 3. Migraciones (migrate-mongo)

Cuando agregues un campo nuevo al formulario, créalo primero como migración:

```bash
npx migrate-mongo create nombre-de-la-migracion
```

Esto genera un archivo en `migrations/` con funciones `up` y `down`. Edítalo y luego aplícalo:

```bash
npm run migrate-up      # aplica migraciones pendientes
npm run migrate-status  # ver el estado
npm run migrate-down    # revertir la última
```

Ya incluí una migración de ejemplo en `migrations/20260716000000-add-acepta-terminos-field.js`.

## 4. Pruebas automatizadas

```bash
npm test
```

Las pruebas usan `mongodb-memory-server`, por lo que **no necesitan** tu Mongo real ni el `.env` para correr. Así se pueden ejecutar de forma aislada en GitHub Actions.

## 5. Subir el proyecto a GitHub

```bash
git init
git add .
git commit -m "Proyecto inicial"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/proyecto-cicd.git
git push -u origin main
```

## 6. Configurar Render

1. En Render: **New > Web Service** → conecta tu repositorio de GitHub.
2. Build command: `npm install`
3. Start command: `node app.js`
4. En **Environment**, agrega la variable `MONGODB_URI` con tu connection string real de Atlas (nunca la subas al repo).
5. En **Settings > Deploy Hook**, copia la URL del webhook (la necesitas para el paso 7).
6. **Importante**: desactiva el "Auto-Deploy" nativo de Render basado en push directo, porque el deploy lo vamos a disparar nosotros desde GitHub Actions solo si las pruebas pasan (Settings > Auto-Deploy > No).

## 7. Configurar GitHub Secrets

En tu repositorio de GitHub: **Settings > Secrets and variables > Actions > New repository secret**

- `RENDER_DEPLOY_HOOK`: la URL del deploy hook que copiaste en el paso anterior.

## 8. Flujo completo (lo que revisa el pipeline)

1. Haces un cambio local (ej. modificas el formulario o agregas un campo con su migración).
2. Push a una rama y Pull Request a `main`.
3. GitHub Actions corre las pruebas automáticas (`npm test`).
4. Si el PR se mergea a `main`, el job `test` corre de nuevo y, si pasa, el job `deploy` llama al Deploy Hook de Render.
5. Render reconstruye y publica la app. Verifica el resultado en tu URL pública de Render (`https://tu-app.onrender.com`).

## 9. Estructura del proyecto

```
app.js                  Servidor Express principal
routes/formRoutes.js    Endpoints del formulario (API)
models/FormEntry.js     Esquema de Mongoose
migrations/             Migraciones versionadas (migrate-mongo)
public/index.html       Formulario web
tests/form.test.js      Pruebas automatizadas (Jest + Supertest)
.github/workflows/      Pipeline de CI/CD
```
