// db.js — Pool de conexiones a MariaDB usando mysql2
const mysql = require('mysql2/promise');
require('dotenv').config();

/**
 * Pool de conexiones reutilizables a MariaDB.
 * Usa variables de entorno para mayor seguridad.
 */
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT, 10),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,   // máximo de conexiones simultáneas
  queueLimit: 0,         // sin límite de cola
});

/**
 * Verifica la conexión al arrancar el servidor.
 */
const testConnection = async () => {
  try {
    const conn = await pool.getConnection();
    console.log('✅ Conexión a MariaDB establecida correctamente.');
    conn.release();
  } catch (error) {
    console.error('❌ Error al conectar con MariaDB:', error.message);
    process.exit(1); // Detiene el servidor si no hay DB
  }
};

module.exports = { pool, testConnection };
