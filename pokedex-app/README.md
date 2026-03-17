# 🎮 Pokédex App — Full-Stack

Aplicación web completa tipo Pokédex con **React + Node.js/Express + MariaDB**.

## Estructura del proyecto

```
pokedex-app/
├── backend/
│   ├── controllers/pokemon.controller.js
│   ├── routes/pokemon.routes.js
│   ├── db.js          ← Pool de conexiones MariaDB
│   ├── server.js      ← Servidor Express
│   ├── .env           ← Variables de entorno
│   └── package.json
├── frontend/
│   └── src/
│       ├── components/
│       │   ├── PokemonCard.jsx / .css
│       │   ├── PokemonForm.jsx / .css
│       │   ├── PokemonList.jsx / .css
│       │   └── SearchBar.jsx  / .css
│       ├── pages/
│       │   └── HomePage.jsx / .css
│       ├── services/
│       │   ├── api.js       ← Llamadas al backend
│       │   └── pokeapi.js   ← Imágenes desde PokeAPI
│       ├── App.jsx
│       ├── main.jsx
│       └── index.css
└── database/
    └── init.sql       ← Esquema + datos de ejemplo
```

---

## 1️⃣ Base de datos — MariaDB

### Crear la tabla (primera vez)

```bash
# Conectar al contenedor Docker
docker exec -i mariadb mariadb -u root -proot pokedex_2026 < database/init.sql
```

Esto crea la tabla `pokemon` y carga 10 Pokémon de ejemplo.

---

## 2️⃣ Backend

```bash
cd backend
npm install          # Solo la primera vez
npm run dev          # Arranca con nodemon en http://localhost:3001
```

### Endpoints disponibles

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/pokemon` | Todos los Pokémon |
| GET | `/api/pokemon/search?name=pika` | Filtrar por nombre |
| GET | `/api/pokemon/:id` | Pokémon por ID |
| POST | `/api/pokemon` | Crear Pokémon |
| PUT | `/api/pokemon/:id` | Actualizar Pokémon |

### Ejemplo de curl

```bash
# Listar todos
curl http://localhost:3001/api/pokemon

# Buscar
curl "http://localhost:3001/api/pokemon/search?name=char"

# Crear
curl -X POST http://localhost:3001/api/pokemon \
  -H "Content-Type: application/json" \
  -d '{"name":"charizard","number":6,"type":"fire/flying"}'

# Actualizar
curl -X PUT http://localhost:3001/api/pokemon/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"bulbasaur","number":1,"type":"grass/poison"}'
```

---

## 3️⃣ Frontend

```bash
cd frontend
npm install          # Solo la primera vez
npm run dev          # Abre http://localhost:5173
```

---

## 🖼️ Imágenes

Las imágenes se obtienen automáticamente desde los sprites oficiales de PokeAPI:

```
https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/{name}.png
```

---

## ⚙️ Variables de entorno (backend/.env)

```env
DB_HOST=localhost
DB_PORT=3309
DB_USER=root
DB_PASSWORD=root
DB_NAME=pokedex_2026
PORT=3001
```
