const express = require('express');
const mariadb = require('mariadb');
const schema = require('./schema');
const root = require('./resolvers');
const { graphqlHTTP } = require("express-graphql");

const pool = mariadb.createPool({
    host: 'localhost',
    user: 'root',
    password: '56789',
    database: 'mydatabase',
    connectionLimit: 5
});

const initializeDatabase = async () => {
    let conn;
    try {
        conn = await pool.getConnection();
        await conn.query(`
            CREATE TABLE IF NOT EXISTS user (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(100),
                age INT
            );
        `);
        console.log('User table created or already exists.');
    } catch (err) {
        console.error('Error creating user table:', err);
    } finally {
        if (conn) conn.end();
    }
};

initializeDatabase();

const app = express();
const port = 4000; // ใช้พอร์ต 4000 ตามโค้ดเดิมเพื่อไม่ให้ชนกับระบบแชทพอร์ต 3000

app.use(express.static('public'));

app.use("/graphql", graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true,
}));

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});