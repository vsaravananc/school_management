import { loadEnvFile } from 'node:process';
loadEnvFile();

if (!process.env.DATABASE_URL) {
    console.error('The database url is not provided kindly check the env file');
    process.exit(1);
}

export const configuration = {
    port : process.env.PORT || 3000,
    database_url : process.env.DATABASE_URL,
    hash_count : process.env.HASH_COUNT || 12,
};