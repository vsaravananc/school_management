import { loadEnvFile } from 'node:process';
loadEnvFile();

export const configuration = {
    port : process.env.PORT,
    database_url : process.env.DATABASE_URL
};