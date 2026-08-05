const express = require('express');
const mariadb = require('mariadb');
const app = express();

app.use(express.json());
app.use(express.static('public'));

const pool = mariadb.createPool({
    host: 'localhost',
    user: 'root',
    password: '56789',
    database: 'mydatabase',
    port: 3306,
    connectionLimit: 5
});

app.get('/createDB', async (req, res) => {
    let conn;
    try {
        conn = await mariadb.createConnection({
            host: 'localhost',
            user: 'root',
            password: '56789',
            port: 3306
        });
        await conn.query('CREATE DATABASE IF NOT EXISTS mydatabase');
        res.send('Database created successfully');
    } catch (error) {
        console.error('Error creating database:', error);
        res.status(500).send('Error creating database: ' + error.message);
    } finally {
        if (conn) await conn.end();
    }
});

app.get('/createTable', async (req, res) => {
    let conn;
    try {
        conn = await pool.getConnection();
        await conn.query(`
            CREATE TABLE IF NOT EXISTS user (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                age INT NOT NULL
            )
        `);
        res.send('Table created successfully');
    } catch (error) {
        console.error('Error creating table:', error);
        res.status(500).send('Error creating table: ' + error.message);
    } finally {
        if (conn) conn.release();
    }
});

app.get('/getusers', async (req, res) => {
    let conn;
    try {
        conn = await pool.getConnection();
        const rows = await conn.query('SELECT user.id as id, user.name as name, user.age as age FROM user');
        res.json(rows);
    } catch (error) {
        console.error('Error getting users:', error);
        res.status(500).send('Error getting users: ' + error.message);
    } finally {
        if (conn) conn.release();
    }
});

app.get('/getuser_by_name', async (req, res) => {
    let conn;
    const name = req.query.name;
    try {
        conn = await pool.getConnection();
        const rows = await conn.query('SELECT * FROM user WHERE name = ?', [name]);
        res.json(rows);
    } catch (error) {
        console.error('Error fetching user by name:', error);
        res.status(500).send('Error fetching data: ' + error.message);
    } finally {
        if (conn) conn.release();
    }
});

app.post('/add_user', async (req, res) => {
    let conn;
    try {
        conn = await pool.getConnection();
        const { name, age } = req.body;
        await conn.query('INSERT INTO user (name, age) VALUES (?, ?)', [name, age]);
        res.send('Data inserted successfully');
    } catch (error) {
        console.error('Error inserting user:', error);
        res.status(500).send('Error inserting user: ' + error.message);
    } finally {
        if (conn) conn.release();
    }
});

app.put('/update_user/:id', async (req, res) => {
    let conn;
    try {
        conn = await pool.getConnection();
        const { name, age } = req.body;
        const id = req.params.id;
        await conn.query('UPDATE user SET name = ?, age = ? WHERE id = ?', [name, age, id]);
        res.send('Data updated successfully');
    } catch (error) {
        console.error('Error updating user:', error);
        res.status(500).send('Error updating user: ' + error.message);
    } finally {
        if (conn) conn.release();
    }
});

app.delete('/delete_user/:id', async (req, res) => {
    let conn;
    try {
        conn = await pool.getConnection();
        const id = req.params.id;
        await conn.query('DELETE FROM user WHERE id = ?', [id]);
        res.send('Data deleted successfully');
    } catch (error) {
        console.error('Error deleting user:', error);
        res.status(500).send('Error deleting user: ' + error.message);
    } finally {
        if (conn) conn.release();
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
