// src/components/PokemonForm.jsx — Formulario para crear y editar Pokémon
import { useState, useEffect } from 'react';
import { createPokemon, updatePokemon } from '../services/api';
import './PokemonForm.css';

const EMPTY_FORM = { name: '', number: '', type: '' };

const PokemonForm = ({ pokemon, onSuccess, onClose }) => {
    const isEditing = !!pokemon;
    const [form, setForm] = useState(EMPTY_FORM);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Si recibimos un pokemon para editar, rellenamos el form
    useEffect(() => {
        if (pokemon) {
            setForm({ name: pokemon.name, number: pokemon.number, type: pokemon.type });
        } else {
            setForm(EMPTY_FORM);
        }
        setError('');
    }, [pokemon]);

    const handleChange = (e) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        // Validaciones básicas
        if (!form.name.trim() || !form.number || !form.type.trim()) {
            setError('Todos los campos son obligatorios.');
            return;
        }
        if (isNaN(form.number) || form.number <= 0) {
            setError('El número debe ser un entero positivo.');
            return;
        }

        setLoading(true);
        try {
            if (isEditing) {
                await updatePokemon(pokemon.id, form);
            } else {
                await createPokemon(form);
            }
            onSuccess();  // Notifica al padre para recargar la lista
        } catch (err) {
            setError(err.response?.data?.error || 'Error al guardar el Pokémon.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div className="modal-box" onClick={(e) => e.stopPropagation()}>
                <button className="modal-close" onClick={onClose}>✕</button>
                <h2 className="modal-title">
                    {isEditing ? `✏️ Editar: ${pokemon.name}` : '➕ Nuevo Pokémon'}
                </h2>

                <form onSubmit={handleSubmit} className="pokemon-form">
                    <label>
                        Nombre
                        <input
                            name="name"
                            type="text"
                            placeholder="ej: pikachu"
                            value={form.name}
                            onChange={handleChange}
                            autoComplete="off"
                        />
                    </label>

                    <label>
                        Número Nacional
                        <input
                            name="number"
                            type="number"
                            placeholder="ej: 25"
                            value={form.number}
                            onChange={handleChange}
                            min="1"
                        />
                    </label>

                    <label>
                        Tipo(s)
                        <input
                            name="type"
                            type="text"
                            placeholder="ej: electric o water/flying"
                            value={form.type}
                            onChange={handleChange}
                        />
                        <span className="field-hint">Separa múltiples tipos con /</span>
                    </label>

                    {error && <p className="form-error">⚠️ {error}</p>}

                    <div className="form-actions">
                        <button type="button" className="btn-cancel" onClick={onClose}>
                            Cancelar
                        </button>
                        <button type="submit" className="btn-submit" disabled={loading}>
                            {loading ? 'Guardando...' : isEditing ? 'Actualizar' : 'Crear'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default PokemonForm;
