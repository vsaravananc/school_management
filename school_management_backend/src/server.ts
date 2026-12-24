import Express, { type Request, type Response } from 'express';
import adminRouter from './routes/admin/index.ts';

const app = Express();

app.get('/', (req: Request, res: Response) => {
    res.status(200).json({
        'success': true,
        'message': 'hey its working good'
    })
});

app.use(adminRouter);

app.listen(3000, () => {
    console.log('http://localhost:3000');
});