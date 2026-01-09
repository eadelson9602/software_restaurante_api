# Changelog

Todos los cambios notables en este proyecto serán documentados en este archivo.

El formato está basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.0.0/),
y este proyecto adhiere a [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Agregado
- **Endpoint GET /auth/users**: Endpoint para obtener lista de usuarios
  - GetUsersUseCase: Caso de uso para obtener todos los usuarios
  - UserResponseDto: DTO para respuesta de usuarios con documentación Swagger
  - Protegido con JwtAuthGuard (requiere autenticación)
  - Retorna lista de usuarios ordenada por fecha de creación

## [1.0.0] - 2024-12-XX

### 🎉 Inicial

#### Agregado
- **Arquitectura Hexagonal**: Implementación completa de arquitectura hexagonal (Ports & Adapters)
  - Capa Domain: Entidades de negocio y interfaces de repositorios
  - Capa Application: Casos de uso y DTOs
  - Capa Infrastructure: Implementaciones de repositorios, controllers, y configuración

- **Módulos del Sistema**:
  - **Autenticación**: Registro y login con JWT
  - **Usuarios**: Gestión de usuarios con roles (Admin, Mesero, Cocinero, Cajero, Cliente)
  - **Menús**: CRUD completo de items del menú con categorías
  - **Reservas**: Gestión de reservas con estados
  - **Pedidos**: Creación de pedidos con múltiples items
  - **Facturación**: Generación de facturas con métodos de pago
  - **Reportes**: Reportes de ventas, pedidos, facturas y reservas

- **Base de Datos**:
  - Configuración de TypeORM con PostgreSQL
  - Entidades: User, Menu, Reserva, Pedido, PedidoItem, Factura
  - Migraciones y scripts de inicialización

- **Autenticación y Seguridad**:
  - JWT (JSON Web Tokens) con Passport.js
  - Guards para protección de rutas
  - Bcrypt para hash de contraseñas
  - ValidationPipe global con whitelist y transform

- **Documentación API**:
  - Swagger/OpenAPI integrado
  - Documentación completa de todos los endpoints
  - Ejemplos de requests y responses
  - Autenticación Bearer JWT documentada

- **Docker**:
  - Dockerfile multi-stage para producción
  - docker-compose.yml para desarrollo y producción
  - docker-compose.dev.yml para desarrollo local
  - Scripts de inicio (PowerShell y Bash)

- **Configuración**:
  - Variables de entorno con .env.example
  - Configuración de CORS
  - Configuración de puerto y entorno

#### Cambiado
- **CORS**: Actualizado para incluir puerto 5173 (Vite dev server)
  - Agregado `http://localhost:5173` a los orígenes permitidos
  - Mantiene compatibilidad con puertos 3000 y 3001

- **Formato de Código**: Mejoras en formato y consistencia
  - Uso de comillas dobles consistentes
  - Mejor formato de configuración de Swagger

#### Documentación
- README.md con instrucciones de instalación y uso
- DOCKER.md con guía de Docker
- .env.example con todas las variables necesarias

---

## [0.1.0] - 2024-12-XX

### 🚀 MVP Inicial

#### Agregado
- Estructura base del proyecto NestJS
- Configuración inicial de TypeScript
- Configuración de ESLint y Prettier
- Estructura de carpetas siguiendo arquitectura hexagonal

---

[Unreleased]: https://github.com/tu-usuario/software_restaurante_api/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/tu-usuario/software_restaurante_api/releases/tag/v1.0.0
[0.1.0]: https://github.com/tu-usuario/software_restaurante_api/releases/tag/v0.1.0
