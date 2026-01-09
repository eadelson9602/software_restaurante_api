-- Script de inicialización de la base de datos
-- Este script se ejecuta automáticamente cuando se crea el contenedor por primera vez

-- Crear extensiones si es necesario
-- CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Las tablas se crean automáticamente por TypeORM con synchronize: true
-- Este archivo puede usarse para datos iniciales o configuraciones adicionales

-- Ejemplo: Insertar datos iniciales (descomentar si es necesario)
-- INSERT INTO users (email, password, name, role, "isActive", "createdAt", "updatedAt")
-- VALUES 
--   ('admin@restaurante.com', '$2b$10$...', 'Administrador', 'admin', true, NOW(), NOW())
-- ON CONFLICT (email) DO NOTHING;
