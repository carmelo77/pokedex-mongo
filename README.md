<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

# Guía de Despliegue

## 🚀 Entorno de Desarrollo

1. **Clonar el repositorio**
   ```bash
   git clone <repo-url>
   cd pokedex
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Instalar Nest CLI (si no lo tienes)**
   ```bash
   npm i -g @nestjs/cli
   ```

4. **Configurar variables de entorno**
   ```bash
   cp .env.example .env
   # Editar el archivo .env según sea necesario
   ```

5. **Iniciar servicios con Docker (Desarrollo)**
   ```bash
   # Iniciar MongoDB
   docker-compose up -d db
   
   # O iniciar todos los servicios
   docker-compose up -d
   ```

6. **Ejecutar la aplicación**
   ```bash
   npm run start:dev
   ```

7. **Poblar la base de datos (Opcional)**
   ```bash
   curl -X POST http://localhost:3000/api/v2/seed
   ```

## 🏗️ Producción con Docker Compose

1. **Configurar entorno de producción**
   ```bash
   cp .env.example .env.prod
   # Editar .env.prod con los valores de producción
   ```

2. **Construir y desplegar**
   ```bash
   # Detener contenedores existentes
   docker-compose -f docker-compose.prod.yaml down
   
   # Construir y ejecutar en producción
   docker-compose -f docker-compose.prod.yaml up --build -d
   ```

3. **Ver logs**
   ```bash
   docker-compose -f docker-compose.prod.yaml logs -f
   ```

## 🛠️ Comandos útiles

```bash
# Detener todos los contenedores
docker-compose down

# Limpiar recursos no utilizados
docker system prune

# Acceder a MongoDB
docker exec -it mongo-poke mongosh nest-pokemon
