// src/pages/HomePage.jsx — Página principal de la Pokédex
import { useState, useEffect, useCallback } from 'react';
import { getAllPokemon, searchPokemon } from '../services/api';
import PokemonList from '../components/PokemonList';
import SearchBar from '../components/SearchBar';
import PokemonForm from '../components/PokemonForm';
import './HomePage.css';

const HomePage = () => {
    const [pokemon, setPokemon] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [searchQuery, setSearchQuery] = useState('');

    // null = modal cerrado, {} = nuevo, {id,...} = editar
    const [editTarget, setEditTarget] = useState(null);

    // Cargar o filtrar según el query
    const fetchPokemon = useCallback(async (query = '') => {
        setLoading(true);
        setError('');
        try {
            const { data } = query.trim()
                ? await searchPokemon(query)
                : await getAllPokemon();
            setPokemon(data);
        } catch (err) {
            setError('No se pudo conectar con el servidor. ¿Está el backend corriendo?');
        } finally {
            setLoading(false);
        }
    }, []);

    // Carga inicial
    useEffect(() => {
        fetchPokemon();
    }, [fetchPokemon]);

    // Búsqueda reactiva
    const handleSearch = (value) => {
        setSearchQuery(value);
        fetchPokemon(value);
    };

    // Cerrar modal y recargar lista
    const handleFormSuccess = () => {
        setEditTarget(null);
        fetchPokemon(searchQuery);
    };

    return (
        <div className="home-page">
            {/* Header */}
            <header className="home-header">
                <div className="header-inner">
                    <div className="header-brand">
                        <img
                            src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png"
                            alt="Pokébola"
                            className="header-pokeball"
                        />
                        <h1>Pokédex</h1>
                    </div>
                    <div className="header-controls">
                        <SearchBar onSearch={handleSearch} />
                        <button
                            id="add-pokemon-btn"
                            className="btn-add"
                            onClick={() => setEditTarget({})}
                        >
                            + Nuevo
                        </button>
                    </div>
                </div>
            </header>

            {/* Contador */}
            {!loading && !error && (
                <p className="results-count">
                    {pokemon.length > 0
                        ? `${pokemon.length} Pokémon encontrados`
                        : ''}
                </p>
            )}

            {/* Lista */}
            <main className="home-main">
                <PokemonList
                    pokemon={pokemon}
                    loading={loading}
                    error={error}
                    onEdit={setEditTarget}
                />
            </main>

            {/* Modal crear/editar */}
            {editTarget !== null && (
                <PokemonForm
                    pokemon={Object.keys(editTarget).length > 0 ? editTarget : null}
                    onSuccess={handleFormSuccess}
                    onClose={() => setEditTarget(null)}
                />
            )}
        </div>
    );
};

export default HomePage;
