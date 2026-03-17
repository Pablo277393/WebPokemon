// src/services/api.js — Llamadas al backend Express
import axios from 'axios';

const BASE_URL = 'http://127.0.0.1:3001/api';

const api = axios.create({
    baseURL: BASE_URL,
    headers: { 'Content-Type': 'application/json' },
});

/** Obtener todos los Pokémon */
export const getAllPokemon = () => api.get('/pokemon');

/** Buscar Pokémon por nombre */
export const searchPokemon = (name) => api.get(`/pokemon/search?name=${encodeURIComponent(name)}`);

/** Obtener un Pokémon por ID */
export const getPokemonById = (id) => api.get(`/pokemon/${id}`);

/** Crear un nuevo Pokémon */
export const createPokemon = (data) => api.post('/pokemon', data);

/** Actualizar un Pokémon existente */
export const updatePokemon = (id, data) => api.put(`/pokemon/${id}`, data);
