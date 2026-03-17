// src/components/SearchBar.jsx — Barra de búsqueda con debounce
import { useState } from 'react';
import './SearchBar.css';

/**
 * Barra de búsqueda que notifica al padre con onSearch(value).
 */
const SearchBar = ({ onSearch }) => {
    const [value, setValue] = useState('');

    const handleChange = (e) => {
        const v = e.target.value;
        setValue(v);
        onSearch(v);
    };

    const handleClear = () => {
        setValue('');
        onSearch('');
    };

    return (
        <div className="search-bar">
            <span className="search-icon">🔍</span>
            <input
                id="pokemon-search"
                type="text"
                placeholder="Buscar Pokémon por nombre..."
                value={value}
                onChange={handleChange}
                autoComplete="off"
            />
            {value && (
                <button className="clear-btn" onClick={handleClear} aria-label="Limpiar búsqueda">
                    ✕
                </button>
            )}
        </div>
    );
};

export default SearchBar;
