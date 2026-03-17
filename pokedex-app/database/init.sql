-- ============================================================
-- init.sql — Esquema inicial de la base de datos pokedex_2026
-- Ejecutar en MariaDB una sola vez para crear la tabla.
-- ============================================================

-- Crear base de datos si no existe
CREATE DATABASE IF NOT EXISTS pokedex_2026
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE pokedex_2026;

-- Eliminar tabla si existe para asegurar el esquema correcto
DROP TABLE IF EXISTS pokemon;

-- Crear tabla pokémon
CREATE TABLE IF NOT EXISTS pokemon (
  id      INT UNSIGNED    AUTO_INCREMENT PRIMARY KEY,
  name    VARCHAR(100)    NOT NULL UNIQUE,
  number  INT UNSIGNED    NOT NULL UNIQUE,
  type    VARCHAR(50)     NOT NULL,
  created_at TIMESTAMP   DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP   DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ─── Datos de ejemplo ────────────────────────────────────────
INSERT IGNORE INTO pokemon (name, number, type) VALUES
  ('bulbasaur',  1,   'grass/poison'),
  ('charmander', 4,   'fire'),
  ('squirtle',   7,   'water'),
  ('pikachu',    25,  'electric'),
  ('gengar',     94,  'ghost/poison'),
  ('eevee',      133, 'normal'),
  ('mewtwo',     150, 'psychic'),
  ('snorlax',    143, 'normal'),
  ('gyarados',   130, 'water/flying'),
  ('dragonite',  149, 'dragon/flying');

-- ─── Ejemplo de consulta ─────────────────────────────────────
-- SELECT * FROM pokemon WHERE LOWER(name) LIKE '%char%';

-- ─── Ejemplo de inserción ────────────────────────────────────
-- INSERT INTO pokemon (name, number, type) VALUES ('ditto', 132, 'normal');

-- ─── Ejemplo de actualización ────────────────────────────────
-- UPDATE pokemon SET type = 'fire/flying' WHERE name = 'charizard';
