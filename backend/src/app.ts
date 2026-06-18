import express, { Request, Response } from 'express';

const app = express();

app.use(express.json());

app.get('/health', (req: Request, res: Response) => {
    res.status(200).json({ status: 'ok', uptime: process.uptime() });
});

app.get('/api', (req: Request, res: Response) => {
    res.json({ message: 'Hello depuis le backend !' });
});

export default app;