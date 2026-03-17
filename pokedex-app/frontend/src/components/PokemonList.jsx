// src/components/PokemonList.jsx — Grid de tarjetas de Pokémon
import PokemonCard from './PokemonCard';
import './PokemonList.css';

const PokemonList = ({ pokemon, loading, error, onEdit }) => {
    if (loading) {
        return (
            <div className="list-state">
                <div className="pokeball-loader" />
                <p>Cargando Pokémon...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="list-state error">
                <span>⚠️</span>
                <p>{error}</p>
            </div>
        );
    }

    if (pokemon.length === 0) {
        return (
            <div className="list-state">
                <span>🔍</span>
                <p>No se encontraron Pokémon.</p>
            </div>
        );
    }

    return (
        <div className="pokemon-grid">
            {pokemon.map((p) => (
                <PokemonCard key={p.id} pokemon={p} onEdit={onEdit} />
            ))}
        </div>
    );
};

export default PokemonList;
