const { Pool } = require('pg');

// Mengatur konfigurasi koneksi ke database PostgreSQL
const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'task_manager_db',
    password: '123',
    port: 5432,
});

module.exports = pool;