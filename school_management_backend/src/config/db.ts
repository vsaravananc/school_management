import { Pool } from "pg";
import { configuration } from "./config.ts";

const db = new Pool({
    connectionString : configuration.database_url
});

export async function check_database_connection() {
    await db.query('SELECT 1');
}

export default db;
