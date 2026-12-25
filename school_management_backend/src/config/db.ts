import { Pool } from "pg";
import { configuration } from "./config.ts";

const db = new Pool({
    connectionString : configuration.database_url
});

async function check_database_connection() {
    try {
       const res = await db.query('SELECT 1');
    } catch (error) {
        throw new Error('Unable to connect with databse');
    }
}

check_database_connection();

export default db;
