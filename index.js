const express = require('express');
const mysql = require('mysql2');
const app = express();

app.use(express.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Password@123',
    database: 'sekolah'
});

db.connect(err => {
    if (err) throw err;
});

app.get('/siswa', (res) => {
    db.query('SELECT * FROM siswa', (err, result) => {
        if (err) throw err;
        res.json(result);
    });
});

app.post('/siswa', (req, res) => {
    const { nama, umur, kelas, alamat } = req.body;
    db.query(
        'INSERT INTO siswa (nama, umur, kelas, alamat) VALUES (?, ?, ?, ?)',
        [nama, umur, kelas, alamat],
        (err, result) => {
            if (err) throw err;
            res.json({ message: 'Data berhasil ditambahkan', id: result.insertId });
        }
    );
});

app.get('/siswa/:id', (req, res) => {
    db.query('SELECT * FROM siswa WHERE id = ?', [req.params.id], (err, result) => {
        if (err) throw err;
        res.json(result[0]);
    });
});

app.put('/siswa/:id', (req, res) => {
    const { nama, umur, kelas, alamat } = req.body;
    db.query(
        'UPDATE siswa SET nama=?, umur=?, kelas=?, alamat=? WHERE id=?',
        [nama, umur, kelas, alamat, req.params.id],
        (err) => {
            if (err) throw err;
            res.json({ message: 'Data berhasil diperbarui' });
        }
    );
});

app.delete('/siswa/:id', (req, res) => {
    db.query('DELETE FROM siswa WHERE id = ?', [req.params.id], (err) => {
        if (err) throw err;
        res.json({ message: 'Data berhasil dihapus' });
    });
});

app.listen(3000, () => console.log('Server berjalan di port 3000'));