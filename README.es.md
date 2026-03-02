# Node.js Boilerplate con Fastify, TypeScript y Prisma

[📖 English](README.md)

Este es un boilerplate moderno de Node.js configurado con **Fastify**, **TypeScript**, **Prisma ORM** y **PostgreSQL**. Proporciona una base sólida para construir aplicaciones backend escalables y bien estructuradas.

## 🚀 Stack Tecnológico

- **Fastify** (v5.7.4) - Framework web rápido y eficiente
- **TypeScript** - Tipado estático para mayor seguridad
- **Prisma** (v7.4.2) - ORM moderno para PostgreSQL
- **PostgreSQL** (v15) - Base de datos relacional
- **Docker & Docker Compose** - Containerización
- **Swagger/OpenAPI** - Documentación automática de API

## 📋 Requisitos Previos

### Opción 1: Desarrollo Local
- Node.js >= 20.x
- npm >= 10.x
- PostgreSQL >= 15.x

### Opción 2: Con Docker
- Docker
- Docker Compose

## 🔧 Instalación

### Opción 1: Desarrollo Local

#### 1. Clonar el repositorio
```bash
git clone <tu-repo>
cd node-boilerplate
```

#### 2. Instalar dependencias
```bash
npm install
```

#### 3. Configurar variables de entorno
Crea un archivo `.env` en la raíz del proyecto:
```env
DATABASE_URL="postgresql://usuario:contraseña@localhost:5432/appdb?schema=public"
PORT=3000
NODE_ENV=development
```

**Ejemplo para desarrollo local con PostgreSQL predeterminada:**
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/appdb?schema=public"
PORT=3000
NODE_ENV=development
```

#### 4. Configurar la base de datos
```bash
# Generar cliente de Prisma
npm run prisma:generate

# Ejecutar migraciones
npm run prisma:migrate
```

#### 5. Iniciar el servidor
```bash
# Modo desarrollo (watch)
npm run dev

# El servidor estará disponible en http://localhost:3000
```

### Opción 2: Con Docker Compose

#### 1. Clonar el repositorio
```bash
git clone <tu-repo>
cd node-boilerplate
```

#### 2. Levantar los contenedores
```bash
docker-compose up -d
```

Esto levantará:
- **API** en `http://localhost:3000`
- **PostgreSQL** en `localhost:5432`

#### 3. Verificar que está funcionando
```bash
docker-compose ps

# Ver logs de la API
docker-compose logs -f api

# Ver logs de la BD
docker-compose logs -f db
```

#### 4. Detener los contenedores
```bash
docker-compose down

# Con volumen de datos
docker-compose down -v  # Elimina la BD
```

## 📁 Estructura del Proyecto

```
node-boilerplate/
├── src/
│   ├── app.ts                 # Configuración principal de Fastify
│   ├── server.ts              # Punto de entrada del servidor
│   ├── config/
│   │   └── env.ts            # Configuración de variables de entorno
│   ├── hooks/
│   │   └── error-handler.ts  # Manejo global de errores
│   ├── modules/
│   │   └── user/             # Módulo de usuarios
│   │       ├── user.controller.ts
│   │       ├── user.routes.ts
│   │       ├── user.service.ts
│   │       ├── user.repository.ts
│   │       ├── user.schema.ts
│   │       └── user.types.ts
│   ├── plugins/
│   │   ├── prisma.ts         # Plugin de Prisma
│   │   └── swagger.ts        # Configuración de Swagger/OpenAPI
│   ├── types/
│   │   └── fastify.d.ts      # Tipos extendidos de Fastify
│   └── utils/
│       └── errors.ts         # Utilidades de errores
├── prisma/
│   ├── schema.prisma         # Esquema de la BD
│   └── migrations/           # Historial de migraciones
├── docker-compose.yml        # Orquestación de contenedores
├── Dockerfile               # Construcción de imagen Docker
├── package.json            # Dependencias y scripts
├── tsconfig.json           # Configuración de TypeScript
└── .env                    # Variables de entorno (no commitear)
```

