# Práctica de Entrega Continua

Aplicación web **Hola Mundo** creada para demostrar un flujo básico de DevOps: desarrollo, creación de una imagen Docker, ejecución dentro de un contenedor y publicación en Docker Hub.

## Información académica

- **Asignatura:** Electiva II
- **Estudiante:** César Enmanuel Ogando Perdomo
- **Tecnologías:** Node.js y Docker

## Estructura

```text
Practica-entrega-continua/
├── src/
│   └── server.js
├── .dockerignore
├── .gitignore
├── Dockerfile
├── package.json
├── package-lock.json
├── README.md
└── ENTREGA.md
```

## Endpoints

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/` | Muestra la página web Hola Mundo |
| GET | `/health` | Devuelve el estado de la aplicación |

## Requisitos

- Node.js 22 o superior
- npm
- Docker Desktop

## Ejecutar localmente

```powershell
npm install
npm start
```

Abrir en el navegador:

```text
http://localhost:3000
```

## Probar el endpoint de salud

```powershell
curl.exe http://localhost:3000/health
```

Respuesta esperada:

```json
{"status":"ok","application":"practica-entrega-continua"}
```

## Construir la imagen Docker

Reemplaza `<usuario-dockerhub>` por tu usuario real de Docker Hub:

```powershell
docker build -t <usuario-dockerhub>/practica-entrega-continua:latest -t <usuario-dockerhub>/practica-entrega-continua:v1.0.0 .
```

## Ejecutar el contenedor

```powershell
docker run --rm --name practica-entrega-continua -p 3000:3000 <usuario-dockerhub>/practica-entrega-continua:latest
```

## Publicar en Docker Hub

```powershell
docker login
docker push <usuario-dockerhub>/practica-entrega-continua:latest
docker push <usuario-dockerhub>/practica-entrega-continua:v1.0.0
```

## Descargar la imagen publicada

```powershell
docker pull <usuario-dockerhub>/practica-entrega-continua:latest
```

## URL de entrega

```text
https://hub.docker.com/r/<usuario-dockerhub>/practica-entrega-continua
```
