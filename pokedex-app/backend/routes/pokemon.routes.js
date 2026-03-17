// routes/pokemon.routes.js — Definición de rutas REST para la Pokédex
const express = require('express');
const router = express.Router();
const {
    getAll,
    getById,
    search,
    create,
    update,
} = require('../controllers/pokemon.controller');

/**
 * IMPORTANTE: La ruta /search debe definirse ANTES de /:id
 * para que Express no interprete "search" como un ID.
 */

// GET /api/pokemon/search?name=pikachu — Buscar por nombre
router.get('/search', search);

// GET /api/pokemon — Obtener todos
router.get('/', getAll);

// GET /api/pokemon/:id — Obtener por ID
router.get('/:id', getById);

// POST /api/pokemon — Crear nuevo Pokémon
router.post('/', create);

// PUT /api/pokemon/:id — Actualizar Pokémon existente
router.put('/:id', update);

module.exports = router;
