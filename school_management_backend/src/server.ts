import { configuration } from "./config/config.ts";
import db from "./config/db.ts";
import app from "./app.ts";

db.addListener('connect', () => {
    console.log('successfully connected with database')
});

app.listen(configuration.port, () => {
    console.log(`http://localhost:${configuration.port}`);
});