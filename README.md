# Mini Twitter — Node.js + MongoDB

Clon mínimo de Twitter con **Node.js + Express** y **MongoDB** (Mongoose 4): publicar tweets de máximo 140 caracteres, timeline con los últimos 50 y borrado de los tweets propios.

## Stack

- **Node.js** + **Express 4.13**
- **MongoDB 3.0** + **Mongoose 4.1**
- **Bootstrap 3.3** + **jQuery 1.11** (CDN)
- **Docker** (opcional, para correrlo hoy)

## Estructura

```
├── models/
│   └── tweet.js         # Esquema de Mongoose (autor, texto, fecha)
├── routes/
│   └── tweets.js        # API REST de tweets (/api/tweets)
├── public/
│   ├── index.html       # Caja de texto + timeline
│   ├── js/app.js        # Cliente (nombre guardado en localStorage)
│   └── css/style.css
├── server.js            # Servidor Express + conexión a Mongo
└── package.json
```

## Configuración

```bash
cp .env.example .env
```

> Sin Docker usa `MONGO_URL=mongodb://localhost/minitwitter`.

## Correr con Docker

```bash
docker compose up -d --build

# Datos de ejemplo (opcional)
docker compose exec app node seed.js
```

| Servicio | URL                     |
|----------|-------------------------|
| App      | http://localhost:8112/  |
| MongoDB  | localhost:27018         |

## API

| Método | Ruta            | Descripción            |
|--------|-----------------|------------------------|
| GET    | /api/tweets     | Timeline (últimos 50)  |
| POST   | /api/tweets     | Publica un tweet       |
| DELETE | /api/tweets/:id | Elimina un tweet       |
