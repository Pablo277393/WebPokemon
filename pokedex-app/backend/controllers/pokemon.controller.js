// controllers/pokemon.controller.js — Lógica de negocio para la Pokédex
const { pool } = require('../db');

/**
 * GET /api/pokemon
 * Retorna todos los Pokémon de la base de datos.
 */
const getAll = async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM pokemon ORDER BY number ASC');
        res.json(rows);
    } catch (error) {
        console.error('Error en getAll:', error.message);
        res.status(500).json({ error: 'Error al obtener los Pokémon.' });
    }
};

/**
 * GET /api/pokemon/search?name=pikachu
 * Filtra Pokémon por nombre (búsqueda parcial).
 */
const search = async (req, res) => {
    const { name } = req.query;

    if (!name || name.trim() === '') {
        return res.status(400).json({ error: 'El parámetro "name" es requerido.' });
    }

    try {
        const [rows] = await pool.query(
            'SELECT * FROM pokemon WHERE LOWER(name) LIKE ? ORDER BY number ASC',
            [`%${name.toLowerCase()}%`]
        );
        res.json(rows);
    } catch (error) {
        console.error('Error en search:', error.message);
        res.status(500).json({ error: 'Error al buscar Pokémon.' });
    }
};

/**
 * GET /api/pokemon/:id
 * Retorna un único Pokémon por su ID.
 */
const getById = async (req, res) => {
    const { id } = req.params;

    if (isNaN(id)) {
        return res.status(400).json({ error: 'El ID debe ser un número válido.' });
    }

    try {
        const [rows] = await pool.query('SELECT * FROM pokemon WHERE id = ?', [id]);

        if (rows.length === 0) {
            return res.status(404).json({ error: `Pokémon con ID ${id} no encontrado.` });
        }

        res.json(rows[0]);
    } catch (error) {
        console.error('Error en getById:', error.message);
        res.status(500).json({ error: 'Error al obtener el Pokémon.' });
    }
};

/**
 * POST /api/pokemon
 * Inserta un nuevo Pokémon en la base de datos.
 * Body esperado: { name, number, type }
 */
const create = async (req, res) => {
    const { name, number, type } = req.body;

    // Validación de campos obligatorios
    if (!name || !number || !type) {
        return res.status(400).json({
            error: 'Los campos "name", "number" y "type" son obligatorios.',
        });
    }

    if (isNaN(number) || number <= 0) {
        return res.status(400).json({ error: 'El número debe ser un entero positivo.' });
    }

    try {
        // Ejemplo de INSERT con parámetros seguros (evita SQL injection)
        const [result] = await pool.query(
            'INSERT INTO pokemon (name, number, type) VALUES (?, ?, ?)',
            [name.trim().toLowerCase(), parseInt(number, 10), type.trim()]
        );

        res.status(201).json({
            message: 'Pokémon creado correctamente.',
            id: result.insertId,
        });
    } catch (error) {
        console.error('Error en create:', error.message);

        // Error de duplicado (número o nombre único)
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ error: 'Ya existe un Pokémon con ese número o nombre.' });
        }

        res.status(500).json({ error: 'Error al insertar el Pokémon.' });
    }
};

/**
 * PUT /api/pokemon/:id
 * Actualiza un Pokémon existente por su ID.
 * Body esperado: { name, number, type }
 */
const update = async (req, res) => {
    const { id } = req.params;
    const { name, number, type } = req.body;

    if (isNaN(id)) {
        return res.status(400).json({ error: 'El ID debe ser un número válido.' });
    }

    if (!name || !number || !type) {
        return res.status(400).json({
            error: 'Los campos "name", "number" y "type" son obligatorios.',
        });
    }

    try {
        // Ejemplo de UPDATE con parámetros seguros
        const [result] = await pool.query(
            'UPDATE pokemon SET name = ?, number = ?, type = ? WHERE id = ?',
            [name.trim().toLowerCase(), parseInt(number, 10), type.trim(), id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: `Pokémon con ID ${id} no encontrado.` });
        }

        res.json({ message: 'Pokémon actualizado correctamente.' });
    } catch (error) {
        console.error('Error en update:', error.message);
        res.status(500).json({ error: 'Error al actualizar el Pokémon.' });
    }
};

module.exports = { getAll, getById, search, create, update };
