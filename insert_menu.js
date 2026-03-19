const mysql = require('mysql2/promise');

async function insertMenu() {
    const db = await mysql.createConnection({
        host: '192.168.1.235',
        user: 'dcem_user',
        password: 'StrongPass@2026',
        database: 'dcem2026',
        port: 3306,
    });
    
    try {
        console.log("Checking navbar_menus...");
        const [rows] = await db.query("SELECT * FROM navbar_menus WHERE label = 'PROJECT REFERENCE'");
        
        if (rows.length === 0) {
            console.log("Inserting PROJECT REFERENCE menu...");
            // Assuming SERVICES is order 3 and BIM is order 4, let's put it at 3.5 or reorder.
            await db.query(`
                INSERT INTO navbar_menus (label, href, sort_order, is_active)
                VALUES ('PROJECT REFERENCE', '/projects', 4, 1)
            `);
            // Update BIM to 5 and CONTACT to 6
            await db.query(`UPDATE navbar_menus SET sort_order = 5 WHERE label = 'BIM'`);
            await db.query(`UPDATE navbar_menus SET sort_order = 6 WHERE label = 'CONTACT'`);
            console.log("Menu inserted and reordered.");
        } else {
            console.log("Menu already exists.");
        }
    } catch (err) {
        console.error("Error inserting menu:", err);
    } finally {
        await db.end();
        process.exit(0);
    }
}
insertMenu();
