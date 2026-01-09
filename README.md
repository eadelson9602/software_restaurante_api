# Sistema de Gestión de Restaurante - API

API REST para gestión de restaurante desarrollada con NestJS y Arquitectura Hexagonal.

## Módulos Implementados

- ✅ **Usuarios**: Autenticación y gestión de usuarios con roles
- ✅ **Menús**: Gestión de menús y platos
- ✅ **Reservas**: Gestión de reservas de mesas
- ✅ **Pedidos**: Gestión de pedidos
- ✅ **Facturación**: Generación de facturas
- ⏳ **Reportes**: (Pendiente de implementación completa)

## Requisitos

- Node.js 20+
- PostgreSQL 16+
- Yarn o npm

## Instalación

1. Instalar dependencias:
```bash
yarn install
# o
npm install
```

2. Configurar variables de entorno:
```bash
cp .env.example .env
```

3. Editar `.env` con tus credenciales de base de datos

## Base de Datos

### Opción 1: Docker Compose (Recomendado)

#### Modo Desarrollo (Solo Base de Datos)

Para desarrollo local, donde ejecutas el backend en tu máquina pero la base de datos en Docker:

```bash
# Windows (PowerShell)
.\scripts\docker-start.ps1

# Linux/Mac
chmod +x scripts/docker-start.sh
./scripts/docker-start.sh

# O manualmente:
docker-compose -f docker-compose.dev.yml up -d
```

#### Modo Producción (Base de Datos + API)

Para ejecutar todo en Docker:

```bash
docker-compose up -d
```

#### Comandos útiles

```bash
# Ver logs
docker-compose logs -f

# Ver logs solo de PostgreSQL
docker-compose logs -f postgres

# Detener servicios
docker-compose down

# Detener y eliminar volúmenes (⚠️ elimina datos)
docker-compose down -v

# Reiniciar servicios
docker-compose restart

# Ver estado de los servicios
docker-compose ps
```

### Opción 2: PostgreSQL Local

1. Instalar PostgreSQL 16+
2. Crear base de datos:
```sql
CREATE DATABASE restaurante_db;
```
3. Configurar variables de entorno en `.env`

## Ejecución

### Desarrollo
```bash
yarn start:dev
```

### Producción
```bash
yarn build
yarn start:prod
```

La API estará disponible en `http://localhost:3000`

## Documentación

Documentación interactiva completa disponible en Swagger:
**http://localhost:3000/docs**

### Características de Swagger

- ✅ Documentación completa de todos los endpoints
- ✅ Ejemplos de request y response para cada endpoint
- ✅ Autenticación JWT integrada (botón "Authorize")
- ✅ Validaciones y esquemas de datos
- ✅ Códigos de respuesta HTTP documentados
- ✅ Prueba de endpoints directamente desde el navegador
- ✅ Exportación de código para diferentes lenguajes

### Uso de Swagger

1. Abre `http://localhost:3000/docs` en tu navegador
2. Para probar endpoints protegidos:
   - Haz clic en el botón "Authorize" (🔓)
   - Ingresa tu token JWT obtenido del endpoint `/auth/login`
   - Haz clic en "Authorize"
3. Explora los endpoints por módulo usando los tags
4. Prueba los endpoints directamente desde la interfaz

## Arquitectura

El proyecto sigue **Arquitectura Hexagonal**:

- **Domain**: Entidades y contratos (interfaces)
- **Application**: Casos de uso y DTOs
- **Infrastructure**: Controllers, repositorios, base de datos

## Tecnologías

- **Framework**: NestJS
- **Lenguaje**: TypeScript
- **Base de datos**: PostgreSQL
- **ORM**: TypeORM
- **Validación**: class-validator
- **Autenticación**: JWT
- **Documentación**: Swagger/OpenAPI

## Roles de Usuario

- `admin`: Administrador del sistema
- `mesero`: Mesero
- `cocinero`: Cocinero
- `cajero`: Cajero
- `cliente`: Cliente

## Endpoints Principales

### Autenticación
- `POST /auth/register` - Registrar usuario
- `POST /auth/login` - Iniciar sesión

### Menús
- `GET /menus` - Listar items del menú
- `POST /menus` - Crear item de menú

### Reservas
- `POST /reservas` - Crear reserva

### Pedidos
- `POST /pedidos` - Crear pedido

### Facturación
- `POST /facturacion` - Crear factura

## Testing

```bash
# Tests unitarios
yarn test

# Tests E2E
yarn test:e2e

# Cobertura
yarn test:cov
```

## Licencia

Este proyecto está licenciado bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para más detalles.
