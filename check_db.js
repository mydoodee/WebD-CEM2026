const mysql = require('mysql2/promise');

async function check() {
    const db = await mysql.createConnection({
        host: '192.168.1.235',
        user: 'dcem_user',
        password: 'StrongPass@2026',
        database: 'dcem2026',
        port: 3306,
    });
    
    const [rows] = await db.query('DESCRIBE hero_section;');
    console.log(rows);
    process.exit(0);
}
check();
