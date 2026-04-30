
const pool = require('../config/db');

// 1. Mengambil semua daftar tugas
const getAllTasks = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM tasks ORDER BY id ASC');
        res.json(result.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Terjadi kesalahan pada server' });
    }
};

// 2. Mengambil satu tugas berdasarkan ID
const getTaskById = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query('SELECT * FROM tasks WHERE id = $1', [id]);

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Tugas tidak ditemukan' });
        }

        res.json(result.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Terjadi kesalahan pada server' });
    }
};

// 3. Menambah tugas baru
const createTask = async (req, res) => {
    try {
        const { title, description } = req.body;

        // Validasi Input
        if (!title || title.trim() === '') {
            return res.status(400).json({ error: 'Title tidak boleh kosong' });
        }

        const result = await pool.query(
            'INSERT INTO tasks (title, description) VALUES ($1, $2) RETURNING *',
            [title, description]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Terjadi kesalahan pada server' });
    }
};

// 4. Mengupdate data tugas
const updateTask = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, is_completed } = req.body;

        // Validasi Input saat update
        if (title !== undefined && title.trim() === '') {
            return res.status(400).json({ error: 'Title tidak boleh kosong' });
        }

        const checkData = await pool.query('SELECT * FROM tasks WHERE id = $1', [id]);
        if (checkData.rows.length === 0) {
            return res.status(404).json({ error: 'Tugas tidak ditemukan untuk diupdate' });
        }

        const result = await pool.query(
            'UPDATE tasks SET title = COALESCE($1, title), description = COALESCE($2, description), is_completed = COALESCE($3, is_completed) WHERE id = $4 RETURNING *',
            [title, description, is_completed, id]
        );

        res.json(result.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Terjadi kesalahan pada server' });
    }
};

// 5. Menghapus tugas
const deleteTask = async (req, res) => {
    try {
        const { id } = req.params;
        
        const checkData = await pool.query('SELECT * FROM tasks WHERE id = $1', [id]);
        if (checkData.rows.length === 0) {
            return res.status(404).json({ error: 'Tugas tidak ditemukan untuk dihapus' });
        }

        await pool.query('DELETE FROM tasks WHERE id = $1', [id]);
        res.json({ message: 'Tugas berhasil dihapus' });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ error: 'Terjadi kesalahan pada server' });
    }
};

// Mengekspor semua fungsi agar bisa digunakan di file lain
module.exports = {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
};