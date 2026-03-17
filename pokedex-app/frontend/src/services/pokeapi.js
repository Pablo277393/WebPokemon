// src/services/pokeapi.js — Obtener datos de imagen desde PokeAPI
const POKEAPI_BASE = 'https://pokeapi.co/api/v2/pokemon';

/**
 * Retorna la URL de la imagen oficial del Pokémon desde PokeAPI.
 * Utiliza el número nacional como identificador.
 *
 * @param {number|string} number - Número nacional del Pokémon (ej: 25)
 * @returns {string} URL de la imagen
 */
export const getPokemonImageUrl = (number) => {
    // Sprite frontal de alta calidad (Official Artwork)
    // El repositorio de sprites usa el ID nacional como nombre de archivo
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${number}.png`;
};

/**
 * Llama a PokeAPI para obtener el número nacional si no lo tenemos.
 * @param {string} name
 * @returns {Promise<number|null>}
 */
export const fetchPokemonNumber = async (name) => {
    try {
        const res = await fetch(`${POKEAPI_BASE}/${name.toLowerCase()}`);
        if (!res.ok) return null;
        const data = await res.json();
        return data.id;
    } catch {
        return null;
    }
};