## 📝 Scripts Disponibles

```bash
# Desarrollo
npm run dev              # Inicia el servidor en modo watch

# Build
npm run build            # Compila TypeScript a JavaScript

# Producción
npm start               # Ejecuta la aplicación compilada

# Prisma
npm run prisma:generate # Genera el cliente de Prisma
npm run prisma:migrate  # Ejecuta migraciones en desarrollo
npm run prisma:deploy   # Ejecuta migraciones en producción
```

## 🗄️ Base de Datos

### Esquema Actual

El proyecto viene con un modelo `User` básico:

```prisma
model User {
  id    String @id @default(uuid())
  email String @unique
  name  String
}
```

### Agregar Nuevas Migraciones

Después de modificar `prisma/schema.prisma`:

```bash
npm run prisma:migrate
```

Esto:
1. Detecta cambios en el schema
2. Crea una nueva migración
3. Aplica los cambios a la BD

### Acceder a Prisma Studio

Interfaz visual para gestionar datos:

```bash
npx prisma studio
```

Se abrirá en `http://localhost:5555`

## 🌐 API Endpoints

### Usuarios

- `GET /users` - Listar todos los usuarios
- `GET /users/:id` - Obtener un usuario
- `POST /users` - Crear un usuario
- `PUT /users/:id` - Actualizar un usuario
- `DELETE /users/:id` - Eliminar un usuario

### Documentación Swagger

La documentación interactiva está disponible en:

```
http://localhost:3000/documentation
```

## 🚢 Deployment

### Build para Producción

```bash
npm run build
npm start
```

### Con Docker

```bash
# Build manual
docker build -t node-boilerplate .

# Ejecutar
docker run -p 3000:3000 \
  -e DATABASE_URL="postgresql://user:pass@host:5432/db?schema=public" \
  node-boilerplate

# O con Docker Compose
docker-compose -f docker-compose.yml up -d
```

### Variables de Entorno en Producción

Asegúrate de configurar:
- `DATABASE_URL` - Conexión a PostgreSQL
- `PORT` - Puerto (default: 3000)
- `NODE_ENV` - `production`

## 🔌 Extensión del Proyecto

### Agregar un Nuevo Módulo

1. Crear carpeta en `src/modules/<nombre-modulo>/`
2. Crear archivos:
   - `<nombre>.types.ts` - Tipos/Interfaces
   - `<nombre>.schema.ts` - Esquemas de validación (TypeBox)
   - `<nombre>.repository.ts` - Acceso a BD (Prisma)
   - `<nombre>.service.ts` - Lógica de negocio
   - `<nombre>.controller.ts` - Handlers HTTP
   - `<nombre>.routes.ts` - Definición de rutas

3. Registrar en `src/app.ts`:
```typescript
await app.register(miModuloRoutes, { prefix: "/mi-ruta" })
```

## 🐛 Troubleshooting

### Error de conexión a PostgreSQL
```bash
# Verificar que PostgreSQL está corriendo
# Si usa Docker:
docker-compose ps

# Si es local, reiniciar PostgreSQL y verificar DATABASE_URL
```

### Error de migración
```bash
# Resetear la BD (⚠️ Elimina datos)
npx prisma migrate reset

# O sincronizar el schema
npx prisma db push
```

### Puerto 3000 en uso
Cambiar en `.env`:
```env
PORT=3001
```

## 📚 Recursos

- [Fastify Docs](https://www.fastify.io/)
- [Prisma Docs](https://www.prisma.io/docs/)
- [TypeBox Docs](https://github.com/sinclairzx81/typebox)
- [PostgreSQL Docs](https://www.postgresql.org/docs/)

## 📄 Licencia

ISC

---

**¿Necesitas ayuda?** Consulta la documentación oficial de los proyectos o abre un issue en el repositorio.
