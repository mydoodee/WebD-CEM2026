import { initDatabase } from './init-db';

initDatabase().then(() => {
    console.log('Database initialization complete.');
    process.exit(0);
}).catch((err) => {
    console.error('Initialization failed:', err);
    process.exit(1);
});
