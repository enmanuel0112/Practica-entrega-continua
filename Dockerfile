# Imagen oficial de Node.js 24 LTS en Alpine Linux
FROM node:24-alpine

# Carpeta de trabajo dentro del contenedor
WORKDIR /app

# Variables de entorno de producción
ENV NODE_ENV=production
ENV PORT=3000

# Copiamos primero los archivos de npm para aprovechar la caché de Docker
COPY --chown=node:node package*.json ./

# Instala únicamente dependencias de producción.
# Este proyecto no posee dependencias externas, pero npm ci valida el lockfile.
RUN npm ci --omit=dev

# Copiamos el código fuente
COPY --chown=node:node src ./src

# Ejecutamos como usuario sin privilegios
USER node

# Puerto utilizado por la aplicación
EXPOSE 3000

# Comando que inicia el servidor
CMD ["node", "src/server.js"]
