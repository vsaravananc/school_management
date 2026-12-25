import { loadEnvFile } from 'node:process';
loadEnvFile();

export const configuration = {
    port : process.env.PORT || 3000,
    database_url : process.env.DATABASE_URL
};