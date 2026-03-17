// server.js — Punto de entrada del servidor Express
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { testConnection } = require('./db');
const pokemonRoutes = require('./routes/pokemon.routes');

const app = express();
const PORT = process.env.PORT || 3001;

// ─── Middlewares ──────────────────────────────────────────────────────────────

// Permite peticiones CORS desde el frontend React (localhost:5173)
app.use(cors({
    origin: ['http://localhost:5173', 'http://127.0.0.1:5173', 'http://localhost:5174', 'http://127.0.0.1:5174'],
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type'],
}));

// Parseo de JSON en el body de las peticiones
app.use(express.json());

// ─── Rutas ────────────────────────────────────────────────────────────────────

// Montar el router de Pokémon bajo /api/pokemon
app.use('/api/pokemon', pokemonRoutes);

// Ruta raíz — health check
app.get('/', (req, res) => {
    res.json({ message: '🎮 Pokédex API corriendo correctamente.', status: 'OK' });
});

// Manejador de rutas no encontradas (404)
app.use((req, res) => {
    res.status(404).json({ error: 'Ruta no encontrada.' });
});

// Manejador de errores global
app.use((err, req, res, next) => {
    console.error('Error inesperado:', err.stack);
    res.status(500).json({ error: 'Error interno del servidor.' });
});

// ─── Inicio del servidor ──────────────────────────────────────────────────────
const startServer = async () => {
    await testConnection(); // Verifica la DB antes de arrancar
    app.listen(PORT, () => {
        console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    });
};

startServer();
