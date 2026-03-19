import mysql from 'mysql2/promise';

const dbConfig = {
    host: '192.168.1.235',
    user: 'dcem_user',
    password: 'StrongPass@2026',
    database: 'dcem2026',
    port: 3306,
    connectionLimit: 10,
};

declare global {
    var mysqlPool: mysql.Pool | undefined;
}

export async function getDb() {
    if (!global.mysqlPool) {
        global.mysqlPool = mysql.createPool(dbConfig);
    }
    return global.mysqlPool;
}

export async function query(sql: string, params?: any[]) {
    try {
        const db = await getDb();
        const [results] = await db.execute(sql, params);
        return results;
    } catch (error: any) {
        console.error('--- DATABASE QUERY ERROR ---');
        console.error('Message:', error.message || 'No message');
        console.error('Code:', error.code || 'No code');
        console.error('SQL:', sql);
        console.error('---------------------------');
        throw error;
    }
}
