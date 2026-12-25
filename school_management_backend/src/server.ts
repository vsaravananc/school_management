import { configuration } from "./config/config.ts";
import { check_database_connection } from "./config/db.ts";
import app from "./app.ts";

async function start_server() {
    try {
        await check_database_connection()
        console.log('Successfully connected with database.');
        app.listen(configuration.port, () => { 
            console.log(`http://localhost:${configuration.port}`);
        });
    } catch (error) {
        console.error('Error :', error)
        process.exit(1);
    }
}

start_server();
