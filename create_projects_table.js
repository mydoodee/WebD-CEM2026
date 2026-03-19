const mysql = require('mysql2/promise');

async function createProjectsTable() {
    const db = await mysql.createConnection({
        host: '192.168.1.235',
        user: 'dcem_user',
        password: 'StrongPass@2026',
        database: 'dcem2026',
        port: 3306,
    });

    try {
        console.log("Creating projects table...");
        await db.query(`
            CREATE TABLE IF NOT EXISTS projects (
                id INT AUTO_INCREMENT PRIMARY KEY,
                title VARCHAR(255) NOT NULL,
                category VARCHAR(100) DEFAULT 'General',
                image_url VARCHAR(500),
                description TEXT,
                sort_order INT DEFAULT 0,
                is_active BOOLEAN DEFAULT TRUE,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
            )
        `);
        console.log("Projects table created successfully!");
    } catch (err) {
        console.error("Error:", err);
    } finally {
        await db.end();
        process.exit(0);
    }
}
createProjectsTable();
