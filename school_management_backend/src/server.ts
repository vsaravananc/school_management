import Express, { type Request, type Response } from 'express';
import { loadEnvFile } from 'node:process';
import adminRouter from './routes/admin/index.ts';

const app = Express();
loadEnvFile();

app.get('/', (req: Request, res: Response) => {
    res.status(200).json({
        'success': true,
        'message': 'hey its working good'
    })
});

app.use(adminRouter);

app.listen(process.env.PORT, () => {
    console.log(`http://localhost:${process.env.PORT}`);
});