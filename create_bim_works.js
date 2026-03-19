const mysql = require('mysql2/promise');

async function createTable() {
    const db = await mysql.createConnection({
        host: '192.168.1.235',
        user: 'dcem_user',
        password: 'StrongPass@2026',
        database: 'dcem2026',
        port: 3306,
    });
    
    try {
        console.log("Checking if bim_works exists...");
        const [tables] = await db.query("SHOW TABLES LIKE 'bim_works'");
        
        if (tables.length === 0) {
            console.log("Creating bim_works table...");
            await db.query(`
                CREATE TABLE bim_works (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    title VARCHAR(255) NOT NULL,
                    category VARCHAR(100) NOT NULL,
                    image_url VARCHAR(500),
                    description TEXT,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )
            `);
            console.log("Table created successfully.");
        } else {
            console.log("Table already exists.");
        }
    } catch (err) {
        console.error("Error creating table:", err);
    } finally {
        await db.end();
        process.exit(0);
    }
}
createTable();
