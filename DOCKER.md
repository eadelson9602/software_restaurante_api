# Guía de Docker para el Sistema de Restaurante

## 📦 Configuración de Docker

Este proyecto incluye configuración completa de Docker para facilitar el desarrollo y despliegue.

## 🚀 Inicio Rápido

### Desarrollo Local (Recomendado)

Para desarrollo, ejecuta solo la base de datos en Docker y el backend en tu máquina:

```bash
# Windows
.\scripts\docker-start.ps1

# Linux/Mac
chmod +x scripts/docker-start.sh
./scripts/docker-start.sh

# O manualmente
docker-compose -f docker-compose.dev.yml up -d
```

Luego ejecuta el backend localmente:
```bash
yarn start:dev
```

### Producción (Todo en Docker)

Para ejecutar todo en contenedores:

```bash
docker-compose up -d
```

## 📋 Servicios

### PostgreSQL

- **Imagen**: `postgres:16-alpine`
- **Puerto**: `5432`
- **Usuario**: `postgres`
- **Contraseña**: `postgres`
- **Base de datos**: `restaurante_db`
- **Volumen**: `postgres_data` (persistencia de datos)

### API (Solo en modo producción)

- **Puerto**: `3000`
- **Depende de**: PostgreSQL
- **Variables de entorno**: Configuradas en `docker-compose.yml`

## 🔧 Comandos Útiles

### Gestión de Servicios

```bash
# Iniciar servicios
docker-compose up -d

# Detener servicios
docker-compose down

# Reiniciar servicios
docker-compose restart

# Ver estado
docker-compose ps

# Ver logs en tiempo real
docker-compose logs -f

# Ver logs de un servicio específico
docker-compose logs -f postgres
docker-compose logs -f api
```

### Base de Datos

```bash
# Acceder a PostgreSQL
docker exec -it restaurante_postgres psql -U postgres -d restaurante_db

# Ejecutar SQL desde archivo
docker exec -i restaurante_postgres psql -U postgres -d restaurante_db < script.sql

# Backup de la base de datos
docker exec restaurante_postgres pg_dump -U postgres restaurante_db > backup.sql

# Restaurar base de datos
docker exec -i restaurante_postgres psql -U postgres -d restaurante_db < backup.sql
```

### Limpieza

```bash
# Detener y eliminar contenedores
docker-compose down

# Detener y eliminar contenedores + volúmenes (⚠️ elimina datos)
docker-compose down -v

# Eliminar imágenes no usadas
docker image prune

# Limpieza completa (⚠️ elimina todo)
docker system prune -a --volumes
```

## 🔍 Troubleshooting

### Puerto 5432 ya en uso

Si tienes PostgreSQL corriendo localmente:

```bash
# Opción 1: Cambiar el puerto en docker-compose.yml
ports:
  - "5433:5432"  # Usa 5433 en tu máquina

# Opción 2: Detener PostgreSQL local
# Windows: net stop postgresql-x64-16
# Linux: sudo systemctl stop postgresql
```

### Contenedor no inicia

```bash
# Ver logs detallados
docker-compose logs postgres

# Verificar estado
docker-compose ps

# Reiniciar desde cero
docker-compose down -v
docker-compose up -d
```

### Base de datos no se crea

Verifica que el healthcheck esté funcionando:
```bash
docker exec restaurante_postgres pg_isready -U postgres
```

### Resetear base de datos

```bash
# Eliminar volumen y recrear
docker-compose down -v
docker-compose up -d
```

## 📝 Variables de Entorno

### Desarrollo (docker-compose.dev.yml)

Solo base de datos, las variables se toman de `.env` local.

### Producción (docker-compose.yml)

Variables configuradas en el archivo:

```yaml
environment:
  DB_HOST: postgres
  DB_PORT: 5432
  DB_USERNAME: postgres
  DB_PASSWORD: postgres
  DB_DATABASE: restaurante_db
  JWT_SECRET: your-secret-key-change-in-production
  JWT_EXPIRES_IN: 24h
  PORT: 3000
  NODE_ENV: production
```

## 🏗️ Estructura de Archivos Docker

```
software_restaurante_api/
├── Dockerfile                 # Imagen del backend
├── docker-compose.yml         # Producción (DB + API)
├── docker-compose.dev.yml     # Desarrollo (solo DB)
├── .dockerignore              # Archivos a ignorar
└── scripts/
    ├── init-db.sql           # Script de inicialización
    ├── docker-start.sh       # Script Linux/Mac
    └── docker-start.ps1      # Script Windows
```

## 🔐 Seguridad

⚠️ **Importante para producción:**

1. Cambiar contraseñas por defecto
2. Usar variables de entorno secretas
3. No exponer puertos innecesarios
4. Usar secrets de Docker para datos sensibles
5. Configurar firewall adecuadamente

## 📚 Recursos Adicionales

- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [PostgreSQL Docker Image](https://hub.docker.com/_/postgres)
- [Node.js Docker Best Practices](https://github.com/nodejs/docker-node/blob/main/docs/BestPractices.md)
