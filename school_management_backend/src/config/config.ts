import { loadEnvFile } from 'node:process';
loadEnvFile();

export const configuration = {
    port : process.env.PORT,
};