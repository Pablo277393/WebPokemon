// src/components/PokemonCard.jsx — Tarjeta visual de cada Pokémon
import { useState, useEffect } from 'react';
import { getPokemonImageUrl } from '../services/pokeapi';
import './PokemonCard.css';

// Colores por tipo de Pokémon
const TYPE_COLORS = {
    fire: '#FF6B35', water: '#4A90D9', grass: '#5DBB63', electric: '#F7CC45',
    psychic: '#FF6FAB', ice: '#74CEC0', dragon: '#7038F8', dark: '#5A5465',
    fairy: '#EE99AC', normal: '#A8A878', fighting: '#C03028', flying: '#A890F0',
    poison: '#A040A0', ground: '#E0C068', rock: '#B8A038', bug: '#A8B820',
    ghost: '#705898', steel: '#B8B8D0', default: '#68A090',
};

const getTypeColor = (type) => {
    const primary = type?.split('/')[0]?.trim().toLowerCase();
    return TYPE_COLORS[primary] || TYPE_COLORS.default;
};

const PokemonCard = ({ pokemon, onEdit }) => {
    const [imgError, setImgError] = useState(false);
    const imageUrl = getPokemonImageUrl(pokemon.number);

    // Tipos separados por "/"
    const types = pokemon.type?.split('/').map((t) => t.trim()) || [];

    return (
        <div className="pokemon-card" style={{ '--type-color': getTypeColor(pokemon.type) }}>
            {/* Número */}
            <span className="pokemon-number">#{String(pokemon.number).padStart(3, '0')}</span>

            {/* Imagen desde PokeAPI */}
            <div className="pokemon-img-wrapper">
                {!imgError ? (
                    <img
                        src={imageUrl}
                        alt={pokemon.name}
                        className="pokemon-img"
                        onError={() => setImgError(true)}
                    />
                ) : (
                    <div className="pokemon-img-placeholder">?</div>
                )}
            </div>

            {/* Nombre */}
            <h3 className="pokemon-name">{pokemon.name}</h3>

            {/* Tipos */}
            <div className="pokemon-types">
                {types.map((t) => (
                    <span
                        key={t}
                        className="type-badge"
                        style={{ background: getTypeColor(t) }}
                    >
                        {t}
                    </span>
                ))}
            </div>

            {/* Botón editar */}
            <button className="edit-btn" onClick={() => onEdit(pokemon)}>
                ✏️ Editar
            </button>
        </div>
    );
};

export default PokemonCard;
