import { configuration } from "./config/config.ts";
import app from "./app.ts";


app.listen(configuration.port, () => {
    console.log(`http://localhost:${configuration.port}`);
});