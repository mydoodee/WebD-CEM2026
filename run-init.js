const tsNode = require('ts-node');
tsNode.register({
    compilerOptions: {
        module: "commonjs"
    }
});
const { initDatabase } = require('./src/lib/init-db.ts');

initDatabase().then(() => {
    console.log("Init finished");
    process.exit(0);
}).catch(err => {
    console.error(err);
    process.exit(1);
});
