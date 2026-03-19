const mysql = require('mysql2/promise');

async function updateDb() {
    const db = await mysql.createConnection({
        host: '192.168.1.235',
        user: 'dcem_user',
        password: 'StrongPass@2026',
        database: 'dcem2026',
        port: 3306,
    });
    
    try {
        console.log("Checking if image_link_status exists...");
        const [columns] = await db.query("SHOW COLUMNS FROM hero_section LIKE 'image_link_status'");
        
        if (columns.length === 0) {
            console.log("Adding image_link_status column...");
            await db.query("ALTER TABLE hero_section ADD COLUMN image_link_status VARCHAR(255) DEFAULT '1;1;1;1'");
            console.log("Column added successfully.");
        } else {
            console.log("Column already exists.");
        }
    } catch (err) {
        console.error("Error updating database:", err);
    } finally {
        await db.end();
        process.exit(0);
    }
}
updateDb();
